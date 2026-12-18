const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');

const app = fs.readFileSync('js/app.js', 'utf8');
const explainer = fs.readFileSync('js/math-explainer.js', 'utf8');
const context = vm.createContext({ setTimeout, clearTimeout, console });
vm.runInContext(fs.readFileSync('js/exam-questions.js', 'utf8'), context);
vm.runInContext(app.slice(app.indexOf('const RAW_LESSONS ='), app.indexOf('const STORAGE_KEY =')), context);
vm.runInContext(`${explainer}\nthis.lesson = MathExplainer; this.generate = generateQuestionByTopic; this.exams = ExamQuestions; this.util = MathUtil; this.curriculum = CURRICULUM; this.stageQuestions = buildStageQuestions;`, context);
const lesson = context.lesson;
const question = (text, answer, explanation) => ({ text, answer, explanation });

test('every generated topic has a question-specific lesson ending in its answer', () => {
  const topics = [...new Set([...app.matchAll(/case '(g\d_[^']+)':/g)].map(match => match[1]))];
  let count = 0;
  for (const topic of topics) {
    for (let i = 0; i < 40; i++) {
      const q = context.generate(topic);
      const steps = lesson.buildSteps(q);
      assert.equal(q.options.length, 4, `${topic}: must have four options`);
      assert.equal(new Set(q.options.map(option => context.util.choiceKey(option))).size, 4, `${topic}: equivalent choices`);
      assert.equal(q.options.filter(option => option === q.answer).length, 1, `${topic}: correct answer count`);
      assert.ok(steps.length >= 4, `${topic}: insufficient guidance`);
      assert.ok(steps[0].teacherSay.includes(q.text), topic);
      assert.ok(steps.at(-1).teacherSay.includes(q.answer), topic);
      for (const step of steps) {
        for (const key of ['badge', 'title', 'teacherSay', 'voice', 'visualHtml']) {
          assert.equal(typeof step[key], 'string', `${topic}: ${key}`);
          assert.ok(step[key].length, `${topic}: empty ${key}`);
          assert.doesNotMatch(step[key], /NaN|undefined|Infinity/, `${topic}: invalid calculation`);
        }
      }
      count++;
    }
  }
  console.log(`Validated ${count} generated questions across ${topics.length} topics.`);
});

test('missing-part, geometry and inverse-operation questions keep their own reasoning', () => {
  const examples = [
    question('10 可以分成 3 和多少？', '7', '3 + 7 = 10，所以答案是 7。'),
    question('長 8 公分、寬 4 公分的長方形面積？', '32 平方公分', '8 × 4 = 32 平方公分。'),
    question('24 ÷ 4 = ？', '6', '因為 4 × 6 = 24，所以商是 6。'),
    question('23 ÷ 4 的商和餘數是多少？', '5 餘 3', '4 × 5 + 3 = 23，所以是 5 餘 3。')
  ];
  for (const q of examples) {
    const steps = lesson.buildSteps(q);
    assert.equal(steps.at(-1).teacherSay.includes(q.answer), true);
    assert.equal(steps[1].badge === '理解乘法意義', false);
    assert.equal(steps[1].badge === '拿出積木', false);
  }
});

test('large-number borrowing and decimal carrying are explained one place at a time', () => {
  const subtraction = lesson.buildSteps(question('4000 - 1150 = ？', '2850', '4000 - 1150 = 2850。'));
  assert.equal(subtraction.filter(step => step.badge === '逐位操作').length, 4);
  assert.ok(subtraction.some(step => step.teacherSay.includes('左邊一個單位換成')));
  const decimal = lesson.buildSteps(question('0.675 + 0.335 = ？', '1.01', '0.675 + 0.335 = 1.01。'));
  assert.ok(decimal.some(step => step.visualHtml.includes('675 × 0.001')));
  assert.ok(decimal.some(step => step.badge === '整理進位'));
});

test('fractions use equal-sized units and preserve subtraction and division meaning', () => {
  const addition = lesson.buildSteps(question('1/2 + 1/3 = ？', '5/6', '通分後得 5/6。'));
  assert.ok(addition.some(step => step.visualHtml.includes('1/2 = 3/6')));
  assert.ok(addition.some(step => step.visualHtml.includes('3 + 2 = 5')));
  const subtraction = lesson.buildSteps(question('3/4 - 1/2 = ？', '1/4', '通分後得 1/4。'));
  assert.ok(subtraction.some(step => step.visualHtml.includes('6 - 4 = 2')));
  const division = lesson.buildSteps(question('1/2 ÷ 3/4 = ？', '2/3', '乘倒數得到 2/3。'));
  assert.ok(division.some(step => step.visualHtml.includes('1/2 × 4/3')));
});

test('lesson text is escaped and an interrupted narration cannot advance a new lesson', () => {
  assert.equal(lesson._escape('<script>&'), '&lt;script&gt;&amp;');
  const pending = [];
  const speechContext = vm.createContext({
    setTimeout: callback => { pending.push(callback); return pending.length; },
    clearTimeout: () => {},
    window: { speechSynthesis: { cancel() {}, speak() {} } },
    SpeechSynthesisUtterance: function(text) { this.text = text; }
  });
  vm.runInContext(`${explainer}\nthis.lesson = MathExplainer;`, speechContext);
  let advanced = 0;
  speechContext.lesson._speak('test', () => advanced++);
  speechContext.lesson.stop();
  pending[0]();
  assert.equal(advanced, 0);
});

test('numeric working follows grouping and precedence and rejects unverified equations', () => {
  assert.deepEqual(Array.from(lesson._numericWorking('(4 + 6) × 3 = 30。')), ['4 + 6 = 10', '10 × 3 = 30']);
  assert.deepEqual(Array.from(lesson._numericWorking('2 + 3 × 4 = 14。')), ['3 × 4 = 12', '2 + 12 = 14']);
  assert.equal(lesson._numericWorking('(4 + 6) × 3 = 99。').length, 0);
  assert.equal(lesson._numericWorking('2 ÷ 0 + 1 = 2。').length, 0);
  assert.equal(lesson._numericWorking('alert(1) = 1。').length, 0);
});

test('common factors and multiples are constructed before the final answer', () => {
  const gcd = lesson.buildSteps(question('12 和 18 的最大公因數是多少？', '6', '最大公因數是 6。'));
  assert.ok(gcd.some(step => step.visualHtml.includes('共同的因數：1、2、3、6')));
  const lcm = lesson.buildSteps(question('6 和 8 的最小公倍數是多少？', '24', '最小公倍數是 24。'));
  assert.ok(lcm.some(step => step.visualHtml.includes('6 的倍數：6、12、18、24')));
});

test('manual navigation stays bounded, replay starts at the first step, and mute pauses', () => {
  const timers = [];
  const root = { innerHTML: '' };
  const uiContext = vm.createContext({
    setTimeout: callback => { timers.push(callback); return timers.length; },
    clearTimeout: () => {},
    document: { getElementById: () => root }
  });
  vm.runInContext(`${explainer}\nthis.lesson = MathExplainer;`, uiContext);
  const ui = uiContext.lesson;
  ui.renderContainer(question('8 + 5 = ？', '13', '8 + 5 = 13。'));
  timers.shift()();
  assert.ok(root.innerHTML.includes('1 /'));
  assert.equal(root.innerHTML.includes('答案：13'), false);
  ui.stepBy(-1);
  assert.equal(ui._state.currentStep, 0);
  ui.stepBy(999);
  assert.equal(ui._state.currentStep, ui._state.steps.length - 1);
  assert.ok(root.innerHTML.includes('答案是 13'));
  ui.replay();
  assert.equal(ui._state.currentStep, 0);
  assert.equal(ui._state.isPlaying, true);
  ui.toggleVoice();
  assert.equal(ui._state.voiceEnabled, false);
  assert.equal(ui._state.isPlaying, false);
});

test('fraction strips show every whole in an improper fraction', () => {
  const strip = lesson._fractionStrip(12, 5);
  assert.equal((strip.match(/<svg /g) || []).length, 3);
  assert.equal((strip.match(/fill="#38bdf8"/g) || []).length, 12);
  assert.equal((strip.match(/fill="#ffffff"/g) || []).length, 3);
});

test('every non-review curriculum topic has an original exam template at both parameter boundaries', () => {
  const topics = new Set(Object.values(context.curriculum).flatMap(stages => stages.flatMap(stage => stage.topics)));
  let covered = 0;
  for (const topic of topics) {
    if (['g1_sem1_mix', 'g6_grad_mix'].includes(topic)) continue;
    for (const boundary of ['min', 'max']) {
      const q = context.exams.generate(topic, (min, max) => boundary === 'min' ? min : max,
        values => boundary === 'min' ? values[0] : values.at(-1));
      assert.ok(q, `${topic}: missing exam template`);
      assert.ok(q.lessonSteps.length >= 4, topic);
      assert.ok(['word', 'trick'].includes(q.tag), topic);
      assert.doesNotMatch(JSON.stringify(q), /NaN|undefined|Infinity/, topic);
      const choices = context.util.makeChoiceOptions(q.answer, q.options);
      assert.equal(choices.length, 4, topic);
      assert.equal(choices.filter(option => context.util.choiceKey(option) === context.util.choiceKey(q.answer)).length, 1, topic);
      assert.ok(q.lessonSteps.at(-1).teacherSay.includes(q.answer), topic);
    }
    covered++;
  }
  console.log(`Original exam templates cover ${covered} non-review curriculum topics.`);
});

test('all 432 stages retain ten questions in their configured topic scope', () => {
  let count = 0;
  for (const [grade, stages] of Object.entries(context.curriculum)) {
    for (const stage of stages) {
      const questions = context.stageQuestions(Number(grade), stage, null);
      assert.equal(questions.length, 10);
      assert.equal(new Set(questions.map(q => q.key)).size, 10);
      for (const q of questions) {
        assert.equal(q.options.length, 4);
        assert.ok(stage.topics.includes(q.topic) || (stage.topics.includes('g1_addsub20_mix') && ['g1_add20','g1_sub20'].includes(q.topic)) || stage.topics.includes('g1_sem1_mix') || stage.topics.includes('g6_grad_mix'), `${stage.title}: topic leak ${q.topic}`);
      }
      count++;
    }
  }
  assert.equal(count, 432);
});

test('retry questions retain their custom teacher steps', () => {
  const node = context.curriculum[6].find(stage => stage.topics.includes('g6_chicken_rabbit'));
  const original = context.generate('g6_chicken_rabbit');
  original.lessonSteps = [{title:'Preserved step', teacherSay:'Saved reasoning', board:'Saved board'}];
  const retried = context.stageQuestions(6, node, {failedQuestions:[original], prevKeys:[original.key]});
  const mandatory = retried.find(q => q.key === original.key);
  assert.ok(mandatory.isRetryMust);
  assert.equal(mandatory.lessonSteps[0].teacherSay, 'Saved reasoning');
});

test('choice normalization removes equivalent fractions and excess options', () => {
  const choices = context.util.makeChoiceOptions('1/2 條', ['2/4 條','0.5 條','1/3 條','3/4 條','4/5 條','7/8 條']);
  assert.equal(choices.length, 4);
  assert.equal(choices.filter(option => context.util.choiceKey(option) === context.util.choiceKey('1/2 條')).length, 1);
});

test('exam application answers match the quantities in the question', () => {
  const r = context.util.randInt.bind(context.util), pick = context.util.pick.bind(context.util);
  for (let i = 0; i < 100; i++) {
    const bags = context.exams.generate('g3_div_rem', r, pick);
    const [total, capacity] = bags.text.match(/\d+/g).map(Number);
    assert.equal(bags.answer, `${Math.ceil(total / capacity)} 個`);
    const ratio = context.exams.generate('g6_prop', r, pick);
    const [a, b, amount] = ratio.text.match(/\d+/g).map(Number);
    assert.equal(ratio.answer, `${amount / a * b} 毫升`);
    const age = context.exams.generate('g6_age', r, pick);
    const [child, parent] = age.text.match(/\d+/g).map(Number);
    assert.equal(age.answer, `${parent - child} 歲`);
    const average = context.exams.generate('g6_speed_app', r, pick);
    const [hours, distance, rest] = average.text.match(/\d+/g).map(Number);
    assert.equal(average.answer, `${distance / (hours + rest)} 公里/時`);
    const triangle = context.exams.generate('g5_area_tri', r, pick);
    const [base, height] = triangle.text.match(/\d+/g).map(Number);
    assert.equal(triangle.answer, `${base * height / 2} 平方公尺`);
    const division = context.exams.generate('g5_dec_div_int', r, pick);
    const [litres, people] = division.text.match(/\d+(?:\.\d+)?/g).map(Number);
    assert.ok(Math.abs(parseFloat(division.answer) - litres / people) < 1e-12);
  }
});

test('failing a stage persists structured explanations in the retry record', () => {
  let saved = false;
  const state = {data:{grades:{6:{retries:{}}}}, save(){saved=true;}};
  const saveContext = vm.createContext({State:state, UI:{openFailModal(){}}});
  vm.runInContext(app.slice(app.indexOf('const App ='), app.indexOf('const UI =')) + '\nthis.app = App;', saveContext);
  const q = {key:'exam', text:'Question', answer:'2', options:['1','2','3','4'], explanation:'Reason',
    topic:'g6_prop', tag:'word', lessonSteps:[{title:'Step',teacherSay:'Saved teaching',board:'Board'}]};
  saveContext.app.quiz = {grade:6,stageIdx:0,wrongQuestions:[q],questions:[q]};
  saveContext.app.handleStageFail();
  assert.equal(saved, true);
  const restored = JSON.parse(JSON.stringify(state.data.grades[6].retries[0].failedQuestions[0]));
  assert.deepEqual(restored.lessonSteps, q.lessonSteps);
  assert.equal(restored.topic, q.topic);
  assert.equal(restored.tag, q.tag);
});

test('offline shell caches every local script and loads the exam bank before the app', () => {
  const html = fs.readFileSync('index.html','utf8');
  const worker = fs.readFileSync('sw.js','utf8');
  const scripts = [...html.matchAll(/<script[^>]*\ssrc="(js\/[^\"]+)"/g)].map(match => match[1]);
  const examIndex = scripts.indexOf('js/exam-questions.js?v=16');
  const appIndex = scripts.indexOf('js/app.js?v=16');
  assert.ok(examIndex >= 0 && appIndex > examIndex);
  for (const script of scripts) {
    assert.ok(worker.includes(`'./${script}'`), `${script}: not cached`);
    assert.ok(fs.existsSync(script.split('?')[0]), `${script}: file missing`);
  }
});

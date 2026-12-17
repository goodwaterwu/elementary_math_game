const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const test = require('node:test');

const chrome = process.env.CHROME_BIN || ['/opt/google/chrome/chrome', '/usr/bin/chromium', '/usr/bin/google-chrome'].find(fs.existsSync);

test('browser renders four choices and the guided lesson controls', { skip: !chrome && 'Set CHROME_BIN to a Chrome or Chromium executable' }, () => {
  const app = fs.readFileSync('js/app.js', 'utf8');
  const generator = app.slice(app.indexOf('const RAW_LESSONS ='), app.indexOf('const STORAGE_KEY ='));
  const ui = app.slice(app.indexOf('const UI ='), app.indexOf('// 掛載核心物件'));
  const source = [fs.readFileSync('js/exam-questions.js', 'utf8'), generator, fs.readFileSync('js/math-explainer.js', 'utf8'), ui].join('\n');
  const fixture = `<!doctype html><html><head><meta charset="utf-8"></head><body>
    <main id="app-main"></main><script>${source}
    const root = document.getElementById('app-main');
    const raw = ExamQuestions.generate('g3_div_rem', (min,max)=>max, values=>values[0]);
    const q = {...raw, options: MathUtil.makeChoiceOptions(raw.answer,raw.options)};
    const App = {quiz: {questions:[q], currentQ:0, correctCount:0, hearts:2, answered:false,
      selectedOption:null, node:{label:'Test',title:'Exam practice',isChallenge:false}},
      selectOption(i) {this.quiz.selectedOption=i;UI.renderQuiz();},
      confirmAnswer() {this.quiz.answered=true;this.quiz.lastCorrect=true;UI.renderQuiz();}};
    const check = (condition, message) => {if(!condition)throw Error(message);};
    UI.renderQuiz();
    try {
      const choices = root.querySelectorAll('button[onclick^="App.selectOption"]');
      check(choices.length===4,'Expected exactly four answer buttons');
      check(!root.textContent.includes('undefined'),'Unexpected option label');
      choices[q.options.indexOf(q.answer)].click();
      root.querySelector('button[onclick="App.confirmAnswer()"]').click();
      setTimeout(()=>{
        try {
          const lesson = root.querySelector('#math-explainer-root');
          check(lesson.textContent.includes('先說說看'),'Missing initial teacher prompt');
          check(!lesson.textContent.includes('答案：'),'Answer revealed before the lesson');
          lesson.querySelector('button[onclick="MathExplainer.stepBy(1)"]').click();
          check(lesson.textContent.includes(raw.lessonSteps[0].title),'Missing custom teacher step');
          MathExplainer.stepBy(999);
          check(lesson.textContent.includes('答案：'+q.answer),'Missing final answer');
          lesson.querySelector('button[onclick="MathExplainer.replay()"]').click();
          check(MathExplainer._state.isPlaying && MathExplainer._state.currentStep===0,'Replay failed');
          MathExplainer.pause();
          check(!MathExplainer._state.isPlaying,'Pause failed');
          root.innerHTML=MathExplainer.renderContainer({text:'12/5 ÷ 1/5 = ？',answer:'12',explanation:'12/5 ÷ 1/5 = 12。'});
          MathExplainer.stepBy(1);
          check(root.querySelectorAll('svg').length===4,'Improper fraction strips missing');
          document.title='PASS';
        } catch(error) {document.title='FAIL: '+error.message;}
      },20);
    } catch(error) {document.title='FAIL: '+error.message;}
    </script></body></html>`;
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'math-browser-'));
  const filename = path.join(directory, 'lesson.html');
  try {
    fs.writeFileSync(filename, fixture);
    const result = spawnSync(chrome, ['--headless','--no-sandbox','--disable-gpu','--dump-dom','--virtual-time-budget=1000',pathToFileURL(filename).href], {encoding:'utf8', timeout:30000, maxBuffer:4*1024*1024});
    assert.equal(result.status, 0, result.error?.message || result.stderr);
    assert.equal(result.stdout.match(/<title>(.*?)<\/title>/)?.[1], 'PASS');
  } finally {
    fs.unlinkSync(filename);
    fs.rmdirSync(directory);
  }
});

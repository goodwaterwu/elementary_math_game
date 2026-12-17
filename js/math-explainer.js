/**
 * @file js/math-explainer.js
 * @brief Taiwan elementary school constructive mathematics (建構式數學)
 *        interactive teacher-style animated & zh-TW voice explanation engine
 *        following the Concrete-Pictorial-Abstract (CPA) pedagogy with replay.
 */

/**
 * @brief Constructive math classroom explainer with visual manipulatives and voice narration.
 */
const MathExplainer = {
  /** @brief Active step-by-step playback state. */
  _state: {
    playbackId: 0,
    steps: [],
    currentStep: 0,
    isPlaying: false,
    voiceEnabled: true,
    timerId: null,
    containerId: null
  },

  /**
   * @brief Stop any ongoing animation timer and Web Speech API narration.
   */
  stop() {
    this._state.playbackId++;
    if (this._state.timerId) {
      clearTimeout(this._state.timerId);
      this._state.timerId = null;
    }
    this._state.isPlaying = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  },

  /**
   * @brief Pause playback while staying on the current explanation step.
   */
  pause() {
    this.stop();
    this._renderCurrentStep();
  },

  /**
   * @brief Toggle voice narration on or off for constructive math explanations.
   */
  toggleVoice() {
    this.stop();
    this._state.voiceEnabled = !this._state.voiceEnabled;
    if (!this._state.voiceEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    this._renderCurrentStep();
  },

  /**
   * @brief Speak a Traditional Chinese teacher narration string using Web Speech API (zh-TW).
   * @param {string} text Narration text to speak.
   * @param {Function} onDone Callback invoked when speech completes or cannot play.
   */
  _speak(text, onDone) {
    const playbackId = this._state.playbackId;
    const finish = () => { if (playbackId === this._state.playbackId) onDone(); };
    const readingTime = Math.max(4000, String(text).length * 260);
    const isMuted = typeof AudioEngine !== 'undefined' && AudioEngine.muted;
    if (!this._state.voiceEnabled || isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this._state.timerId = setTimeout(finish, readingTime);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const cleanText = String(text)
        .replace(/(\d+)\/(\d+)/g, (_, numerator, denominator) => `${denominator}分之${numerator}`)
        .replace(/(\d+(?:\.\d+)?)%/g, '百分之$1')
        .replace(/×/g, '乘以')
        .replace(/÷/g, '除以')
        .replace(/\+/g, '加')
        .replace(/[−－-]/g, '減')
        .replace(/＝|=/g, '等於')
        .replace(/⋯/g, '餘')
        .replace(/[「」『』～]/g, ' ');
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'zh-TW';
      utter.rate = 0.92;
      utter.pitch = 1.06;

      let finished = false;
      const doneOnce = () => {
        if (finished || playbackId !== this._state.playbackId) return;
        finished = true;
        if (this._state.timerId) {
          clearTimeout(this._state.timerId);
          this._state.timerId = null;
        }
        finish();
      };

      const scheduleDone = delay => {
        if (finished || playbackId !== this._state.playbackId) return;
        clearTimeout(this._state.timerId);
        this._state.timerId = setTimeout(doneOnce, delay);
      };
      utter.onend = () => scheduleDone(550);
      utter.onerror = () => scheduleDone(readingTime);

      this._state.timerId = setTimeout(doneOnce, Math.max(5500, cleanText.length * 380));
      window.speechSynthesis.speak(utter);
    } catch (_) {
      this._state.timerId = setTimeout(finish, readingTime);
    }
  },

  /**
   * @brief Render a 10-frame (十格陣) HTML grid for constructive Make-Ten / Break-Ten visuals.
   * @param {number} blueCount Number of primary blue counters.
   * @param {number} yellowCount Number of secondary yellow counters.
   * @param {number} crossedCount Number of crossed-out counters (for subtraction).
   * @param {string} label Caption above the 10-frame.
   * @return {string} HTML markup for the 10-frame grid.
   */
  _renderTenFrame(blueCount, yellowCount, crossedCount, label) {
    let cells = '';
    for (let i = 0; i < 10; i++) {
      let inner = '<span class="w-3.5 h-3.5 rounded-full border-2 border-dashed border-slate-300 inline-block"></span>';
      if (i < crossedCount) {
        inner = '<span class="w-4 h-4 rounded-full bg-rose-200 border border-rose-500 text-rose-700 text-[10px] font-black inline-flex items-center justify-center">✕</span>';
      } else if (i < blueCount) {
        inner = '<span class="w-4 h-4 rounded-full bg-sky-500 border border-sky-700 shadow-sm inline-block"></span>';
      } else if (i < blueCount + yellowCount) {
        inner = '<span class="w-4 h-4 rounded-full bg-amber-400 border border-amber-600 shadow-sm inline-block animate-pop"></span>';
      }
      cells += `<div class="w-6 h-6 bg-white border border-slate-300 rounded flex items-center justify-center">${inner}</div>`;
    }
    return `
      <div class="inline-flex flex-col items-center bg-slate-50 border-2 border-slate-300 rounded-xl p-2">
        <div class="text-[11px] font-black text-slate-700 mb-1">${label}</div>
        <div class="grid grid-cols-5 gap-1">${cells}</div>
      </div>
    `;
  },

  /**
   * @brief Render Base-10 place-value blocks (十位長條與個位小方塊).
   * @param {number} tens Number of tens rods.
   * @param {number} ones Number of ones cubes.
   * @param {string} label Caption above the block group.
   * @param {string} [colorClass='bg-amber-400 border-amber-600'] Rod fill classes.
   * @return {string} HTML markup for Base-10 blocks.
   */
  _renderBase10(tens, ones, label, colorClass = 'bg-amber-400 border-amber-600') {
    const showTens = Math.min(tens, 12);
    const showOnes = Math.min(ones, 18);
    const rods = Array.from({ length: showTens }, () =>
      `<span class="inline-block w-2.5 h-8 rounded-sm border ${colorClass} shadow-sm"></span>`
    ).join('');
    const cubes = Array.from({ length: showOnes }, () =>
      `<span class="inline-block w-3 h-3 rounded-sm bg-sky-400 border border-sky-600 shadow-sm"></span>`
    ).join('');
    return `
      <div class="inline-flex flex-col items-center bg-white border-2 border-slate-200 rounded-xl px-2.5 py-2 min-w-[96px]">
        <div class="text-[11px] font-black text-slate-700 mb-1">${label}</div>
        <div class="flex items-end gap-2">
          ${tens > 0 ? `<div class="flex items-end gap-0.5">${rods}</div>` : ''}
          ${ones > 0 ? `<div class="grid grid-cols-3 gap-0.5">${cubes}</div>` : ''}
        </div>
      </div>
    `;
  },

  /**
   * @brief Build detailed teacher-style constructive-math steps for a given question.
   * @param {Object} q Question object containing text, answer, and explanation.
   * @return {Array<{badge: string, title: string, teacherSay: string, voice: string, visualHtml: string}>} Ordered steps.
   */
  buildSteps(q) {
    const intro = this._lessonStep('讀懂問題', '先說說看：題目要我們找什麼？',
      `我們一起讀題：「${q.text}」。先用自己的話說出要找的量或特徵，再往下一步。`, q.text);
    if (Array.isArray(q.lessonSteps) && q.lessonSteps.length) {
      return [intro, ...q.lessonSteps.map((step, i) => this._lessonStep(
        `老師引導 ${i + 1}`, step.title, step.teacherSay, step.board
      ))];
    }
    // Only dispatch on a complete question expression, never an intermediate equation.
    const match = String(q.text).match(/^\s*(\d+)\s*([+−－×÷-])\s*(\d+)\s*=\s*[？?]\s*$/);
    let steps;
    if (match) {
      const a = Number(match[1]), b = Number(match[3]), op = match[2];
      if (op === '+' && a > 0 && b > 0 && a + b <= 120) steps = this._buildAdditionSteps(a, b, a + b, q);
      if (['-', '−', '－'].includes(op) && a >= b && a <= 120 && b > 0) steps = this._buildSubtractionSteps(a, b, a - b, q);
      if (op === '×' && a > 0 && b > 0 && a <= 12 && b <= 9) steps = this._buildMultiplicationSteps(a, b, a * b, q);
    }
    if (!steps) steps = this._buildReasoningSteps(q);
    return [intro, ...steps];
  },

  /** Escape lesson text before inserting it into the whiteboard. */
  _escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  },

  /** Create one spoken teaching action and its matching written representation. */
  _lessonStep(badge, title, teacherSay, board) {
    return { badge, title, teacherSay, voice: teacherSay,
      visualHtml: `<div class="bg-white border-2 border-indigo-200 rounded-xl p-3 text-sm font-bold whitespace-pre-line break-words">${this._escape(board)}</div>` };
  },

  /** Draw every equal part of a fraction as a strip of the same total length. */
  _fractionStrip(numerator, denominator) {
    const strips = Array.from({ length: Math.max(1, Math.ceil(numerator / denominator)) }, (_, row) => {
      const parts = Array.from({ length: denominator }, (_, i) =>
        `<rect x="${i * 240 / denominator}" y="0" width="${240 / denominator}" height="24" fill="${row * denominator + i < numerator ? '#38bdf8' : '#ffffff'}" stroke="#475569" />`).join('');
      return `<svg class="max-w-full my-1" width="240" height="26" viewBox="-1 -1 242 26" role="img" aria-label="${Math.min(denominator, Math.max(0, numerator - row * denominator))}/${denominator}">${parts}</svg>`;
    }).join('');
    return `<div class="my-2 text-center"><div>${numerator}/${denominator}</div>${strips}</div>`;
  },

  /** Expand verified numeric equations in calculation order without evaluating code. */
  _numericWorking(explanation) {
    const working = [];
    const equations = String(explanation).matchAll(/(?:^|[^\d./])([\d.()（）+−－×÷* \-]+)\s*[=＝]\s*(\d+(?:\.\d+)?)/g);
    for (const match of equations) {
      const source = match[1].replace(/（/g, '(').replace(/）/g, ')').replace(/[−－]/g, '-');
      const tokens = source.match(/\d+(?:\.\d+)?|[()+×÷*\-]/g) || [];
      if (tokens.join('') !== source.replace(/\s/g, '')) continue;
      let index = 0;
      const operations = [];
      const clean = value => Number(value.toPrecision(12));
      const primary = () => {
        if (tokens[index] === '(') {
          index++;
          const value = sum();
          if (tokens[index++] !== ')') throw new Error('Unclosed group');
          return value;
        }
        if (!/^\d/.test(tokens[index] || '')) throw new Error('Expected number');
        return Number(tokens[index++]);
      };
      const calculate = (left, op, right) => {
        const result = clean(op === '+' ? left + right : op === '-' ? left - right : op === '÷' ? left / right : left * right);
        if (!Number.isFinite(result)) throw new Error('Invalid result');
        operations.push(`${left} ${op} ${right} = ${result}`);
        return result;
      };
      const product = () => {
        let value = primary();
        while (['×', '*', '÷'].includes(tokens[index])) {
          const op = tokens[index++];
          value = calculate(value, op, primary());
        }
        return value;
      };
      const sum = () => {
        let value = product();
        while (['+', '-'].includes(tokens[index])) {
          const op = tokens[index++];
          value = calculate(value, op, product());
        }
        return value;
      };
      try {
        const result = sum();
        if (index === tokens.length && Math.abs(result - Number(match[2])) < 0.000001 && operations.length > 1) {
          working.push(...operations);
        }
      } catch (_) {
        // Non-numeric relationships continue through the original explanation.
      }
    }
    return working;
  },

  /** Build a lesson from the question's own conditions and verified explanation. */
  _buildReasoningSteps(q) {
    const text = String(q.text || '');
    const steps = [];
    const add = (badge, title, say, board) => steps.push(this._lessonStep(badge, title, say, board));
    const expression = text.match(/^\s*(\d+(?:\.\d+)?)\s*([+−－×÷-])\s*(\d+(?:\.\d+)?)\s*=\s*[？?]\s*$/);
    const commonNumber = text.match(/^(\d+) 和 (\d+) 的(最大公因數|最小公倍數)/);
    const split = text.match(/^(\d+) 可以分成 (\d+) 和/);
    const fraction = text.match(/^(\d+)\/(\d+)\s*([+−×÷-])\s*(\d+)\/(\d+)\s*=\s*[？?]$/);
    if (commonNumber) {
      const a = Number(commonNumber[1]), b = Number(commonNumber[2]);
      const factors = commonNumber[3] === '最大公因數';
      if (factors) {
        const list = n => Array.from({ length: n }, (_, i) => i + 1).filter(i => n % i === 0);
        const left = list(a), right = list(b), shared = left.filter(n => right.includes(n));
        add('具體分組', '哪些組數可以剛好分完？', `把 ${a} 個物品平均分組，不能剩下。每一個可以整除的組數，就是 ${a} 的因數。我們先列出來。`, `${a} 的因數：${left.join('、')}`);
        add('對照兩組', '另一個數也用相同的方法試', `現在對 ${b} 做一樣的分組。把兩邊都能整除的數圈起來，這些才是公因數。`, `${b} 的因數：${right.join('、')}\n共同的因數：${shared.join('、')}`);
        add('回到問題', '題目要的是共同因數中最大的', '共同因數可能不只一個。由小排到大，選最後一個，再檢查兩個數都能被它整除。', `最大的共同因數：${shared.at(-1)}`);
      } else {
        let candidate = Math.max(a, b);
        while (candidate % a || candidate % b) candidate += Math.max(a, b);
        const multiples = n => Array.from({ length: candidate / n }, (_, i) => (i + 1) * n);
        add('具體累加', '先找第一個數的倍數', `想像每包有 ${a} 個，拿 1 包、2 包、3 包，一次增加 ${a}，我們沿著數線向前跳。`, `${a} 的倍數：${multiples(a).join('、')}`);
        add('對照兩組', '再找第二個數的倍數', `換成每包 ${b} 個，一次增加 ${b}。對照兩條數線，看第一次在哪一個正數位置相遇。`, `${b} 的倍數：${multiples(b).join('、')}`);
        add('回到問題', '找第一次共同到達的位置', `第一次共同到達 ${candidate}，就是最小公倍數。可以分別用 ${a} 和 ${b} 整除，兩邊都不剩。`, `${candidate} ÷ ${a} = ${candidate / a}\n${candidate} ÷ ${b} = ${candidate / b}`);
      }
    } else if (split) {
      const total = Number(split[1]), known = Number(split[2]);
      add('具體分物', '先擺出全部，再圈出已知的一堆',
        `先想像桌上有 ${total} 個圓片，把其中 ${known} 個圈成一堆。另一堆還沒數，這才是題目要找的量。全部沒有增加或減少，只是分成兩堆。`,
        `全部 ${total}\n已知一堆 ${known} ＋ 另一堆 □ = ${total}`);
      if (total <= 20) steps.at(-1).visualHtml += `<div class="flex justify-center flex-wrap gap-1 mt-2">${Array.from({ length: total }, (_, i) => `<span class="w-4 h-4 rounded-full ${i < known ? 'bg-sky-500' : 'bg-amber-400'}"></span>`).join('')}</div>`;
      add('建立關係', '從全部拿走已知的一堆',
        `已知的一堆有 ${known} 個，從全部 ${total} 個中拿開這一堆，剩下的就是另一堆。所以用減法，請先自己算算看。`, `${total} − ${known} = □`);
      add('合回去檢查', '兩堆合起來有沒有回到全部？',
        `剩下 ${total - known} 個。把兩堆重新合起來：${known} 加 ${total - known} 等於 ${total}，全部都找回來了。`, `${known} + ${total - known} = ${total}`);
    } else if (fraction) {
      const [, n1, d1, op, n2, d2] = fraction;
      const a = Number(n1), b = Number(d1), c = Number(n2), d = Number(d2);
      add('具體想像', '把分數想成同一個整體的等份',
        `想像兩條一樣長的紙帶。一條分成 ${b} 等份取 ${a} 份，另一條分成 ${d} 等份取 ${c} 份。整體一樣大，才可以比較或運算。`, `${a}/${b}：${b} 等份中的 ${a} 份\n${c}/${d}：${d} 等份中的 ${c} 份`);
      steps.at(-1).visualHtml += this._fractionStrip(a, b) + this._fractionStrip(c, d);
      if (['+', '-', '−'].includes(op)) {
        const common = b === d ? b : b * d;
        const left = a * (common / b), right = c * (common / d);
        add('統一單位', '先讓每一小份一樣大',
          `每份大小不同就不能直接合併。我們都改成 ${common} 等份，第一個分數是 ${left}/${common}，第二個是 ${right}/${common}。分子和分母要一起乘相同的數，大小才不變。`, `${a}/${b} = ${left}/${common}\n${c}/${d} = ${right}/${common}`);
        add('操作份數', '分母保留，只計算取了幾份',
          `現在每份都是一樣的 ${common} 分之一。我們把份數 ${left} 和 ${right} ${op === '+' ? '合起來' : '相減'}，得到 ${op === '+' ? left + right : left - right} 份；最後再檢查能不能約分。`, `${left} ${op} ${right} = ${op === '+' ? left + right : left - right}\n分母仍是 ${common}`);
      } else {
        add('建立關係', '先說明運算的意思，再列式',
          op === '×' ? `乘上 ${c}/${d}，就是把原來的量再分成 ${d} 等份，取其中 ${c} 份。所以分子乘分子，分母乘分母。` : `除以 ${c}/${d}，是在問原來的量包含幾份 ${c}/${d}。把兩個數都乘 ${d}/${c}，除數變成 1，所以改成乘倒數。`,
          op === '×' ? `(${a} × ${c}) / (${b} × ${d})` : `${a}/${b} × ${d}/${c}`);
      }
    } else if (expression) {
      const a = Number(expression[1]), b = Number(expression[3]), op = expression[2];
      if (['+', '-', '−', '－'].includes(op)) {
        const places = Math.max((expression[1].split('.')[1] || '').length, (expression[3].split('.')[1] || '').length);
        const scale = 10 ** places;
        const left = Math.round(a * scale), right = Math.round(b * scale);
        const subtract = op !== '+';
        add('建立位值', '每一位都要和相同單位對齊',
          places ? `把 1 分成 ${scale} 份，每小份是 ${1 / scale}。${a} 是 ${left} 小份，${b} 是 ${right} 小份。我們先用相同的小份來算。` : '用位值表來排數字：個位對個位，十位對十位，百位對百位。從最右邊開始，每一步只處理一個位值。',
          places ? `${a} = ${left} × ${1 / scale}\n${b} = ${right} × ${1 / scale}` : `${a} ${op} ${b}\n個 → 十 → 百 → 千`);
        let carry = 0;
        const count = String(Math.max(left, right)).length;
        for (let i = 0; i < count; i++) {
          const unit = 10 ** i;
          const x = Math.floor(left / unit) % 10, y = Math.floor(right / unit) % 10;
          const raw = subtract ? x - carry - y : x + y + carry;
          const nextCarry = subtract ? Number(raw < 0) : Math.floor(raw / 10);
          const digit = (raw + 10) % 10;
          const calculation = subtract ? `${x} − ${carry} − ${y}` : `${x} + ${y} + ${carry}`;
          add('逐位操作', `處理每份代表 ${unit / scale} 的這一位`,
            `這一位算 ${calculation}。${subtract && nextCarry ? '不夠減，把左邊一個單位換成這一位的 10 個單位。' : !subtract && nextCarry ? '滿 10 個就換成左邊 1 個單位。' : '這一位可以直接算。'}這一位留下 ${digit}，${nextCarry ? (subtract ? '下一位要記得少 1。' : '向下一位進 1。') : '再看下一位。'}`,
            `${calculation}${subtract && nextCarry ? ' + 10' : ''} = ${subtract && nextCarry ? raw + 10 : raw}\n這一位記 ${digit}`);
          carry = nextCarry;
        }
        if (!subtract && carry) add('整理進位', '最高位還有進位', '最後多出的一個單位，要放在左邊的新位值上，不能漏掉。', `最高位補上 ${carry}`);
      } else if (op === '×') {
        add('具體分組', '每組一樣多，先拆成容易算的部分', `把 ${a} 按位值拆開，每一部分都乘 ${b}，再合起來。每一部分都要算到，不能只乘其中一部分。`, `${a} × ${b}`);
        const digits = expression[1].replace('.', '').split('');
        const decimalPlaces = (expression[1].split('.')[1] || '').length;
        const parts = digits.map((digit, i) => Number(digit) * 10 ** (digits.length - i - 1 - decimalPlaces)).filter(Boolean);
        const clean = n => Number(n.toPrecision(12));
        parts.forEach(part => add('分配計算', `先算 ${clean(part)} 這一部分`, `這一部分是 ${clean(part)}，乘 ${b} 得到 ${clean(part * b)}。先記在白板上，等一下把各部分合起來。`, `${clean(part)} × ${b} = ${clean(part * b)}`));
        add('合併部分', '把剛才各部分的結果合起來', '各部分合起來，才是原來整個數的乘積。請先自己加加看，再核對最後一步。', parts.map(part => clean(part * b)).join(' + '));
      } else {
        const places = Math.max((expression[1].split('.')[1] || '').length, (expression[3].split('.')[1] || '').length);
        const scale = 10 ** places;
        const total = Math.round(a * scale), group = Math.round(b * scale);
        add('具體分組', '除法是在問可以分成幾組', `想像總共有 ${a}，每組裝 ${b}。每組必須一樣多，我們要找可以裝滿幾組。`, `總量 ${a} → 每組 ${b} → 幾組？`);
        if (places) add('統一單位', '一起換成較小的單位', `兩個數都乘 ${scale}，分組的結果不變。只改一個數，分組大小就不對了。`, `${a} ÷ ${b} = ${total} ÷ ${group}`);
        const quotient = Math.floor(total / group), remainder = total % group;
        add('試著分配', '先找不超過總量的完整組數', `用乘法試：${group} × ${quotient} = ${group * quotient}，再多一組就是 ${group * (quotient + 1)}，會超過 ${total}。所以完整組有 ${quotient} 組。`, `${group} × ${quotient} ≤ ${total} < ${group} × ${quotient + 1}`);
        add('檢查剩下', '剩下的量夠再裝一組嗎？', `拿走已經分好的 ${group * quotient}，剩下 ${remainder}。${remainder ? '不足一整組；如果題目要小數商，就把剩下的量繼續細分。' : '沒有剩下，表示剛好分完。'}`, `${total} − ${group * quotient} = ${remainder}`);
      }
    } else {
      const rules = [
        [/分數|分母|分子|\d+\/\d+|約分/, '把同樣大的整體分成一樣大的小份；分母說明分幾份，分子說明取幾份。運算前先確認每份是否一樣大。'],
        [/面積|體積|周長|圓周|表面積/, '先畫出題目描述的形狀，標上已知長度。周長沿邊走一圈，面積數鋪面的單位，體積數堆起來的單位，先確認題目要哪一種。'],
        [/速|距離|相遇|公里/, '畫出移動的路線，標上時間和每單位時間走的距離。距離是每段路累積的結果；兩個物體移動時，先看方向。'],
        [/倍數|公因數|公倍數|因數|質數/, '試著用一樣多的小組排出這些數。能整除的是因數，反覆累加得到倍數；共同的部分要再看題目要最大還是最小。'],
        [/時|分|秒|公尺|公分|毫米|公斤|公克|公升|毫升|元/, '先把每個數的單位寫出來。不同單位不能直接合併，先想一個大單位可以換成幾個小單位，再決定換算方向。'],
        [/比|百分|折|%/, '先找誰是比較的基準，把基準看作一整份。用一樣長的小段表示每一份，兩邊改變時要維持相同的比例。'],
        [/角|圖形|邊|形體|對稱/, '在紙上畫出或想像這個形狀，依序觀察邊、角、面或對摺後的位置，用特徵來判斷。'],
        [/排隊|第|前面|後面/, '畫一排圓圈，標明從哪一邊開始數。把題目中的人圈起來，注意算人數時是否包含他自己。'],
        [/平分|平均|每|幾組/, '用圓圈表示物品，再按照題目的分組方式圈起來。先確認已知的是組數還是每組數量，分組時每一組必須符合題意。']
      ];
      const rule = rules.find(([pattern]) => pattern.test(text));
      add('操作與表徵', '先把題目變成看得見的關係', rule ? rule[1] : '把題目中的物品畫成圓圈，或把條件整理成表格。逐一對照題目，先指出已知條件和要找的未知量，再思考它們的關係。', text);
      add('先想一想', '如果由你來教，你會先做哪一步？', '先不要急著看結果。請指著剛才的圖或條件，說說每個數代表什麼，再想一想可以怎樣列式或判斷。準備好後，按下一步和老師一起核對。', '已知條件 → 圖或關係 → 列式或判斷');
    }
    this._numericWorking(q.explanation).forEach(calculation => add('分步計算', '括號先算，接著先乘除再加減',
      `現在只做這一個運算：${calculation}。把這個結果放回原來的算式，再繼續下一步。`, calculation));
    const fragments = String(q.explanation || '').split(/[。；;！!]|[，,](?!\d{3})/u).map(part => part.trim()).filter(Boolean);
    fragments.forEach((part, i) => add('推理與整理', `一起推導：第 ${i + 1} 個關係`,
      `${i === 0 ? '回到這題的條件，老師先整理這個關係' : '接著，利用前一步的結果繼續想'}：${part}。請說說這一步的數字或特徵是從題目哪裡來的。`, part));
    add('回頭檢查', '結果有回答原來的問題嗎？', '把結果放回原題，逐一核對條件。計算題可以用反向運算驗算；圖形和比較題則重新核對特徵。最後確認單位和題目問的一樣，再看答案。', '核對條件 → 檢查計算或特徵 → 確認單位');
    add('整理答案', '現在，請完整說出你的答案', `根據剛才的推理，這題的答案是 ${q.answer}。請你用自己的話，從題目的條件開始，把剛才的做法再說一次。`, `答案：${q.answer}`);
    return steps;
  },

  /**
   * @brief Build 5-step teacher-style constructive addition lesson (Make-Ten or Base-10 Blocks).
   * @param {number} a First addend.
   * @param {number} b Second addend.
   * @param {number} sum Sum of a and b.
   * @param {Object} q Original question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildAdditionSteps(a, b, sum, q) {
    // Make-Ten method (湊十法) with interactive 10-frame
    if (a < 10 && b < 10 && sum > 10) {
      const need = 10 - a;
      const rest = b - need;
      const extraDots = Array.from({ length: b }, () => '<span class="w-4 h-4 rounded-full bg-amber-400 border border-amber-600 inline-block"></span>').join('');
      const restDots = Array.from({ length: rest }, () => '<span class="w-4 h-4 rounded-full bg-emerald-500 border border-emerald-700 inline-block"></span>').join('');
      return [
        {
          badge: '具體擺擺看',
          title: `拿出十格盒來算 ${a} + ${b}`,
          teacherSay: `小朋友，我們先不急著數手指頭喔！老師把 ${a} 個藍色圓片放進「十格盒」裡，旁邊還有 ${b} 個黃色圓片。`,
          voice: `小朋友，我們先不急著數手指頭喔！老師把 ${a} 個藍色圓片放進十格盒裡，旁邊還有 ${b} 個黃色圓片。`,
          visualHtml: `
            <div class="flex items-center justify-center gap-3 flex-wrap">
              ${this._renderTenFrame(a, 0, 0, `原本有 ${a} 個`)}
              <span class="text-xl font-black text-slate-400">+</span>
              <div class="inline-flex flex-col items-center bg-amber-50 border-2 border-amber-300 rounded-xl p-2.5">
                <div class="text-[11px] font-black text-amber-800 mb-1.5">還要加 ${b} 個</div>
                <div class="flex flex-wrap gap-1 justify-center max-w-[110px]">${extraDots}</div>
              </div>
            </div>
          `
        },
        {
          badge: '老師小提問',
          title: `想一想：${a} 差幾個就滿 10？`,
          teacherSay: `你看看十格盒裡面的虛線空格！已經放了 ${a} 個，還差 ${need} 個就能裝滿一整個「10」囉！`,
          voice: `你看看十格盒裡面的空格！已經放了 ${a} 個，想一想，還差幾個就能裝滿一整個十呢？答對了，就是差 ${need} 個！`,
          visualHtml: `
            <div class="flex items-center justify-center gap-3 flex-wrap">
              ${this._renderTenFrame(a, 0, 0, `空了 ${need} 格！`)}
              <div class="bg-amber-100 border-2 border-amber-400 rounded-2xl px-3 py-2 text-xs sm:text-sm font-black text-amber-950 animate-pop">
                💡 ${a} 再加 <span class="text-rose-600 text-base">${need}</span> 就是 10！
              </div>
            </div>
          `
        },
        {
          badge: '拆數搬家',
          title: `把 ${b} 拆成 ${need} 和 ${rest}`,
          teacherSay: `所以我們把 ${b} 拆開，借出 ${need} 個搬進十格盒湊成 10，外面還會剩下 ${rest} 個！`,
          voice: `所以我們把 ${b} 拆成 ${need} 和 ${rest}，先把 ${need} 個搬進十格盒湊成十，外面還剩下 ${rest} 個！`,
          visualHtml: `
            <div class="flex items-center justify-center gap-3 flex-wrap">
              ${this._renderTenFrame(a, need, 0, `裝滿 10 個！(${a}+${need})`)}
              <span class="text-xl font-black text-slate-400">+</span>
              <div class="inline-flex flex-col items-center bg-emerald-50 border-2 border-emerald-300 rounded-xl p-2.5 animate-pop">
                <div class="text-[11px] font-black text-emerald-800 mb-1.5">剩下 ${rest} 個</div>
                <div class="flex flex-wrap gap-1 justify-center max-w-[90px]">${restDots}</div>
              </div>
            </div>
          `
        },
        {
          badge: '合起來算',
          title: `1 個十和 ${rest} 個一合起來`,
          teacherSay: `現在看是不是超級簡單！滿滿一盒 10，再加上外面的 ${rest} 個，10 + ${rest} 就是 ${sum} 啦！`,
          voice: `現在是不是超級簡單！滿滿一盒十，再加上外面的 ${rest} 個，十加 ${rest} 等於 ${sum}！`,
          visualHtml: `
            <div class="flex items-center justify-center gap-2 text-base sm:text-lg font-black animate-pop flex-wrap">
              <span class="px-3 py-1.5 rounded-xl bg-sky-100 border-2 border-sky-400 text-sky-900">1 盒 10</span>
              <span>+</span>
              <span class="px-3 py-1.5 rounded-xl bg-emerald-100 border-2 border-emerald-400 text-emerald-900">${rest} 個一</span>
              <span>=</span>
              <span class="px-4 py-1.5 rounded-xl bg-amber-300 border-2 border-amber-500 text-amber-950">${sum}</span>
            </div>
          `
        },
        {
          badge: '學會湊十法',
          title: '整理成建構式算式',
          teacherSay: `以後看到 ${a} + ${b}，腦中只要想「${a} + ${need} = 10，10 + ${rest} = ${sum}」，不用數手指也能又快又準！答案是 ${q.answer}。`,
          voice: `以後看到 ${a} 加 ${b}，只要想 ${a} 加 ${need} 等於十，十加 ${rest} 等於 ${sum}，答案就是 ${q.answer}！你真棒！`,
          visualHtml: `
            <div class="bg-white rounded-xl border-2 border-emerald-300 p-2.5 text-center space-y-1 animate-pop">
              <div class="text-xs font-bold text-slate-500">建構思考路線</div>
              <div class="text-sm sm:text-base font-black text-emerald-900">${a} + ${b} ＝ (${a} + ${need}) + ${rest} ＝ 10 + ${rest} ＝ <span class="text-rose-600">${sum}</span></div>
            </div>
          `
        }
      ];
    }

    // Place-value Base-10 blocks decomposition (位值積木拆解法)
    const aT = Math.floor(a / 10);
    const aO = a % 10;
    const bT = Math.floor(b / 10);
    const bO = b % 10;
    const onesSum = aO + bO;
    const carry = onesSum >= 10 ? 1 : 0;
    const finalOnes = onesSum % 10;
    const tensVal = (aT + bT) * 10;

    return [
      {
        badge: '拿出積木',
        title: `用十位長條和個位方塊排出 ${a} 與 ${b}`,
        teacherSay: `小朋友，數字變大時不要怕！我們用積木來幫忙：1 根黃色長條代表 10，1 顆藍色方塊代表 1。`,
        voice: `小朋友，數字變大時不要怕！我們用積木來幫忙，一根黃色長條代表十，一顆藍色方塊代表一。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-3 flex-wrap">
            ${this._renderBase10(aT, aO, `${a} ＝ ${aT * 10} ＋ ${aO}`)}
            <span class="text-xl font-black text-slate-400">+</span>
            ${this._renderBase10(bT, bO, `${b} ＝ ${bT * 10} ＋ ${bO}`)}
          </div>
        `
      },
      {
        badge: '先算十位',
        title: '把「幾十」和「幾十」先合起來',
        teacherSay: `先把黃色的十位長條放一起：${aT * 10} + ${bT * 10} = ${tensVal}，總共有 ${aT + bT} 根十位長條！`,
        voice: `先把黃色的十位長條放一起，${aT * 10} 加 ${bT * 10} 等於 ${tensVal}。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-3 flex-wrap animate-pop">
            ${this._renderBase10(aT + bT, 0, `十位合起來：${tensVal}`)}
          </div>
        `
      },
      {
        badge: carry ? '個位滿十進位' : '再算個位',
        title: carry ? `個位 ${aO} + ${bO} = ${onesSum}，滿 10 要換長條！` : `把個位方塊合起來：${aO} + ${bO} = ${onesSum}`,
        teacherSay: carry
          ? `再看藍色小方塊：${aO} + ${bO} = ${onesSum}！哇，超過 10 個了！我們把其中 10 顆小方塊換成 1 根十位長條，還剩 ${finalOnes} 顆小方塊！`
          : `再看藍色小方塊：${aO} + ${bO} = ${onesSum}，沒有超過 10，直接保留 ${onesSum} 顆小方塊！`,
        voice: carry
          ? `再看個位小方塊，${aO} 加 ${bO} 等於 ${onesSum}，滿十了！把十顆換成一根十位長條，剩下 ${finalOnes} 顆小方塊！`
          : `再看個位小方塊，${aO} 加 ${bO} 等於 ${onesSum}。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-2 flex-wrap animate-pop">
            ${this._renderBase10(carry, finalOnes, carry ? `${onesSum} 換成 10 ＋ ${finalOnes}` : `個位合起來：${onesSum}`, 'bg-emerald-400 border-emerald-600')}
          </div>
        `
      },
      {
        badge: '全部合起來',
        title: `算出最終答案 ${sum}`,
        teacherSay: `最後把十位和個位全部合起來：${tensVal} + ${onesSum} = ${sum}！所以正確答案是 ${q.answer}，是不是很清楚呢？`,
        voice: `最後全部合起來，${tensVal} 加 ${onesSum} 等於 ${sum}！所以正確答案是 ${q.answer}！`,
        visualHtml: `
          <div class="bg-white rounded-xl border-2 border-emerald-300 p-2.5 text-center space-y-1 animate-pop">
            <div class="text-sm sm:text-base font-black text-emerald-900">${tensVal} ＋ ${onesSum} ＝ <span class="text-rose-600 text-lg">${sum}</span></div>
          </div>
        `
      }
    ];
  },

  /**
   * @brief Build 5-step teacher-style constructive subtraction lesson (Break-Ten or Borrowing).
   * @param {number} a Minuend.
   * @param {number} b Subtrahend.
   * @param {number} diff Difference (a - b).
   * @param {Object} q Original question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildSubtractionSteps(a, b, diff, q) {
    // Break-Ten method (破十法)
    if (a > 10 && a < 20 && b < 10 && (a % 10) < b) {
      const ones = a % 10;
      const fromTen = 10 - b;
      const onesDots = Array.from({ length: ones }, () => '<span class="w-4 h-4 rounded-full bg-emerald-500 border border-emerald-700 inline-block"></span>').join('');
      return [
        {
          badge: '觀察問題',
          title: `算 ${a} − ${b}，個位不夠減怎麼辦？`,
          teacherSay: `小朋友你看，${a} 是「1 盒 10」再加上「外面 ${ones} 個」。現在要拿走 ${b} 個，可是外面只有 ${ones} 個不夠拿，怎麼辦呢？`,
          voice: `小朋友你看，${a} 是一盒十再加上外面 ${ones} 個。要拿走 ${b} 個，外面只有 ${ones} 個不夠拿，怎麼辦呢？`,
          visualHtml: `
            <div class="flex items-center justify-center gap-3 flex-wrap">
              ${this._renderTenFrame(10, 0, 0, '1 盒 10')}
              <span class="text-xl font-black text-slate-400">+</span>
              <div class="inline-flex flex-col items-center bg-emerald-50 border-2 border-emerald-300 rounded-xl p-2.5">
                <div class="text-[11px] font-black text-emerald-800 mb-1">外面 ${ones} 個（不夠減 ${b}）</div>
                <div class="flex gap-1">${onesDots}</div>
              </div>
            </div>
          `
        },
        {
          badge: '破十法妙招',
          title: `直接從「1 盒 10」裡面拿走 ${b} 個！`,
          teacherSay: `老師教你超好用的「破十法」！我們直接打開 10 的盒子，從 10 裡面劃掉 ${b} 個，盒子裡還會剩下 ${fromTen} 個！`,
          voice: `老師教你破十法！直接從十的盒子裡拿走 ${b} 個，十減 ${b} 等於 ${fromTen}，盒子裡剩下 ${fromTen} 個！`,
          visualHtml: `
            <div class="flex items-center justify-center gap-3 flex-wrap animate-pop">
              ${this._renderTenFrame(10, 0, b, `10 拿走 ${b}，剩 ${fromTen}`)}
              <div class="bg-rose-50 border-2 border-rose-300 rounded-xl px-3 py-2 text-xs sm:text-sm font-black text-rose-800">
                10 − ${b} ＝ ${fromTen}
              </div>
            </div>
          `
        },
        {
          badge: '合起來數',
          title: `把剩下的 ${fromTen} 和外面的 ${ones} 合起來`,
          teacherSay: `別忘了外面原本還有 ${ones} 個喔！把盒子裡剩下的 ${fromTen} 個和外面的 ${ones} 個合起來：${fromTen} + ${ones} = ${diff}！`,
          voice: `別忘了外面原本還有 ${ones} 個喔！把剩下的 ${fromTen} 加上外面的 ${ones}，等於 ${diff}！`,
          visualHtml: `
            <div class="flex items-center justify-center gap-2 text-base sm:text-lg font-black animate-pop flex-wrap">
              <span class="px-3 py-1.5 rounded-xl bg-sky-100 border-2 border-sky-400">剩 ${fromTen}</span>
              <span>+</span>
              <span class="px-3 py-1.5 rounded-xl bg-emerald-100 border-2 border-emerald-400">原本 ${ones}</span>
              <span>=</span>
              <span class="px-4 py-1.5 rounded-xl bg-amber-300 border-2 border-amber-500">${diff}</span>
            </div>
          `
        },
        {
          badge: '小偵探驗算',
          title: '用加法檢查答案對不對',
          teacherSay: `算完之後我們當小偵探驗算一下：${diff} + ${b} = ${a}，跟原本一模一樣！所以正確答案確定是 ${q.answer}！`,
          voice: `我們用加法驗算一下，${diff} 加 ${b} 等於 ${a}，完全正確！所以答案就是 ${q.answer}！`,
          visualHtml: `
            <div class="bg-white rounded-xl border-2 border-emerald-300 p-2.5 text-center text-sm font-black text-emerald-900 animate-pop">
              🔍 驗算：${diff} ＋ ${b} ＝ ${a} ✅ 正確答案：${q.answer}
            </div>
          `
        }
      ];
    }

    const aT = Math.floor(a / 10);
    const aO = a % 10;
    const bT = Math.floor(b / 10);
    const bO = b % 10;
    const needBorrow = aO < bO && aT > 0;

    return [
      {
        badge: '看懂題目',
        title: `從 ${a} 裡面拿走 ${b}`,
        teacherSay: `小朋友，減法就是「從全部裡面拿走一部分」。原本有 ${a}，我們要拿走 ${b}，看看還剩下多少！`,
        voice: `小朋友，原本有 ${a}，我們要從裡面拿走 ${b}，看看還剩下多少！`,
        visualHtml: `
          <div class="flex items-center justify-center gap-3 flex-wrap">
            ${this._renderBase10(aT, aO, `原本有 ${a}`)}
            <span class="text-xl font-black text-rose-500">− ${b}</span>
          </div>
        `
      },
      {
        badge: needBorrow ? '退位借十' : '分位計算',
        title: needBorrow ? `個位 ${aO} 不夠減 ${bO}，向十位借 1 個十！` : '十位減十位、個位減個位',
        teacherSay: needBorrow
          ? `你看個位 ${aO} 不夠減 ${bO}，所以我們跟十位借 1 根長條拆成 10 顆小方塊，變成 ${aO + 10} 減 ${bO} 等於 ${aO + 10 - bO}；十位剩下 ${(aT - 1) * 10} 減 ${bT * 10} 等於 ${(aT - 1 - bT) * 10}！`
          : `個位 ${aO} − ${bO} = ${aO - bO}，十位 ${aT * 10} − ${bT * 10} = ${(aT - bT) * 10}，分開減好輕鬆！`,
        voice: needBorrow
          ? `個位 ${aO} 不夠減 ${bO}，向十位借十變成 ${aO + 10} 減 ${bO} 等於 ${aO + 10 - bO}，十位剩下 ${(aT - 1) * 10} 減 ${bT * 10} 等於 ${(aT - 1 - bT) * 10}。`
          : `個位 ${aO} 減 ${bO} 等於 ${aO - bO}，十位 ${aT * 10} 減 ${bT * 10} 等於 ${(aT - bT) * 10}。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-2 flex-wrap text-xs sm:text-sm font-black animate-pop">
            <span class="px-3 py-1.5 rounded-xl bg-amber-100 border-2 border-amber-300">十位：${needBorrow ? `${(aT - 1) * 10} − ${bT * 10} ＝ ${(aT - 1 - bT) * 10}` : `${aT * 10} − ${bT * 10} ＝ ${(aT - bT) * 10}`}</span>
            <span class="px-3 py-1.5 rounded-xl bg-sky-100 border-2 border-sky-300">個位：${needBorrow ? `${aO + 10} − ${bO} ＝ ${aO + 10 - bO}` : `${aO} − ${bO} ＝ ${aO - bO}`}</span>
          </div>
        `
      },
      {
        badge: '小偵探驗算',
        title: `合起來是 ${diff}，用加法驗算！`,
        teacherSay: `把剩下的十位和個位合起來就是 ${diff}！我們用加法反推檢查：${diff} + ${b} = ${a}，完全正確！答案是 ${q.answer}。`,
        voice: `合起來是 ${diff}！用加法驗算，${diff} 加 ${b} 等於 ${a}，完全正確！答案是 ${q.answer}。`,
        visualHtml: `
          <div class="bg-white rounded-xl border-2 border-emerald-300 p-2.5 text-center text-sm sm:text-base font-black text-emerald-900 animate-pop">
            ${a} − ${b} ＝ <span class="text-rose-600">${diff}</span>　（驗算：${diff} ＋ ${b} ＝ ${a} ✅）
          </div>
        `
      }
    ];
  },

  /**
   * @brief Build teacher-style constructive multiplication lesson (Dot Array / Area Model).
   * @param {number} a Multiplicand.
   * @param {number} b Multiplier.
   * @param {number} prod Product (a * b).
   * @param {Object} q Original question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildMultiplicationSteps(a, b, prod, q) {
    if (b <= 9 && a <= 12) {
      const rowsHtml = Array.from({ length: b }, (_, r) => {
        const dots = Array.from({ length: a }, () => '<span class="w-3 h-3 rounded-full bg-sky-500 inline-block"></span>').join('');
        return `<div class="flex items-center gap-1.5"><span class="text-[10px] font-black text-slate-500 w-9">第${r + 1}排</span><div class="flex gap-1">${dots}</div><span class="text-[11px] font-black text-sky-700 ml-1">(${a * (r + 1)})</span></div>`;
      }).join('');
      const repeated = Array(b).fill(a).join(' + ');
      return [
        {
          badge: '理解乘法意義',
          title: `${a} × ${b} 是什麼意思？`,
          teacherSay: `小朋友，乘法其實就是「很多組一樣多的數合起來」！${a} × ${b} 代表「每一排有 ${a} 個，總共有 ${b} 排」。`,
          voice: `小朋友，乘法就是很多組一樣多的數合起來！${a} 乘以 ${b} 代表每一排有 ${a} 個，總共有 ${b} 排。`,
          visualHtml: `
            <div class="inline-flex flex-col gap-1 bg-white border-2 border-sky-200 rounded-xl p-2.5 mx-auto">
              ${rowsHtml}
            </div>
          `
        },
        {
          badge: '一排一排累加',
          title: `把 ${b} 排的 ${a} 連加起來`,
          teacherSay: `我們一排一排往上數：${repeated}，一共加了 ${b} 次，最後數到 ${prod}！`,
          voice: `我們一排一排累加，把 ${b} 個 ${a} 全部合起來，總共是 ${prod}！`,
          visualHtml: `
            <div class="bg-amber-50 border-2 border-amber-300 rounded-xl p-2.5 text-center space-y-1 animate-pop">
              <div class="text-xs font-bold text-slate-600">${repeated}</div>
              <div class="text-lg font-black text-amber-900">＝ ${prod}</div>
            </div>
          `
        },
        {
          badge: '背好口訣更快',
          title: `確認答案：${q.answer}`,
          teacherSay: `懂了原理之後，搭配九九乘法口訣「${a} 乘以 ${b} 等於 ${prod}」，就能一秒算出答案 ${q.answer} 囉！`,
          voice: `懂了原理之後，搭配乘法口訣，${a} 乘以 ${b} 等於 ${prod}，答案就是 ${q.answer}！`,
          visualHtml: `
            <div class="text-center animate-pop">
              <span class="inline-block px-4 py-1.5 rounded-xl bg-emerald-100 border-2 border-emerald-400 text-base font-black text-emerald-900">✅ ${a} × ${b} ＝ ${prod}（答案：${q.answer}）</span>
            </div>
          `
        }
      ];
    }

    const aT = Math.floor(a / 10) * 10;
    const aO = a % 10;
    return [
      {
        badge: '面積拆解法',
        title: `把大數字 ${a} 拆成 ${aT} 和 ${aO}`,
        teacherSay: `數字太大不好直接背口訣，老師教你把 ${a} 切成「${aT}」和「${aO}」兩塊，分別乘以 ${b} 再合起來！`,
        voice: `數字太大不好直接算，我們把 ${a} 拆成 ${aT} 和 ${aO} 兩塊，分別乘以 ${b} 再合起來！`,
        visualHtml: `
          <div class="flex items-stretch justify-center gap-1 max-w-xs mx-auto animate-pop">
            <div class="flex-1 bg-sky-100 border-2 border-sky-400 rounded-l-xl p-2 text-center">
              <div class="text-[11px] font-bold text-sky-700">${aT} × ${b}</div>
              <div class="text-base font-black text-sky-900">${aT * b}</div>
            </div>
            <div class="flex-1 bg-emerald-100 border-2 border-emerald-400 rounded-r-xl p-2 text-center">
              <div class="text-[11px] font-bold text-emerald-700">${aO} × ${b}</div>
              <div class="text-base font-black text-emerald-900">${aO * b}</div>
            </div>
          </div>
        `
      },
      {
        badge: '合併兩塊',
        title: `把 ${aT * b} 和 ${aO * b} 加起來`,
        teacherSay: `最後把兩塊的結果合起來：${aT * b} + ${aO * b} = ${prod}！所以正確答案是 ${q.answer}！`,
        voice: `最後把 ${aT * b} 加 ${aO * b} 合起來，等於 ${prod}！所以正確答案是 ${q.answer}！`,
        visualHtml: `
          <div class="text-center animate-pop">
            <span class="inline-block px-4 py-1.5 rounded-xl bg-amber-300 border-2 border-amber-500 text-base font-black text-amber-950">${aT * b} ＋ ${aO * b} ＝ ${prod}</span>
          </div>
        `
      }
    ];
  },

  /**
   * @brief Build teacher-style constructive division lesson (Fair Sharing Plates).
   * @param {number} a Dividend.
   * @param {number} b Divisor.
   * @param {number} quo Quotient.
   * @param {number} rem Remainder.
   * @param {Object} q Original question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildDivisionSteps(a, b, quo, rem, q) {
    const showBoxes = Math.min(b, 8);
    const plates = Array.from({ length: showBoxes }, (_, i) =>
      `<div class="px-2.5 py-1.5 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-center"><div class="text-[10px] font-bold text-emerald-700">第${i + 1}盤</div><div class="text-sm font-black text-emerald-900">${quo} 個</div></div>`
    ).join('');
    return [
      {
        badge: '公平分糖果',
        title: `把 ${a} 個東西平分成 ${b} 盤`,
        teacherSay: `小朋友，除法就是「公平分東西」，每一個盤子都要分到一樣多喔！我們要把 ${a} 個平均分給 ${b} 個盤子。`,
        voice: `小朋友，除法就是公平分東西，每個盤子都要一樣多！我們把 ${a} 個平均分給 ${b} 個盤子。`,
        visualHtml: `<div class="flex flex-wrap justify-center gap-1.5 animate-pop">${plates}${b > 8 ? '<span class="text-xs font-black text-slate-500 self-center">...</span>' : ''}</div>`
      },
      {
        badge: '想乘法找答案',
        title: `想一想：${b} 乘以多少最接近 ${a}？`,
        teacherSay: `我們用乘法幫幫忙：${b} × ${quo} = ${b * quo}！所以每盤剛好可以分到 ${quo} 個${rem > 0 ? `，最後還會剩下 ${rem} 個不夠再一人分一個，這就是餘數 ${rem}！` : '，而且剛好分完，一個都不剩！'}`,
        voice: `用乘法幫忙想，${b} 乘以 ${quo} 等於 ${b * quo}！每盤分到 ${quo} 個${rem > 0 ? `，剩下餘數 ${rem} 個` : '，剛好分完'}！`,
        visualHtml: `
          <div class="bg-amber-50 border-2 border-amber-300 rounded-xl p-2.5 text-center space-y-1 animate-pop">
            <div class="text-xs font-bold text-slate-600">乘法檢查：${b} × ${quo}${rem > 0 ? ` ＋ ${rem}` : ''} ＝ ${a}</div>
            <div class="text-base font-black text-amber-950">${a} ÷ ${b} ＝ ${quo}${rem > 0 ? ` ⋯ ${rem}` : ''}</div>
          </div>
        `
      },
      {
        badge: '確認答案',
        title: `正確答案是 ${q.answer}`,
        teacherSay: `每次算完除法，記得檢查「餘數一定要比除數小」喔！這題的正確答案就是 ${q.answer}！`,
        voice: `算完除法記得檢查，餘數一定要比除數小喔！這題的正確答案是 ${q.answer}！`,
        visualHtml: `
          <div class="text-center animate-pop">
            <span class="inline-block px-4 py-1.5 rounded-xl bg-emerald-100 border-2 border-emerald-400 text-base font-black text-emerald-900">✅ 正確答案：${q.answer}</span>
          </div>
        `
      }
    ];
  },

  /**
   * @brief Render the explainer container HTML and bind it to a question.
   * @param {Object} q Question object.
   * @param {string} [containerId='math-explainer-root'] Target DOM element ID.
   * @return {string} Initial HTML markup for the constructive math explainer widget.
   */
  renderContainer(q, containerId = 'math-explainer-root') {
    this.stop();
    this._state.steps = this.buildSteps(q);
    this._state.currentStep = 0;
    this._state.containerId = containerId;

    setTimeout(() => {
      this._renderCurrentStep();
    }, 0);

    return `<div id="${containerId}" class="mt-2.5 rounded-2xl bg-white/95 border-2 border-sky-300 p-3 sm:p-4 shadow-sm space-y-2.5 text-slate-800"></div>`;
  },

  /**
   * @brief Start or replay the teacher-style animated and voice-narrated lesson from step 1.
   */
  replay() {
    this.stop();
    if (!this._state.steps.length) return;
    this._state.currentStep = 0;
    this._state.isPlaying = true;
    this._playStep(0);
  },

  /**
   * @brief Move to the previous or next explanation step manually.
   * @param {number} delta Step offset (-1 or +1).
   */
  stepBy(delta) {
    this.stop();
    const total = this._state.steps.length;
    if (!total) return;
    const next = Math.max(0, Math.min(total - 1, this._state.currentStep + delta));
    this._state.currentStep = next;
    this._renderCurrentStep();
  },

  /**
   * @brief Play a specific step with visual animation and voice narration, then advance.
   * @param {number} idx Zero-based step index.
   */
  _playStep(idx) {
    if (!this._state.isPlaying || idx >= this._state.steps.length) {
      this._state.isPlaying = false;
      this._renderCurrentStep();
      return;
    }
    this._state.currentStep = idx;
    this._renderCurrentStep();
    const step = this._state.steps[idx];
    this._speak(step.voice || step.teacherSay, () => {
      if (!this._state.isPlaying) return;
      if (idx + 1 < this._state.steps.length) {
        this._playStep(idx + 1);
      } else {
        this._state.isPlaying = false;
        this._renderCurrentStep();
      }
    });
  },

  /**
   * @brief Render the current teacher whiteboard step, speech bubble, and playback controls.
   */
  _renderCurrentStep() {
    const el = document.getElementById(this._state.containerId);
    if (!el || !this._state.steps.length) return;

    const total = this._state.steps.length;
    const idx = this._state.currentStep;
    const step = this._state.steps[idx];
    const pct = Math.round(((idx + 1) / total) * 100);

    el.innerHTML = `
      <div class="flex items-center justify-between flex-wrap gap-2">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="px-2.5 py-0.5 rounded-lg bg-sky-500 text-white text-[11px] font-black">👩‍🏫 建構式數學小教室</span>
          <span class="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-black">${step.badge}</span>
          <span class="text-xs font-black text-sky-800">${idx + 1} / ${total}</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="MathExplainer.toggleVoice()"
                  class="btn-game px-2.5 py-1 rounded-xl border text-xs font-black ${this._state.voiceEnabled ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-slate-100 border-slate-300 text-slate-500'}"
                  title="切換老師語音解說">
            ${this._state.voiceEnabled ? '🔊 語音開' : '🔇 語音關'}
          </button>
          ${this._state.isPlaying
            ? `<button onclick="MathExplainer.pause()" class="btn-game px-2.5 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 border border-rose-300 text-rose-800 text-xs font-black">⏸ 暫停</button>`
            : ''
          }
          <button onclick="MathExplainer.replay()"
                  class="btn-game px-3 py-1 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-600 text-amber-950 text-xs font-black shadow-sm"
                  title="從頭播放老師動畫與語音解說">
            ${this._state.isPlaying ? '🔄 重播' : '▶️ 老師講解／重播'}
          </button>
        </div>
      </div>

      <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-500 transition-all duration-300" style="width: ${pct}%"></div>
      </div>

      <!-- Current teaching step. -->
      <div class="rounded-2xl bg-sky-50/75 border-2 border-sky-200 p-3 sm:p-3.5 space-y-2.5">
        <div class="text-xs sm:text-sm font-black text-sky-900 text-center">${this._escape(step.title)}</div>
        <div class="py-1 flex justify-center">${step.visualHtml}</div>
        <!-- Teacher narration. -->
        <div class="flex items-start gap-2 bg-white rounded-xl border border-amber-200 p-2.5 shadow-sm">
          <span class="text-2xl shrink-0 leading-none">👩‍🏫</span>
          <p class="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">${this._escape(step.teacherSay)}</p>
        </div>
      </div>

      <div class="flex items-center justify-between gap-2">
        <button onclick="MathExplainer.stepBy(-1)" ${idx === 0 ? 'disabled' : ''}
                class="btn-game px-3 py-1 rounded-xl border text-xs font-black ${idx === 0 ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'}">
          ⏮ 上一步
        </button>
        <div class="flex items-center gap-1.5">
          ${this._state.steps.map((_, i) => `<span class="w-2.5 h-2.5 rounded-full ${i === idx ? 'bg-sky-500 scale-110' : 'bg-slate-300'} transition"></span>`).join('')}
        </div>
        <button onclick="MathExplainer.stepBy(1)" ${idx === total - 1 ? 'disabled' : ''}
                class="btn-game px-3 py-1 rounded-xl border text-xs font-black ${idx === total - 1 ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'}">
          下一步 ⏭
        </button>
      </div>
    `;
  }
};

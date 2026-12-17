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
    const isMuted = typeof AudioEngine !== 'undefined' && AudioEngine.muted;
    if (!this._state.voiceEnabled || isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this._state.timerId = setTimeout(onDone, 3400);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const cleanText = String(text)
        .replace(/×/g, '乘以')
        .replace(/÷/g, '除以')
        .replace(/\+/g, '加')
        .replace(/−|-/g, '減')
        .replace(/＝|=/g, '等於')
        .replace(/⋯/g, '餘')
        .replace(/[「」『』～]/g, ' ');
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'zh-TW';
      utter.rate = 0.92;
      utter.pitch = 1.06;

      let finished = false;
      const doneOnce = () => {
        if (finished) return;
        finished = true;
        if (this._state.timerId) {
          clearTimeout(this._state.timerId);
          this._state.timerId = null;
        }
        onDone();
      };

      utter.onend = () => {
        this._state.timerId = setTimeout(doneOnce, 550);
      };
      utter.onerror = () => {
        this._state.timerId = setTimeout(doneOnce, 2200);
      };

      this._state.timerId = setTimeout(doneOnce, Math.max(5500, cleanText.length * 380));
      window.speechSynthesis.speak(utter);
    } catch (_) {
      this._state.timerId = setTimeout(onDone, 3000);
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
    const exprSource = `${q.explanation || ''} ${q.text || ''}`;

    const addMatch = exprSource.match(/(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)/);
    if (addMatch) {
      const a = parseInt(addMatch[1], 10);
      const b = parseInt(addMatch[2], 10);
      const sum = parseInt(addMatch[3], 10);
      if (a + b === sum && a > 0 && b > 0 && sum <= 200) {
        return this._buildAdditionSteps(a, b, sum, q);
      }
    }

    const subMatch = exprSource.match(/(\d+)\s*[-－−]\s*(\d+)\s*=\s*(\d+)/);
    if (subMatch) {
      const a = parseInt(subMatch[1], 10);
      const b = parseInt(subMatch[2], 10);
      const diff = parseInt(subMatch[3], 10);
      if (a - b === diff && a > 0 && b > 0 && a <= 200) {
        return this._buildSubtractionSteps(a, b, diff, q);
      }
    }

    const mulMatch = exprSource.match(/(\d+)\s*[×xX*]\s*(\d+)\s*=\s*(\d+)/);
    if (mulMatch) {
      const a = parseInt(mulMatch[1], 10);
      const b = parseInt(mulMatch[2], 10);
      const prod = parseInt(mulMatch[3], 10);
      if (a * b === prod && a > 0 && b > 0 && prod <= 500) {
        return this._buildMultiplicationSteps(a, b, prod, q);
      }
    }

    const divMatch = exprSource.match(/(\d+)\s*÷\s*(\d+)\s*=\s*(\d+)(?:\s*[⋯...餘]+\s*(\d+))?/);
    if (divMatch) {
      const a = parseInt(divMatch[1], 10);
      const b = parseInt(divMatch[2], 10);
      const quo = parseInt(divMatch[3], 10);
      const rem = divMatch[4] ? parseInt(divMatch[4], 10) : 0;
      if (b > 0 && b * quo + rem === a && a <= 200) {
        return this._buildDivisionSteps(a, b, quo, rem, q);
      }
    }

    return this._buildGeneralSteps(q);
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
   * @brief Build 4-step teacher-style constructive reasoning lesson for general/word problems.
   * @param {Object} q Question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildGeneralSteps(q) {
    const nums = (String(q.text || '').match(/\d+(?:\.\d+)?/g) || []).slice(0, 6);
    const clueChips = nums.length
      ? nums.map((n) => `<span class="px-2.5 py-1 rounded-xl bg-amber-100 border-2 border-amber-400 text-amber-950 text-sm font-black">${n}</span>`).join('')
      : '<span class="px-3 py-1 rounded-xl bg-sky-100 border-2 border-sky-300 text-sky-900 text-xs font-black">仔細觀察題目文字與條件</span>';
    const expText = q.explanation || '依題目條件一步一步推導即可算出答案。';

    return [
      {
        badge: '第一步：當偵探',
        title: '先圈出題目裡的關鍵線索',
        teacherSay: '小朋友，看到應用題或圖形題不要緊張！第一步先像小偵探一樣，把題目裡出現的數字和重要條件圈出來。',
        voice: '小朋友，看到題目不要緊張！第一步先像小偵探一樣，把題目裡的關鍵數字和條件找出來。',
        visualHtml: `
          <div class="text-center space-y-1.5">
            <div class="text-[11px] font-bold text-slate-500">🔍 題目關鍵線索</div>
            <div class="flex flex-wrap justify-center gap-1.5 animate-pop">${clueChips}</div>
          </div>
        `
      },
      {
        badge: '第二步：畫圖思考',
        title: '跟著老師一步一步拆解思路',
        teacherSay: `接著我們把線索整理起來思考：${expText}`,
        voice: `第二步，跟著老師一步一步思考：${expText}`,
        visualHtml: `
          <div class="bg-white rounded-xl p-3 border-2 border-indigo-200 text-xs sm:text-sm font-black text-indigo-900 leading-relaxed animate-pop">
            📝 ${expText}
          </div>
        `
      },
      {
        badge: '第三步：核對答案',
        title: `確認單位與結果：${q.answer}`,
        teacherSay: `最後一步最重要！再回頭看一次題目問什麼、單位對不對，確認無誤後，答案就是「${q.answer}」囉！`,
        voice: `最後一步，回頭檢查題目問什麼和單位對不對，正確答案就是 ${q.answer}！你學起來了嗎？`,
        visualHtml: `
          <div class="text-center animate-pop">
            <span class="inline-block px-4 py-1.5 rounded-xl bg-amber-300 border-2 border-amber-500 text-base sm:text-lg font-black text-amber-950">
              🌟 正確答案：${q.answer}
            </span>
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

      <!-- 教室白板視覺區 -->
      <div class="rounded-2xl bg-sky-50/75 border-2 border-sky-200 p-3 sm:p-3.5 space-y-2.5">
        <div class="text-xs sm:text-sm font-black text-sky-900 text-center">${step.title}</div>
        <div class="py-1 flex justify-center">${step.visualHtml}</div>
        <!-- 老師對話氣泡 -->
        <div class="flex items-start gap-2 bg-white rounded-xl border border-amber-200 p-2.5 shadow-sm">
          <span class="text-2xl shrink-0 leading-none">👩‍🏫</span>
          <p class="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">${step.teacherSay}</p>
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

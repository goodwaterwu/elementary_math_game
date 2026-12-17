/**
 * @file js/math-explainer.js
 * @brief Taiwan elementary school constructive mathematics (建構式數學)
 *        step-by-step animated & voice explanation engine with replay support.
 */

/**
 * @brief Constructive math explanation builder, animator, and zh-TW voice narrator.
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
      } catch (_) {
        // Ignore speech synthesis errors on unsupported browsers
      }
    }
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
   * @brief Speak a Traditional Chinese narration string using Web Speech API (zh-TW).
   * @param {string} text Narration text to speak.
   * @param {Function} onDone Callback invoked when speech completes or cannot play.
   */
  _speak(text, onDone) {
    const isMuted = typeof AudioEngine !== 'undefined' && AudioEngine.muted;
    if (!this._state.voiceEnabled || isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this._state.timerId = setTimeout(onDone, 2600);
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
        .replace(/⋯/g, '餘');
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'zh-TW';
      utter.rate = 0.95;
      utter.pitch = 1.05;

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
        this._state.timerId = setTimeout(doneOnce, 450);
      };
      utter.onerror = () => {
        this._state.timerId = setTimeout(doneOnce, 1800);
      };

      // Safety fallback in case browser speechSynthesis stalls
      this._state.timerId = setTimeout(doneOnce, Math.max(4500, cleanText.length * 360));
      window.speechSynthesis.speak(utter);
    } catch (_) {
      this._state.timerId = setTimeout(onDone, 2400);
    }
  },

  /**
   * @brief Build constructive-math steps for a given question object.
   * @param {Object} q Question object containing text, answer, and explanation.
   * @return {Array<{title: string, text: string, voice: string, visualHtml: string}>} Ordered steps.
   */
  buildSteps(q) {
    const exprSource = `${q.explanation || ''} ${q.text || ''}`;

    // 1. Detect basic arithmetic expressions (a op b) for tailored constructive math visuals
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

    // 2. Fallback: Constructive 3-step reasoning breakdown for word/geometry/fraction problems
    return this._buildGeneralSteps(q);
  },

  /**
   * @brief Build constructive addition steps (Make-Ten or Place-Value Decomposition).
   * @param {number} a First addend.
   * @param {number} b Second addend.
   * @param {number} sum Sum of a and b.
   * @param {Object} q Original question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildAdditionSteps(a, b, sum, q) {
    // Make-Ten method (湊十法) for single-digit carry-over addition
    if (a < 10 && b < 10 && sum > 10) {
      const need = 10 - a;
      const rest = b - need;
      const dotsA = '<span class="exp-dot bg-sky-500"></span>'.repeat(a);
      const dotsNeed = '<span class="exp-dot bg-amber-400"></span>'.repeat(need);
      const dotsRest = '<span class="exp-dot bg-emerald-500"></span>'.repeat(rest);
      return [
        {
          title: '步驟 1：看題目想一想（湊十法）',
          text: `我們要算 ${a} + ${b}。先想一想，${a} 還差多少就能湊成一個「10」呢？`,
          voice: `我們要算 ${a} 加 ${b}。用建構式數學的湊十法，先想一想，${a} 還差多少就能湊成十呢？`,
          visualHtml: `
            <div class="flex items-center justify-center gap-3 flex-wrap">
              <div class="exp-box border-sky-300 bg-sky-50"><div class="text-xs font-black text-sky-700 mb-1">${a} 個</div><div class="flex flex-wrap gap-1 justify-center max-w-[110px]">${dotsA}</div></div>
              <span class="text-xl font-black text-slate-500">+</span>
              <div class="exp-box border-amber-300 bg-amber-50"><div class="text-xs font-black text-amber-700 mb-1">${b} 個</div><div class="flex flex-wrap gap-1 justify-center max-w-[110px]">${dotsNeed}${dotsRest}</div></div>
            </div>
          `
        },
        {
          title: '步驟 2：把數字拆開來湊 10',
          text: `${a} 差 ${need} 就是 10！所以把 ${b} 拆成 ${need} 和 ${rest}，先把 ${a} + ${need} 合起來變成 10。`,
          voice: `${a} 差 ${need} 就是十！所以把 ${b} 拆成 ${need} 和 ${rest}，先把 ${a} 加 ${need} 合起來變成十。`,
          visualHtml: `
            <div class="flex items-center justify-center gap-3 flex-wrap">
              <div class="exp-box border-emerald-400 bg-emerald-50 animate-pop">
                <div class="text-xs font-black text-emerald-700 mb-1">湊成 10！（${a} + ${need}）</div>
                <div class="flex flex-wrap gap-1 justify-center max-w-[120px]">${dotsA}${dotsNeed}</div>
              </div>
              <span class="text-xl font-black text-slate-500">+</span>
              <div class="exp-box border-teal-300 bg-teal-50">
                <div class="text-xs font-black text-teal-700 mb-1">剩下 ${rest}</div>
                <div class="flex flex-wrap gap-1 justify-center max-w-[80px]">${dotsRest}</div>
              </div>
            </div>
          `
        },
        {
          title: '步驟 3：10 再加上剩下的數',
          text: `10 + ${rest} = ${sum}！所以正確答案是 ${q.answer}。`,
          voice: `十再加上剩下的 ${rest}，等於 ${sum}！所以正確答案是 ${q.answer}。`,
          visualHtml: `
            <div class="flex items-center justify-center gap-2 text-lg sm:text-xl font-black text-emerald-800 animate-pop">
              <span class="px-3 py-1 rounded-xl bg-emerald-100 border-2 border-emerald-400">10</span>
              <span>+</span>
              <span class="px-3 py-1 rounded-xl bg-teal-100 border-2 border-teal-400">${rest}</span>
              <span>=</span>
              <span class="px-3.5 py-1 rounded-xl bg-amber-300 border-2 border-amber-500 text-amber-950">${sum}</span>
            </div>
          `
        }
      ];
    }

    // Place-value decomposition (位值拆解法)
    const aT = Math.floor(a / 10) * 10;
    const aO = a % 10;
    const bT = Math.floor(b / 10) * 10;
    const bO = b % 10;
    const sumT = aT + bT;
    const sumO = aO + bO;

    return [
      {
        title: '步驟 1：位值拆解（分成十位和個位）',
        text: `把 ${a} 拆成 ${aT} 和 ${aO}，把 ${b} 拆成 ${bT} 和 ${bO}，分開加更好算！`,
        voice: `用位值拆解法，把 ${a} 拆成 ${aT} 和 ${aO}，把 ${b} 拆成 ${bT} 和 ${bO}，分開加更好算。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-3 flex-wrap text-sm font-black">
            <div class="exp-box border-sky-300 bg-sky-50 text-sky-900">${a} ＝ ${aT} ＋ ${aO}</div>
            <div class="exp-box border-amber-300 bg-amber-50 text-amber-900">${b} ＝ ${bT} ＋ ${bO}</div>
          </div>
        `
      },
      {
        title: '步驟 2：十位加十位、個位加個位',
        text: `十位合起來：${aT} + ${bT} = ${sumT}；個位合起來：${aO} + ${bO} = ${sumO}。`,
        voice: `十位加十位，${aT} 加 ${bT} 等於 ${sumT}；個位加個位，${aO} 加 ${bO} 等於 ${sumO}。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-3 flex-wrap text-sm font-black animate-pop">
            <div class="exp-box border-indigo-300 bg-indigo-50 text-indigo-900">十位：${aT} ＋ ${bT} ＝ ${sumT}</div>
            <div class="exp-box border-emerald-300 bg-emerald-50 text-emerald-900">個位：${aO} ＋ ${bO} ＝ ${sumO}</div>
          </div>
        `
      },
      {
        title: '步驟 3：全部合起來得到答案',
        text: `${sumT} + ${sumO} = ${sum}！正確答案是 ${q.answer}。`,
        voice: `最後把 ${sumT} 加 ${sumO} 合起來，等於 ${sum}！所以答案是 ${q.answer}。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-2 text-lg font-black text-emerald-900 animate-pop">
            <span class="px-3 py-1 rounded-xl bg-indigo-100 border-2 border-indigo-300">${sumT}</span>
            <span>+</span>
            <span class="px-3 py-1 rounded-xl bg-emerald-100 border-2 border-emerald-300">${sumO}</span>
            <span>=</span>
            <span class="px-3.5 py-1 rounded-xl bg-amber-300 border-2 border-amber-500">${sum}</span>
          </div>
        `
      }
    ];
  },

  /**
   * @brief Build constructive subtraction steps (Break-Ten or Place-Value Decomposition).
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
      return [
        {
          title: '步驟 1：破十法（把十幾拆成 10 和個位）',
          text: `算 ${a} - ${b} 時，個位 ${ones} 不夠減 ${b}，所以先把 ${a} 拆成 10 和 ${ones}。`,
          voice: `算 ${a} 減 ${b} 時，個位 ${ones} 不夠減 ${b}，用破十法，先把 ${a} 拆成十和 ${ones}。`,
          visualHtml: `
            <div class="flex items-center justify-center gap-2 text-base font-black">
              <span class="px-3 py-1 rounded-xl bg-sky-100 border-2 border-sky-300">${a}</span>
              <span>➔</span>
              <span class="px-3 py-1 rounded-xl bg-amber-100 border-2 border-amber-400">10</span>
              <span>和</span>
              <span class="px-3 py-1 rounded-xl bg-emerald-100 border-2 border-emerald-400">${ones}</span>
            </div>
          `
        },
        {
          title: '步驟 2：先用 10 去減',
          text: `先算 10 - ${b} = ${fromTen}，這樣就不怕不夠減囉！`,
          voice: `先用十減掉 ${b}，剩下 ${fromTen}。`,
          visualHtml: `
            <div class="flex items-center justify-center gap-2 text-base font-black animate-pop">
              <span class="px-3 py-1 rounded-xl bg-amber-100 border-2 border-amber-400">10</span>
              <span>−</span>
              <span class="px-3 py-1 rounded-xl bg-rose-100 border-2 border-rose-300">${b}</span>
              <span>=</span>
              <span class="px-3 py-1 rounded-xl bg-sky-100 border-2 border-sky-400">${fromTen}</span>
            </div>
          `
        },
        {
          title: '步驟 3：把剩下的合起來',
          text: `把剛剛剩下的 ${fromTen} 和原本的 ${ones} 合起來：${fromTen} + ${ones} = ${diff}！答案是 ${q.answer}。`,
          voice: `再把剩下的 ${fromTen} 加上原本的 ${ones}，等於 ${diff}！正確答案是 ${q.answer}。`,
          visualHtml: `
            <div class="flex items-center justify-center gap-2 text-lg font-black animate-pop">
              <span class="px-3 py-1 rounded-xl bg-sky-100 border-2 border-sky-400">${fromTen}</span>
              <span>+</span>
              <span class="px-3 py-1 rounded-xl bg-emerald-100 border-2 border-emerald-400">${ones}</span>
              <span>=</span>
              <span class="px-3.5 py-1 rounded-xl bg-amber-300 border-2 border-amber-500">${diff}</span>
            </div>
          `
        }
      ];
    }

    return [
      {
        title: '步驟 1：看清楚被減數與減數',
        text: `題目要計算 ${a} − ${b}，代表從 ${a} 裡面拿走 ${b}。`,
        voice: `題目要計算 ${a} 減 ${b}，代表從 ${a} 裡面拿走 ${b}。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-2 text-base font-black">
            <span class="px-3 py-1 rounded-xl bg-sky-100 border-2 border-sky-300">全部 ${a}</span>
            <span>−</span>
            <span class="px-3 py-1 rounded-xl bg-rose-100 border-2 border-rose-300">拿走 ${b}</span>
          </div>
        `
      },
      {
        title: '步驟 2：分步減去並驗算',
        text: `${a} 減掉 ${b} 剩下 ${diff}。我們也可以用加法驗算：${diff} + ${b} = ${a}，完全正確！`,
        voice: `${a} 減掉 ${b} 剩下 ${diff}。用加法驗算，${diff} 加 ${b} 等於 ${a}，正確答案是 ${q.answer}！`,
        visualHtml: `
          <div class="flex items-center justify-center gap-2 text-lg font-black animate-pop">
            <span class="px-3 py-1 rounded-xl bg-sky-100 border-2 border-sky-300">${a}</span>
            <span>−</span>
            <span class="px-3 py-1 rounded-xl bg-rose-100 border-2 border-rose-300">${b}</span>
            <span>=</span>
            <span class="px-3.5 py-1 rounded-xl bg-amber-300 border-2 border-amber-500">${diff}</span>
          </div>
        `
      }
    ];
  },

  /**
   * @brief Build constructive multiplication steps (Repeated Addition / Array Model).
   * @param {number} a Multiplicand.
   * @param {number} b Multiplier.
   * @param {number} prod Product (a * b).
   * @param {Object} q Original question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildMultiplicationSteps(a, b, prod, q) {
    if (b <= 9 && a <= 12) {
      const repeated = Array(b).fill(a).join(' + ');
      const groupBoxes = Array.from({ length: b }, (_, i) =>
        `<div class="px-2.5 py-1 rounded-xl bg-sky-100 border-2 border-sky-300 text-xs font-black text-sky-900">第${i + 1}組：${a}</div>`
      ).join('');
      return [
        {
          title: '步驟 1：理解乘法的意思（同數連加）',
          text: `${a} × ${b} 的意思是「每組有 ${a} 個，總共有 ${b} 組」。`,
          voice: `${a} 乘以 ${b} 的意思是，每組有 ${a} 個，總共有 ${b} 組。`,
          visualHtml: `<div class="flex flex-wrap justify-center gap-1.5 animate-pop">${groupBoxes}</div>`
        },
        {
          title: '步驟 2：把每一組加起來',
          text: `把 ${b} 組的 ${a} 連加：${repeated} = ${prod}！所以正確答案是 ${q.answer}。`,
          voice: `把 ${b} 組的 ${a} 全部合起來，等於 ${prod}！所以正確答案是 ${q.answer}。`,
          visualHtml: `
            <div class="text-center space-y-1 animate-pop">
              <div class="text-xs sm:text-sm font-black text-slate-600">${repeated}</div>
              <div class="inline-block px-4 py-1 rounded-xl bg-amber-300 border-2 border-amber-500 text-lg font-black text-amber-950">= ${prod}</div>
            </div>
          `
        }
      ];
    }

    const aT = Math.floor(a / 10) * 10;
    const aO = a % 10;
    return [
      {
        title: '步驟 1：拆解乘數更好算（分配律）',
        text: `把 ${a} 拆成 ${aT} 和 ${aO}，分別乘以 ${b}！`,
        voice: `把 ${a} 拆成 ${aT} 和 ${aO}，再分別乘以 ${b}。`,
        visualHtml: `
          <div class="flex items-center justify-center gap-2 flex-wrap text-sm font-black">
            <span class="exp-box border-sky-300 bg-sky-50">${aT} × ${b} ＝ ${aT * b}</span>
            <span>+</span>
            <span class="exp-box border-emerald-300 bg-emerald-50">${aO} × ${b} ＝ ${aO * b}</span>
          </div>
        `
      },
      {
        title: '步驟 2：把兩部分合起來',
        text: `${aT * b} + ${aO * b} = ${prod}！所以正確答案是 ${q.answer}。`,
        voice: `最後把 ${aT * b} 加 ${aO * b} 合起來，等於 ${prod}！答案是 ${q.answer}。`,
        visualHtml: `
          <div class="text-center animate-pop">
            <span class="px-4 py-1.5 rounded-xl bg-amber-300 border-2 border-amber-500 text-lg font-black text-amber-950">${a} × ${b} = ${prod}</span>
          </div>
        `
      }
    ];
  },

  /**
   * @brief Build constructive division steps (Equal Grouping / Fair Sharing).
   * @param {number} a Dividend.
   * @param {number} b Divisor.
   * @param {number} quo Quotient.
   * @param {number} rem Remainder.
   * @param {Object} q Original question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildDivisionSteps(a, b, quo, rem, q) {
    const showBoxes = Math.min(b, 8);
    const boxes = Array.from({ length: showBoxes }, (_, i) =>
      `<div class="px-2.5 py-1 rounded-xl bg-emerald-100 border-2 border-emerald-300 text-xs font-black text-emerald-900">第${i + 1}份：${quo}</div>`
    ).join('');
    return [
      {
        title: '步驟 1：理解除法的意思（公平平分）',
        text: `${a} ÷ ${b} 就是把 ${a} 個東西公平地平分成 ${b} 份！`,
        voice: `${a} 除以 ${b}，就是把 ${a} 個東西公平地平分成 ${b} 份。`,
        visualHtml: `<div class="flex flex-wrap justify-center gap-1.5 animate-pop">${boxes}${b > 8 ? '<span class="text-xs font-black text-slate-500 self-center">...</span>' : ''}</div>`
      },
      {
        title: '步驟 2：用乘法反推驗證答案',
        text: `因為 ${b} × ${quo} = ${b * quo}${rem > 0 ? `，還剩下餘數 ${rem}` : '，剛好分完沒有剩下'}！所以正確答案是 ${q.answer}。`,
        voice: `用乘法檢查，${b} 乘以 ${quo} 等於 ${b * quo}${rem > 0 ? `，剩下餘數 ${rem}` : '，剛好分完'}！所以正確答案是 ${q.answer}。`,
        visualHtml: `
          <div class="text-center animate-pop">
            <span class="px-4 py-1.5 rounded-xl bg-amber-300 border-2 border-amber-500 text-base sm:text-lg font-black text-amber-950">
              ${a} ÷ ${b} = ${quo}${rem > 0 ? ` ⋯ ${rem}` : ''}
            </span>
          </div>
        `
      }
    ];
  },

  /**
   * @brief Build general 3-step constructive reasoning explanation for any math topic.
   * @param {Object} q Question object.
   * @return {Array<Object>} Constructive explanation steps.
   */
  _buildGeneralSteps(q) {
    const expText = q.explanation || '依題目條件一步一步計算即可得出答案。';
    return [
      {
        title: '步驟 1：仔細讀題，找出關鍵線索',
        text: '先看清楚題目給了哪些數字、單位或圖形條件，再想想題目最後問的是什麼。',
        voice: '第一步，先仔細讀題，找出題目裡的關鍵數字和條件。',
        visualHtml: `
          <div class="flex items-center justify-center gap-2 text-xs sm:text-sm font-black text-sky-900">
            <span class="px-3 py-1.5 rounded-xl bg-sky-100 border-2 border-sky-300">🔍 找關鍵條件</span>
            <span>➔</span>
            <span class="px-3 py-1.5 rounded-xl bg-slate-100 border-2 border-slate-200 text-slate-400">🧠 拆解計算</span>
            <span>➔</span>
            <span class="px-3 py-1.5 rounded-xl bg-slate-100 border-2 border-slate-200 text-slate-400">✅ 確認答案</span>
          </div>
        `
      },
      {
        title: '步驟 2：建構思考與算式推導',
        text: expText,
        voice: `第二步，解題思路：${expText}`,
        visualHtml: `
          <div class="bg-white rounded-xl p-2.5 border-2 border-indigo-200 text-xs sm:text-sm font-black text-indigo-900 text-center animate-pop">
            💡 ${expText}
          </div>
        `
      },
      {
        title: '步驟 3：核對單位與最終答案',
        text: `檢查計算結果與單位都符合題目要求，正確答案就是「${q.answer}」！`,
        voice: `最後核對答案，正確答案是 ${q.answer}！`,
        visualHtml: `
          <div class="text-center animate-pop">
            <span class="inline-block px-4 py-1.5 rounded-xl bg-amber-300 border-2 border-amber-500 text-base sm:text-lg font-black text-amber-950">
              ✅ 正確答案：${q.answer}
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

    // Schedule initial render right after DOM insertion
    setTimeout(() => {
      this._renderCurrentStep();
    }, 0);

    return `<div id="${containerId}" class="mt-2.5 rounded-2xl bg-white/95 border-2 border-sky-300 p-3 sm:p-4 shadow-sm space-y-2.5 text-slate-800"></div>`;
  },

  /**
   * @brief Start or replay the animated and voice-narrated explanation from step 1.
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
    this._speak(step.voice || step.text, () => {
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
   * @brief Render the current step UI, controls, and visual diagram into the container.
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
        <div class="flex items-center gap-1.5">
          <span class="px-2 py-0.5 rounded-lg bg-sky-500 text-white text-[11px] font-black">🧩 建構式數學動畫解說</span>
          <span class="text-xs font-black text-sky-800">步驟 ${idx + 1} / ${total}</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="MathExplainer.toggleVoice()"
                  class="btn-game px-2.5 py-1 rounded-xl border text-xs font-black ${this._state.voiceEnabled ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-slate-100 border-slate-300 text-slate-500'}"
                  title="切換語音解說開關">
            ${this._state.voiceEnabled ? '🔊 語音開' : '🔇 語音關'}
          </button>
          <button onclick="MathExplainer.replay()"
                  class="btn-game px-3 py-1 rounded-xl bg-amber-400 hover:bg-amber-500 border border-amber-600 text-amber-950 text-xs font-black shadow-sm"
                  title="從頭播放動畫與語音解說">
            ${this._state.isPlaying ? '🔄 重播' : '▶️ 播放／重播'}
          </button>
        </div>
      </div>

      <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-500 transition-all duration-300" style="width: ${pct}%"></div>
      </div>

      <div class="rounded-xl bg-sky-50/70 border border-sky-200 p-3 space-y-2.5">
        <div class="text-xs sm:text-sm font-black text-sky-900">${step.title}</div>
        <div class="py-1">${step.visualHtml}</div>
        <p class="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">${step.text}</p>
      </div>

      <div class="flex items-center justify-between gap-2">
        <button onclick="MathExplainer.stepBy(-1)" ${idx === 0 ? 'disabled' : ''}
                class="btn-game px-3 py-1 rounded-xl border text-xs font-black ${idx === 0 ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'}">
          ⏮ 上一步
        </button>
        <div class="flex items-center gap-1">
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

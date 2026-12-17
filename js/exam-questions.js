/** Original exam-style templates aligned with the existing lesson topic IDs. */
const ExamQuestions = {
  /** Generate a topic-specific question with explicit classroom teaching steps. */
  generate(topic, r, pick) {
    const round = n => Number(n.toFixed(3));
    const fraction = (n, d) => MathUtil.makeFracStr(n, d);
    const make = (text, answer, distractors, model, working, check, tag = 'word') => ({
      text, answer: String(answer), options: [answer, ...distractors].map(String), tag,
      explanation: [...working.map(step => step[1]), check].map(text => text.replace(/[。]+$/, '')).join('。') + '。',
      lessonSteps: [
        { title: '先把題目變成圖或關係', teacherSay: model, board: text },
        ...working.map(([title, teacherSay, board]) => ({ title, teacherSay, board: board || teacherSay })),
        { title: '把結果放回題目檢查', teacherSay: check, board: check },
        { title: '完整回答原來的問題', teacherSay: `所以這題的答案是 ${answer}。請你指著剛才的圖或算式，再說一次為什麼這樣算。`, board: `答案：${answer}` }
      ]
    });
    switch (topic) {
      case 'g1_count10': {
        const n = r(3, 8), extra = r(1, 10 - n);
        return make(`桌上有 ${'●'.repeat(n)} 和 ${'▲'.repeat(extra)}。只數圓形，共有幾個？`, `${n} 個`, [`${n + extra} 個`, `${n - 1} 個`, `${n + 1} 個`],
          '先讀「只數圓形」。指著每個圓形數一次，三角形不在這次要數的範圍內。',
          [['分開分類', `圓形有 ${n} 個，三角形有 ${extra} 個。`, `圓形：${'●'.repeat(n)}\n三角形：${'▲'.repeat(extra)}`], ['對應問題', `題目沒有問全部圖形，所以保留圓形的 ${n} 個，不把三角形加進來。`]],
          `重新點數圓形，最後一個數到 ${n}，沒有重複也沒有漏掉。`, 'trick');
      }
      case 'g1_order10': {
        const total = r(6, 10), position = r(2, total - 2);
        return make(`有 ${total} 人排成一排，小晴從前面數是第 ${position} 人。她的後面有幾人？`, `${total - position} 人`, [`${total - position + 1} 人`, `${position - 1} 人`, `${total - 1} 人`],
          `畫 ${total} 個圈，從前面數到第 ${position} 個圈，標出小晴。題目問後面的人，不包含她。`,
          [['圈出已經數過的人', `前面數到小晴共有 ${position} 人，這裡已經包含小晴自己。`], ['算後面的人', `全部減掉數到小晴的這一段：${total} − ${position} = ${total - position} 人。`]],
          `前面 ${position - 1} 人，加小晴 1 人，再加後面 ${total - position} 人，剛好是 ${total} 人。`, 'trick');
      }
      case 'g1_split5':
      case 'g1_split10': {
        const total = r(topic === 'g1_split5' ? 3 : 6, topic === 'g1_split5' ? 5 : 10), known = r(1, total - 1);
        return make(`盒子和桌上合起來有 ${total} 顆積木，桌上看得到 ${known} 顆。盒子裡有幾顆？`, `${total - known} 顆`, [`${total} 顆`, `${known} 顆`, `${total + known} 顆`],
          `先擺 ${total} 個圈，把桌上的 ${known} 個圈起來。沒有被圈到的就是盒子裡的積木。`,
          [['表示全部與部分', `桌上的 ${known} 顆和盒子裡的積木合起來是 ${total} 顆。`, `${known} ＋ □ = ${total}`], ['找另一部分', `從全部拿開桌上這一堆：${total} − ${known} = ${total - known}。`]],
          `把 ${known} 和 ${total - known} 合起來，會回到原本的 ${total} 顆。`);
      }
      case 'g1_add10':
      case 'g1_add10_word':
      case 'g1_add20': {
        const limit = topic === 'g1_add20' ? 18 : 10, total = r(limit - 3, limit), missing = r(1, 4), initial = total - missing;
        return make(`小甄原有 ${initial} 張貼紙，再拿到幾張就會有 ${total} 張？`, `${missing} 張`, [`${total} 張`, `${initial} 張`, `${total + initial} 張`],
          `在數線上從 ${initial} 出發，走到 ${total}。我們要找中間增加了幾格，不是再把兩個數合起來。`,
          [['先列加法關係', `原有的 ${initial} 張加上新拿到的，才是 ${total} 張。`, `${initial} + □ = ${total}`], ['往上數缺多少', `從 ${initial} 往上數到 ${total}，共增加 ${missing}，所以還要 ${missing} 張。`]],
          `${initial} + ${missing} = ${total}，新拿到的張數放回題目後符合條件。`, 'trick');
      }
      case 'g1_sub10':
      case 'g1_sub10_word':
      case 'g1_sub20': {
        const total = r(topic === 'g1_sub20' ? 11 : 6, topic === 'g1_sub20' ? 18 : 10), left = r(2, 5), given = total - left;
        return make(`盒子原有 ${total} 顆糖，送給同學一些後還有 ${left} 顆。送出了幾顆？`, `${given} 顆`, [`${left} 顆`, `${total + left} 顆`, `${total} 顆`],
          `畫出原有的 ${total} 顆，分成「送出的」和「剩下的」兩堆。題目要找送出的那一堆。`,
          [['認清剩下的量', `剩下 ${left} 顆，不是送出 ${left} 顆。`, `送出 □ ＋ 剩下 ${left} = 原有 ${total}`], ['找送出的量', `${total} − ${left} = ${given}，所以送出 ${given} 顆。`]],
          `送出的 ${given} 顆加剩下的 ${left} 顆，共 ${total} 顆。`, 'trick');
      }
      case 'g1_num20':
      case 'g1_num30':
      case 'g1_num50':
      case 'g1_num100': {
        const max = {g1_num20:20,g1_num30:30,g1_num50:50,g1_num100:100,g2_num200:200,g2_num1000:1000,g3_num10000:10000}[topic];
        const tens = r(1, Math.min(9, Math.floor((max - 1) / 10))), ones = r(1, 8), n = tens * 10 + ones;
        return make(`把 ${tens} 捆鉛筆（每捆 10 枝）和 ${ones} 枝散裝鉛筆放在一起，共有幾枝？`, `${n} 枝`, [`${tens + ones} 枝`, `${tens + ones * 10} 枝`, `${n + 10} 枝`],
          '先分清楚捆數和枝數。一捆代表十枝，不能把捆數直接當成枝數相加。',
          [['把整捆換成枝', `${tens} 個十是 ${tens * 10} 枝。`], ['合併相同單位', `${tens * 10} + ${ones} = ${n} 枝。`]],
          `${n} 枝拆開，正好是 ${tens} 個十和 ${ones} 個一。`, 'trick');
      }
      case 'g1_money1':
      case 'g1_money2': {
        const tens = r(2, 6), fives = r(1, 2), ones = r(1, 4), total = tens * 10 + fives * 5 + ones;
        return make(`小岑有 ${tens} 個 10 元、${fives} 個 5 元和 ${ones} 個 1 元硬幣，一共有幾元？`, `${total} 元`, [`${tens + fives + ones} 元`, `${tens * 10 + fives + ones} 元`, `${total + 5} 元`],
          '把硬幣依面額分組。題目問金額，不能只數硬幣個數。',
          [['先算各組面額', `${tens} 個 10 元是 ${tens * 10} 元，${fives} 個 5 元是 ${fives * 5} 元。`], ['再放入零錢', `${tens * 10} + ${fives * 5} + ${ones} = ${total} 元。`]],
          `每一種面額只算一次，全部金額是 ${total} 元。`, 'trick');
      }
      case 'g1_calendar':
      case 'g2_ymd': {
        const day = r(1, 7), later = r(2, 6), names = ['一','二','三','四','五','六','日'], ans = names[(day - 1 + later) % 7];
        return make(`今天是星期${names[day - 1]}，再過 ${later} 天是星期幾？`, `星期${ans}`, [`星期${names[(day + later - 2) % 7]}`, `星期${names[(day + later) % 7]}`, `星期${names[day - 1]}`],
          '把今天的位置標在一星期的七格上。「再過一天」從明天開始數，今天不是第一天。',
          [['從明天開始數', `往後移 ${later} 格，經過星期日後再接星期一。`, Array.from({length:later},(_,i)=>`第 ${i + 1} 天：星期${names[(day + i) % 7]}`).join('\n')], ['讀出終點', `最後停在星期${ans}。`]],
          `從今天到終點剛好移動 ${later} 格，沒有把今天多算一天。`, 'trick');
      }
      case 'g1_add2d_no':
      case 'g1_add2d_yes':
      case 'g2_add2d':
      case 'g2_add3d':
      case 'g3_add4d':
      case 'g4_big_addsub': {
        const max = topic === 'g4_big_addsub' ? 400000 : topic === 'g3_add4d' ? 4000 : topic === 'g2_add3d' ? 400 : 40;
        const a = topic === 'g1_add2d_no' ? r(2, 4) * 10 + r(1, 3) : r(15, max);
        const diff = topic === 'g1_add2d_no' ? r(1, 3) * 10 + r(1, 5) : r(7, Math.floor(max / 2)), ans = a + diff;
        return make(`美術社有 ${a} 張色紙，比書法社少 ${diff} 張。書法社有幾張色紙？`, `${ans} 張`, [`${Math.abs(a - diff)} 張`, `${diff} 張`, `${ans + 10} 張`],
          `畫兩條線段，美術社那條較短。美術社比書法社少，表示書法社比美術社多。`,
          [['判斷誰比較多', `要找的書法社比已知的 ${a} 張多 ${diff} 張，應該加回差的部分。`], ['補上差距', `${a} + ${diff} = ${ans} 張。`]],
          `書法社 ${ans} 張減去 ${diff} 張，就是美術社的 ${a} 張；不能只看到「少」就做減法。`, 'trick');
      }
      case 'g1_sub2d_no':
      case 'g1_sub2d_yes':
      case 'g2_sub2d':
      case 'g2_sub3d':
      case 'g2_addsub_rel':
      case 'g3_sub4d': {
        const borrowing = topic !== 'g1_sub2d_no';
        const a = topic === 'g3_sub4d' ? r(4000, 9000) : topic === 'g2_sub3d' ? r(400, 900) : r(5, 8) * 10 + (borrowing ? r(0, 3) : r(6, 9));
        const b = topic === 'g3_sub4d' ? r(1200, 3000) : topic === 'g2_sub3d' ? r(120, 300) : r(1, 3) * 10 + (borrowing ? r(5, 9) : r(1, 5));
        return make(`班上原有一些圖書，借出 ${b} 本後剩 ${a - b} 本，原來有幾本？`, `${a} 本`, [`${a - b - b} 本`, `${a - b} 本`, `${a + b} 本`],
          '畫一條表示原來全部的線段，分成借出的部分與剩下的部分。這題知道兩部分，要找原來的全部。',
          [['寫出減法關係', `原有的本數減去 ${b} 本，剩 ${a - b} 本。`, `□ − ${b} = ${a - b}`], ['用加法還原', `${a - b} + ${b} = ${a} 本。`]],
          `${a} − ${b} = ${a - b}，符合借書後的剩餘本數。`, 'trick');
      }
      case 'g2_twostep_addsub':
      case 'g2_twostep_mix':
      case 'g1_addsub20_mix': {
        const small = topic === 'g1_addsub20_mix', start = r(small ? 10 : 35, small ? 14 : 60), off = r(2, 5), on = r(2, 4), ans = start - off + on;
        return make(`活動室原有 ${start} 人，先離開 ${off} 人，再進來 ${on} 人。現在有幾人？`, `${ans} 人`, [`${start + off + on} 人`, `${start - off - on} 人`, `${start + on} 人`],
          '用一排圈表示原來的人。按發生順序，先把離開的人劃掉，再加入新進來的人。',
          [['先處理離開的人', `${start} − ${off} = ${start - off} 人。`], ['再加入進來的人', `${start - off} + ${on} = ${ans} 人。`]],
          `先減再加，兩次人數變化都有處理；不能把離開的人也加進去。`);
      }
      case 'g2_mul_25':
      case 'g2_mul_48':
      case 'g2_mul_36':
      case 'g2_mul_79':
      case 'g2_mul_all':
      case 'g2_mul_1010':
      case 'g2_mul_add':
      case 'g2_mul_sub': {
        const factors = {g2_mul_25:[2,5],g2_mul_48:[4,8],g2_mul_36:[3,6],g2_mul_79:[7,9],g2_mul_all:[2,3,4,5,6,7,8,9],g2_mul_1010:[10],g2_mul_add:[2,3,4,5,6,7,8,9],g2_mul_sub:[2,3,4,5,6,7,8,9]};
        const each = pick(factors[topic]), packs = r(3, 8), loose = r(1, each - 1), subtract = topic === 'g2_mul_sub', ans = each * packs + (subtract ? -loose : loose);
        return make(`每包有 ${each} 張卡片，小均買 ${packs} 包，${subtract ? `送出 ${loose} 張` : `又拿到 ${loose} 張散裝卡片`}，現在共有幾張？`, `${ans} 張`, [`${each * packs} 張`, `${each * (packs + loose)} 張`, `${each + packs + loose} 張`],
          `畫 ${packs} 個盒子，每盒 ${each} 張。${subtract ? `再拿走 ${loose} 張卡片` : `散裝的 ${loose} 張放在盒子外，不是再加 ${loose} 包`}。`,
          [['先算整包', `${each} × ${packs} = ${each * packs} 張。`], [subtract ? '再扣掉送出的卡片' : '再加散裝', `${each * packs} ${subtract ? '−' : '+'} ${loose} = ${ans} 張。`]],
          subtract ? `把剩下的 ${ans} 張加送出的 ${loose} 張，會回到整包總數 ${each * packs} 張。` : `散裝張數只加一次，不能再乘每包的 ${each} 張。`);
      }
      case 'g2_cm':
      case 'g2_m_cm':
      case 'g2_m_cm_calc':
      case 'g3_mm': {
        const start = r(2, 6), length = r(4, 12), unit = topic === 'g3_mm' ? '毫米' : '公分';
        return make(`紙條一端對齊尺上的 ${start} ${unit}，另一端對齊 ${start + length} ${unit}。紙條長多少？`, `${length} ${unit}`, [`${start + length} ${unit}`, `${length + 1} ${unit}`, `${start * 2 + length} ${unit}`],
          '畫出起點與終點。尺上的刻度是位置，兩個位置之間的差才是長度。',
          [['指出測量起點', `起點不是 0，而是 ${start} ${unit}。`], ['求兩端距離', `${start + length} − ${start} = ${length} ${unit}。`]],
          `從刻度 ${start} 向前走 ${length}，剛好到 ${start + length}，所以不直接讀終點刻度。`, 'trick');
      }
      case 'g2_time_hm':
      case 'g3_time_calc':
      case 'g3_time_hms': {
        const hour = r(8, 10), minute = pick([35,40,45,50]), elapsed = pick([20,25,30,35]), endMinute = minute + elapsed - 60;
        return make(`美術課上午 ${hour} 時 ${minute} 分開始，上課 ${elapsed} 分鐘後下課。下課是上午幾時幾分？`, `${hour + 1} 時 ${endMinute} 分`, [`${hour} 時 ${minute + elapsed} 分`, `${hour + 1} 時 ${elapsed} 分`, `${hour} 時 ${endMinute} 分`],
          '畫一條時間線，先走到整點，再走剩下的分鐘。時間滿 60 分才換成 1 小時。',
          [['先走到下一個整點', `從 ${minute} 分到 60 分要 ${60 - minute} 分鐘。`], ['接著走剩下的時間', `${elapsed} − ${60 - minute} = ${endMinute} 分鐘，所以是 ${hour + 1} 時 ${endMinute} 分。`]],
          `兩段經過時間 ${60 - minute} + ${endMinute} = ${elapsed} 分鐘，沒有把 60 分當作 100 分。`, 'trick');
      }
      case 'g2_frac_unit':
      case 'g2_frac_cmp': {
        const a = r(3, 5), b = r(a + 1, 9);
        return make(`兩張一樣大的圓形紙，甲平分成 ${a} 份，乙平分成 ${b} 份，各取一份。誰取的比較大？`, '甲', ['乙','一樣大','無法比較'],
          '先確認兩張紙一樣大。用同一個整體分切，切成越多份，每一份就越小。',
          [['寫出一份的大小', `甲取 1/${a}，乙取 1/${b}。`], ['比較每份大小', `${a} 比 ${b} 小，所以甲分得較少份，每一份反而較大。`]],
          `比較的是每一份的大小，不是分母數字的大小，所以 1/${a} 比 1/${b} 大。`, 'trick');
      }
      case 'g2_div_intro':
      case 'g3_div_exact':
      case 'g3_div_rem':
      case 'g3_div_2by1':
      case 'g3_div_3by1':
      case 'g3_muldiv_rel':
      case 'g3_unknown_md':
      case 'g4_div_4by1':
      case 'g4_div_big':
      case 'g4_div_by2': {
        const divisor = topic === 'g4_div_big' ? r(110, 240) : topic === 'g4_div_by2' ? r(12, 24) : r(3, 8), quotient = topic === 'g4_div_4by1' ? r(350, 900) : topic === 'g3_div_3by1' ? r(40, 90) : r(4, 9), remainder = topic === 'g3_div_rem' ? r(1, divisor - 1) : 0, total = divisor * quotient + remainder;
        const answer = quotient + Number(remainder > 0);
        return make(`有 ${total} 盒彩筆，每個提袋最多裝 ${divisor} 盒，要全部帶走，至少需要幾個提袋？`, `${answer} 個`, [`${quotient - 1} 個`, `${answer + 1} 個`, `${total} 個`],
          `把 ${total} 盒按每組最多 ${divisor} 盒圈起來。題目問提袋數，剩下的盒子也必須帶走。`,
          [['先裝滿完整的袋子', `${divisor} × ${quotient} = ${divisor * quotient}，先裝滿 ${quotient} 袋。`], ['處理剩下的盒子', remainder ? `還有 ${remainder} 盒，要另用 1 袋，所以 ${quotient} + 1 = ${answer} 袋。` : '剛好裝完，沒有剩下，不需要再多拿一袋。']],
          `${answer} 袋可裝 ${answer * divisor} 盒，少一袋只能裝 ${(answer - 1) * divisor} 盒，不夠裝全部。`, 'trick');
      }
      case 'g3_mul_2x1':
      case 'g3_mul_3x1':
      case 'g4_mul_big':
      case 'g4_mul_x2': {
        const each = topic === 'g3_mul_3x1' ? r(110, 240) : r(14, 45), packs = topic === 'g4_mul_big' ? r(110, 230) : topic === 'g4_mul_x2' ? r(12, 24) : r(3, 8), ans = each * packs;
        return make(`每盒彩筆售 ${each} 元，學校買 ${packs} 盒，應付多少元？`, `${ans} 元`, [`${each + packs} 元`, `${ans - 10} 元`, `${ans + each} 元`],
          `每盒價錢一樣，把 ${packs} 盒畫成相同的小段，每段標 ${each} 元。`,
          [['先把每盒價錢拆開', `${each} 可以拆成 ${Math.floor(each / 10) * 10} 和 ${each % 10}。`], ['分別算再合起來', `${Math.floor(each / 10) * 10} × ${packs} + ${each % 10} × ${packs} = ${ans} 元。`]],
          `盒數多 1 盒才會多 ${each} 元，所以不能用每盒價錢直接加盒數。`);
      }
      case 'g3_l_ml':
      case 'g3_cap_calc':
      case 'g3_kg_g':
      case 'g3_weight_calc':
      case 'g4_km_m': {
        const units = topic.includes('kg') || topic.includes('weight') ? ['公斤','公克'] : topic === 'g4_km_m' ? ['公里','公尺'] : ['公升','毫升'];
        const big = r(2, 5), small = r(2, 8) * 10, used = r(1, 4) * 100, ans = big * 1000 + small - used;
        return make(`原有 ${big} ${units[0]} ${small} ${units[1]}，用掉 ${used} ${units[1]}，還剩多少${units[1]}？`, `${ans} ${units[1]}`, [`${big * 100 + small - used} ${units[1]}`, `${big * 1000 + small + used} ${units[1]}`, `${big * 1000 - used} ${units[1]}`],
          `題目最後要用${units[1]}回答。先把原來的兩種單位統一，再扣掉用掉的量。`,
          [['先換成同一單位', `1 ${units[0]} = 1000 ${units[1]}，原有 ${big * 1000} + ${small} = ${big * 1000 + small} ${units[1]}。`], ['扣除用掉的量', `${big * 1000 + small} − ${used} = ${ans} ${units[1]}。`]],
          `剩下 ${ans} 加用掉的 ${used}，回到原來 ${big * 1000 + small} ${units[1]}。`);
      }
      case 'g3_frac_add':
      case 'g3_frac_sub': {
        const d = r(5, 10), a = r(2, d - 2), b = r(1, d - a), subtract = topic === 'g3_frac_sub', n = subtract ? a - 1 : a + b;
        const second = subtract ? 1 : b;
        return make(`同一條緞帶，上午用了 ${a}/${d} 條，${subtract ? `其中有 ${second}/${d} 條退回沒用` : `下午又用了 ${second}/${d} 條`}。實際共用了幾條？`, `${n}/${d}`, [`${a + second}/${d * 2}`, `${n}/${d + 1}`, `${n + 1}/${d}`],
          `把一條緞帶畫成 ${d} 等份。每一小段一樣長，只改變用了幾份，不改變每份的大小。`,
          [['找相同的小份', `上午的 ${a}/${d} 是 ${a} 個 1/${d}，${subtract ? '退回' : '下午'}是 ${second} 個 1/${d}。`], ['只運算份數', `${a} ${subtract ? '−' : '+'} ${second} = ${n}，所以用了 ${n}/${d} 條。`]],
          `每份一直是 1/${d} 條，分母不能跟著相加或相減。`, 'trick');
      }
      case 'g3_angles':
      case 'g4_angle_calc': {
        const degree = pick([35,65,90,115,145]), kind = degree < 90 ? '銳角' : degree === 90 ? '直角' : '鈍角';
        return make(`把一個 ${degree} 度的角畫在紙上，再把其中一條邊延長，角的大小會怎樣？`, '不變', ['變大','變小','變成平角'],
          '角的大小看兩條邊張開的程度。想像門打開後，把門邊畫長，門沒有再打開或關上。',
          [['先認識原角', `${degree} 度是${kind}，角的頂點和兩邊方向已經確定。`], ['觀察延長動作', '延長只讓邊變長，沒有轉動邊，所以開口的大小不變。']],
          `量角器對準相同頂點與方向，讀數仍然是 ${degree} 度。`, 'trick');
      }
      case 'g3_area_sqcm':
      case 'g4_area_rect':
      case 'g4_perim_rect': {
        const l = r(7, 12), w = r(3, 6), perimeter = topic === 'g4_perim_rect', ans = perimeter ? 2 * (l + w) : l * w, unit = perimeter ? '公分' : '平方公分';
        return make(`長 ${l} 公分、寬 ${w} 公分的長方形卡片，${perimeter ? '沿四邊貼一圈膠帶（不重疊），要多長的膠帶' : '用 1 平方公分的方格不重疊地鋪滿，要幾個方格'}？`, `${ans} ${perimeter ? unit : '個'}`, [`${perimeter ? l * w : 2 * (l + w)} ${perimeter ? unit : '個'}`, `${l + w} ${perimeter ? unit : '個'}`, `${ans + w} ${perimeter ? unit : '個'}`],
          perimeter ? '指著卡片的四條邊走一圈。膠帶只沿邊，不是鋪滿中間。' : `畫成每排 ${l} 格、共 ${w} 排的方格陣，數的是裡面的小方格。`,
          perimeter ? [['分別數四邊', `有兩條長 ${l} 公分的邊和兩條長 ${w} 公分的邊。`], ['合成一圈', `(${l} + ${w}) × 2 = ${ans} 公分。`]] : [['先數每排', `每排有 ${l} 個方格。`], ['再數所有排', `${l} × ${w} = ${ans} 個方格。`]],
          perimeter ? `長與寬都各算兩次，單位是公分，不是平方公分。` : `${ans} 個方格各是 1 平方公分，合起來面積 ${ans} 平方公分。`, 'trick');
      }
      case 'g4_order_ops':
      case 'g4_order_paren':
      case 'g6_dec_mix': {
        const each = topic === 'g6_dec_mix' ? r(12, 28) / 10 : r(12, 28), count = r(3, 6), paid = topic === 'g6_dec_mix' ? 20 : 200, ans = round(paid - each * count);
        return make(`每本筆記本 ${each} 元，買 ${count} 本，付 ${paid} 元，應找回多少元？`, `${ans} 元`, [`${round((paid - each) * count)} 元`, `${round(each * count)} 元`, `${round(paid - each - count)} 元`],
          `把付出的錢畫成整條線段，其中一部分是 ${count} 本筆記本的總價，剩下的才是找零。`,
          [['先求總價', `${each} × ${count} = ${round(each * count)} 元。`], ['從付款扣總價', `${paid} − ${round(each * count)} = ${ans} 元。`, `${paid} − ${each} × ${count} = ${ans}`]],
          `總價 ${round(each * count)} 元加找零 ${ans} 元，正好等於付款 ${paid} 元。`);
      }
      case 'g4_round_45': {
        const target = r(3, 8) * 100, min = target - 50, max = target + 49;
        return make(`一個整數四捨五入到百位後是 ${target}，原來的整數最小可能是多少？`, min, [target - 49, target, max],
          `畫出 ${target - 100}、${target}、${target + 100} 的數線。往百位取概數，要看十位是否到 5。`,
          [['找會進位的下界', `${min} 的十位是 5，會進到 ${target}。`], ['試小一個數', `${min - 1} 的十位是 4，捨去後是 ${target - 100}，已經不符合。`]],
          `最小是 ${min}；上界 ${max} 也符合，但題目問最小。`, 'trick');
      }
      case 'g3_dec1_addsub':
      case 'g4_dec2_addsub':
      case 'g5_dec_addsub': {
        const a = topic === 'g3_dec1_addsub' ? r(12, 48) : r(125, 480), b = topic === 'g3_dec1_addsub' ? r(2, 9) : r(15, 95), scale = topic === 'g5_dec_addsub' ? 1000 : topic === 'g3_dec1_addsub' ? 10 : 100, total = round((a + b) / scale);
        return make(`瓶內有 ${a / scale} 公升果汁，又倒入 ${b / scale} 公升，合起來有多少公升？`, `${total} 公升`, [`${round((a + b * 10) / scale)} 公升`, `${round((a - b) / scale)} 公升`, `${round(total + 0.1)} 公升`],
          `用位值表排出兩個小數，小數點要對齊，讓每一位都代表同樣大小的量。`,
          [['換成相同小單位', `以 1/${scale} 公升為一份，原有 ${a} 份，又加入 ${b} 份。`], ['合併份數再換回', `${a} + ${b} = ${a + b} 份，所以是 ${total} 公升。`]],
          `結果比原有的 ${a / scale} 公升多 ${b / scale} 公升，沒有把不同位值直接對齊。`);
      }
      case 'g5_gcd':
      case 'g6_gcd6': {
        const g = r(3, 9), a = g * 3, b = g * 4;
        return make(`有 ${a} 顆紅珠和 ${b} 顆藍珠，要分成最多包，每包紅珠一樣多、藍珠也一樣多，全部分完。最多可分幾包？`, `${g} 包`, [`${a + b} 包`, `${g * 12} 包`, `${Math.min(a, b)} 包`],
          '畫出每包的紅珠與藍珠。包數必須同時整除兩種珠子的總數，題目又要最多包。',
          [['找能整除的共同包數', `${a} = ${g} × 3，${b} = ${g} × 4；3 和 4 沒有共同的大於 1 的因數。`], ['決定最多包數', `兩個數的最大公因數是 ${g}，所以可分成 ${g} 包。`]],
          `每包有 3 顆紅珠、4 顆藍珠，共 ${g} 包，兩種珠子都沒有剩下。`);
      }
      case 'g5_lcm':
      case 'g6_lcm6': {
        const [a,b] = pick([[4,6],[6,8],[6,9],[8,12]]), period = MathUtil.lcm(a,b);
        return make(`甲車每 ${a} 分鐘一班，乙車每 ${b} 分鐘一班，上午 8 時同時發車。下一次同時發車是幾時幾分？`, `8 時 ${period} 分`, [`8 時 ${Math.max(a,b)} 分`,`8 時 ${a + b} 分`,`8 時 ${MathUtil.gcd(a,b)} 分`],
          '畫兩條時間線，從上午 8 時起，分別按兩種間隔標出發車點，找第一個再次重合的位置。',
          [['列出共同發車間隔', `${a} 和 ${b} 的最小公倍數是 ${period}，所以 ${period} 分鐘後再次同時發車。`], ['把經過時間加回時刻', `8 時加 ${period} 分鐘，是 8 時 ${period} 分。`]],
          `${period} ÷ ${a} = ${period / a}，${period} ÷ ${b} = ${period / b}，兩種班次都剛好到發車時間。`);
      }
      case 'g5_frac_add_diff':
      case 'g5_frac_sub_diff': {
        const d1 = pick([2,3,4]), d2 = d1 + 1, subtract = topic === 'g5_frac_sub_diff';
        const numerator = subtract ? d2 - d1 : d2 + d1, denominator = d1 * d2, answer = fraction(numerator,denominator);
        return make(`同一瓶水，上午喝了 1/${d1} 瓶，下午喝了 1/${d2} 瓶。${subtract ? '上午比下午多喝幾瓶' : '兩次共喝幾瓶'}？`, `${answer} 瓶`, [`${fraction(subtract ? 0 : 2,d1 + d2)} 瓶`, `${fraction(numerator + 1,denominator)} 瓶`, `${fraction(numerator,denominator + 1)} 瓶`],
          '畫兩條一樣長的紙帶表示同一瓶。原來每份大小不同，要先切成一樣大的小份才能算。',
          [['先通分', `1/${d1} = ${d2}/${denominator}，1/${d2} = ${d1}/${denominator}。`], ['運算相同單位的份數', `${d2} ${subtract ? '−' : '+'} ${d1} = ${numerator}，得到 ${numerator}/${denominator}，約分後是 ${answer}。`]],
          `分母表示每份的大小，不能把兩個分母相加；最後用最簡分數回答。`);
      }
      case 'g5_frac_mul':
      case 'g5_frac_mul2': {
        const denominator = pick([3,4,5]), whole = r(2, 5), numerator = r(1, denominator - 1), answer = fraction(whole * numerator, denominator);
        return make(`一壺果汁有 ${whole} 公升，倒出其中的 ${numerator}/${denominator}，倒出了多少公升？`, `${answer} 公升`, [`${fraction(whole,denominator)} 公升`, `${fraction(whole * denominator,numerator)} 公升`, `${fraction(whole + numerator,denominator)} 公升`],
          `整壺 ${whole} 公升是這題的整體，先把它平均分成 ${denominator} 份，再取 ${numerator} 份。`,
          [['找出一份', `每份是 ${whole}/${denominator} 公升。`], ['取指定份數', `${whole}/${denominator} × ${numerator} = ${answer} 公升。`]],
          `因為取的不到一整壺，答案應小於 ${whole} 公升；不能用除以這個分數來算。`);
      }
      case 'g5_area_tri':
      case 'g5_area_para':
      case 'g5_area_trap': {
        const base = r(4, 10) * 2, height = r(3, 8), top = r(2, 5) * 2, triangle = topic === 'g5_area_tri', trapezoid = topic === 'g5_area_trap';
        const ans = triangle ? base * height / 2 : trapezoid ? (base + top) * height / 2 : base * height;
        const label = triangle ? '三角形' : trapezoid ? '梯形' : '平行四邊形';
        return make(`${label}花圃的${trapezoid ? `上底 ${top} 公尺、下底` : '底'} ${base} 公尺，垂直的高 ${height} 公尺，面積是多少平方公尺？`, `${ans} 平方公尺`, [`${ans * 2} 平方公尺`, `${base + height} 平方公尺`, `${ans + height} 平方公尺`],
          triangle ? '想像兩個相同三角形拼成平行四邊形，原來一個只占拼成圖形的一半。' : trapezoid ? '把兩個相同梯形反向拼合，拼成底為上底加下底的平行四邊形。' : '把一側的小三角形剪下移到另一側，可以拼成同底同高的長方形。',
          [['辨認底與垂直高', `底是 ${base}，垂直高是 ${height}${trapezoid ? `，上底是 ${top}` : ''}，高不是斜邊長。`], ['依拼圖關係列式', triangle ? `${base} × ${height} ÷ 2 = ${ans}。` : trapezoid ? `(${top} + ${base}) × ${height} ÷ 2 = ${ans}。` : `${base} × ${height} = ${ans}。`]],
          `面積單位是平方公尺，${triangle || trapezoid ? '兩個相同圖形拼合後再除以 2' : '剪下移補不會改變面積'}。`);
      }
      case 'g5_tri_angle': {
        const equal = r(4, 7) * 10, vertex = 180 - 2 * equal;
        return make(`等腰三角形的兩個底角各是 ${equal} 度，頂角是幾度？`, `${vertex} 度`, [`${180 - equal} 度`, `${equal} 度`, `${equal * 2} 度`],
          `畫出等腰三角形，把兩個底角都標成 ${equal} 度。題目說「各」，表示兩個角都要算。`,
          [['先合計兩個底角', `${equal} × 2 = ${equal * 2} 度。`], ['從內角和扣掉底角', `180 − ${equal * 2} = ${vertex} 度。`]],
          `${equal} + ${equal} + ${vertex} = 180 度，三個內角都包含在內。`, 'trick');
      }
      case 'g4_vol_intro':
      case 'g5_vol_box':
      case 'g6_prism_vol': {
        const l = r(5, 9), w = r(3, 4), h = r(2, 4), ans = l * w * h;
        return make(`用邊長 1 公分的小積木排長方體，每層排 ${l} 排、每排 ${w} 個，共堆 ${h} 層，一共用了幾個小積木？`, `${ans} 個`, [`${l * w} 個`, `${l + w + h} 個`, `${l * h} 個`],
          `先畫一層，數出每層有幾個；再想像相同的一層重複堆 ${h} 次。`,
          [['先數一層', `${l} × ${w} = ${l * w} 個。`], ['再數全部層數', `${l * w} × ${h} = ${ans} 個。`]],
          `每個積木是 1 立方公分，總體積 ${ans} 立方公分；不能只算最上面一層。`);
      }
      case 'g5_surface_area':
      case 'g6_prism_sa': {
        const l = r(6, 10), w = r(3, 5), h = r(2, 4), ans = l * w + 2 * (l * h + w * h);
        return make(`長方體收納盒內部長 ${l} 公分、寬 ${w} 公分、高 ${h} 公分，沒有蓋子。內側底面和四個側面都貼紙，共要貼多少平方公分？（不重疊）`, `${ans} 平方公分`, [`${ans + l * w} 平方公分`, `${l * w * h} 平方公分`, `${l * w} 平方公分`],
          '把盒子展開，畫一個底面和四個側面。題目說沒有蓋子，所以不能把上面也算進去。',
          [['算底面與側面', `底面 ${l} × ${w} = ${l * w}，兩個長側面共 ${l * h * 2}，兩個寬側面共 ${w * h * 2}。`], ['合併五個面的面積', `${l * w} + ${l * h * 2} + ${w * h * 2} = ${ans} 平方公分。`]],
          `共計五個面，沒有把開口算成第六個面；算的也不是盒內體積。`, 'trick');
      }
      case 'g5_percent_intro':
      case 'g5_percent_app': {
        const price = r(4, 12) * 100, percent = pick([10,20,25,30]), saved = price * percent / 100;
        return make(`書包原價 ${price} 元，特價只需付原價的 ${100 - percent}%。買一個書包可以省下多少元？`, `${saved} 元`, [`${price - saved} 元`, `${price + saved} 元`, `${percent} 元`],
          '把原價畫成 100 格。付款占一部分，省下的錢是剩下的部分；題目問的是省下多少。',
          [['先找省下的比率', `100% − ${100 - percent}% = ${percent}%。`], ['求省下的金額', `${price} × ${percent}% = ${saved} 元。`]],
          `售價 ${price - saved} 元加省下的 ${saved} 元，等於原價 ${price} 元。`, 'trick');
      }
      case 'g4_dec_mul_int':
      case 'g5_dec_div_int':
      case 'g6_dec_div': {
        const each = pick([0.25,0.4,0.5,0.75]), count = r(4, 12), total = round(each * count), multiplication = topic === 'g4_dec_mul_int';
        if (topic === 'g5_dec_div_int') return make(`把 ${total} 公升果汁平均分給 ${count} 人，每人分到多少公升？`, `${each} 公升`, [`${round(total * count)} 公升`,`${round(each * 10)} 公升`,`${total} 公升`],
          `畫 ${count} 個一樣大的杯子，把全部 ${total} 公升平均分進去，求每一杯的量。`,
          [['先列平均分關係', `${total} ÷ ${count} = □，除數是人數 ${count}。`], ['把小數換成小份計算', `${total} 公升是 ${total * 100} 個 0.01 公升，平分後每人 ${each * 100} 份，就是 ${each} 公升。`]],
          `${each} × ${count} = ${total} 公升，合回去正好是原來的總量。`);
        const answer = multiplication ? `${total} 公升` : `${count} 杯`;
        return make(multiplication ? `每杯裝 ${each} 公升果汁，裝 ${count} 杯共需要多少公升？` : `有 ${total} 公升果汁，每杯裝 ${each} 公升，可以裝滿幾杯？`, answer,
          multiplication ? [`${round(each + count)} 公升`,`${round(total * 10)} 公升`,`${round(total / 10)} 公升`] : [`${round(total * each)} 杯`,`${count / 10} 杯`,`${count * 10} 杯`],
          multiplication ? '畫出相同大小的杯子，每杯標上容量，把每杯的量合起來。' : '畫一整條表示總量，每次圈出一杯的量，問一共能圈出幾杯。',
          multiplication ? [['先求 4 杯的量', `每杯 ${each} 公升，4 杯共有 ${round(each * 4)} 公升。`], ['依實際杯數計算', `${each} × ${count} = ${total} 公升。`]] : [['改用相同小單位', `${total} ÷ ${each} = ${total * 100} ÷ ${each * 100}，兩個數都乘 100，分組數不變。`], ['求可以裝的杯數', `${total * 100} ÷ ${each * 100} = ${count} 杯。`]],
          `${each} × ${count} = ${total}，每杯量乘杯數正好等於全部果汁。`);
      }
      case 'g6_frac_div1':
      case 'g6_frac_div2': {
        const d = pick([4,5,6,8]), servings = r(3, 7), numerator = r(1, d - 1), total = fraction(numerator * servings,d), piece = `${numerator}/${d}`;
        return make(`有 ${total} 公尺緞帶，每段長 ${piece} 公尺，最多可以剪成幾段？（沒有剪裁損耗）`, `${servings} 段`, [`${fraction(numerator * numerator * servings,d * d)} 段`,`${servings - 1} 段`,`${servings + 1} 段`],
          `用一條線段表示 ${total} 公尺，每次圈出 ${piece} 公尺。問段數，就是總量裡有幾份這麼長的量。`,
          [['列出包含除關係', `${total} ÷ ${piece}，不是把兩個長度相乘。`], ['用倒數換成乘法', `${total} × ${d}/${numerator} = ${servings} 段。`]],
          `${piece} × ${servings} = ${total} 公尺，剛好剪完，沒有剩下。`);
      }
      case 'g6_ratio':
      case 'g6_prop': {
        const a = r(2, 4), b = r(5, 7), batches = r(3, 6), ans = b * batches;
        return make(`調果汁時，原汁與水的用量比是 ${a}：${b}。用了 ${a * batches} 毫升原汁，應配多少毫升的水，味道才相同？`, `${ans} 毫升`, [`${b + a * batches - a} 毫升`,`${a * batches} 毫升`,`${(a + b) * batches} 毫升`],
          `畫出原汁 ${a} 小格、水 ${b} 小格。要保持味道，每一小格必須一起變成相同倍數。`,
          [['找放大倍數', `${a * batches} ÷ ${a} = ${batches}，原汁是原來的 ${batches} 倍。`], ['水也用相同倍數', `${b} × ${batches} = ${ans} 毫升。`]],
          `${a * batches}：${ans} 同除以 ${batches}，回到 ${a}：${b}；不是兩邊都加同一個量。`, 'trick');
      }
      case 'g6_circum':
      case 'g6_circle_area':
      case 'g6_sector_perim':
      case 'g6_sector_area': {
        const radius = r(3, 9), diameter = radius * 2, area = topic.includes('area'), half = topic.includes('sector');
        const value = area ? round(radius * radius * 3.14 / (half ? 2 : 1)) : round(half ? radius * 3.14 + diameter : diameter * 3.14);
        const unit = area ? '平方公分' : '公分';
        return make(`一張${half ? '半圓形' : '圓形'}卡片，${half ? '直線邊' : '直徑'}長 ${diameter} 公分，${area ? '面積' : '周長'}約是多少${unit}？（圓周率用 3.14）`, `${value} ${unit}`, [`${round(value * 2)} ${unit}`,`${round(area ? diameter * diameter * 3.14 : radius * 3.14)} ${unit}`,`${round(value + diameter)} ${unit}`],
          area ? '先畫卡片，把直徑平分成兩段找到半徑；面積看的是卡片內部鋪滿的量。' : '沿卡片邊界走一圈，指明哪些是弧線、哪些是直線，才不會漏掉邊。',
          [['先辨認半徑', `${diameter} ÷ 2 = ${radius} 公分，不能把直徑直接當成半徑。`], ['依邊界或面積列式', area ? `${radius} × ${radius} × 3.14${half ? ' ÷ 2' : ''} = ${value} 平方公分。` : half ? `${radius} × 3.14 + ${diameter} = ${value} 公分，半圓周長要加上直線邊。` : `${diameter} × 3.14 = ${value} 公分。`]],
          `重新核對${area ? '面積用半徑平方，單位為平方公分' : half ? '半圈弧長與一條直徑都已計入' : '直徑乘圓周率，單位為公分'}。`, 'trick');
      }
      case 'g6_speed_basic':
      case 'g6_speed_unit':
      case 'g6_speed_app': {
        const moving = r(2, 4), rest = 1, speed = (moving + rest) * r(10, 20), distance = speed * moving, average = round(distance / (moving + rest));
        if (topic === 'g6_speed_app') return make(`遊覽車行駛 ${moving} 小時，共走 ${distance} 公里，中途另休息 ${rest} 小時。把休息也算進去，全程平均時速是多少公里？`, `${average} 公里/時`, [`${speed} 公里/時`,`${round(distance / rest)} 公里/時`,`${round(speed / (moving + rest))} 公里/時`],
          '畫出全程時間線，把行駛和休息分開標示。題目明確說休息也要算，所以總時間包含兩段。',
          [['先求全程時間', `${moving} + ${rest} = ${moving + rest} 小時。`], ['用總距離除以總時間', `${distance} ÷ ${moving + rest} = ${average} 公里/時。`]],
          '休息時沒有增加距離，卻增加總時間，所以全程平均速率應比行駛時速小。', 'trick');
        if (topic === 'g6_speed_unit') return make(`小澄每秒走 ${moving} 公尺，照這個速度走 1 分鐘，可以走多少公尺？`, `${moving * 60} 公尺`, [`${moving} 公尺`,`${moving * 100} 公尺`,`${moving * 6} 公尺`],
          '畫一分鐘的時間線。一分鐘有 60 秒，每一秒都走相同距離。',
          [['先統一時間', '1 分鐘 = 60 秒，不是 100 秒。'], ['累積每秒距離', `${moving} × 60 = ${moving * 60} 公尺。`]], `把 ${moving * 60} 公尺分成 60 秒，每秒仍是 ${moving} 公尺。`);
        return make(`列車每小時行 ${speed} 公里，連續行 ${moving} 小時，總共行多少公里？`, `${distance} 公里`, [`${speed + moving} 公里`,`${speed / moving} 公里`,`${distance + speed} 公里`],
          `把時間分成 ${moving} 段，每段一小時，各走 ${speed} 公里。`,
          [['找每一小時的路程', `每小時 ${speed} 公里，共有 ${moving} 個一小時。`], ['合併各段路程', `${speed} × ${moving} = ${distance} 公里。`]],
          `${distance} ÷ ${moving} = ${speed}，符合每小時的速率。`);
      }
      case 'g6_base_cmp':
      case 'g6_base_sum':
      case 'g6_base_diff': {
        const base = r(3, 8) * 10, times = r(3, 5), sum = base * (times + 1), difference = base * (times - 1), mode = topic === 'g6_base_diff' ? 'diff' : topic === 'g6_base_sum' ? 'sum' : 'compare';
        const text = mode === 'compare' ? `弟弟有 ${base} 元，哥哥的錢是弟弟的 ${times} 倍，哥哥有多少元？` : `哥哥的錢是弟弟的 ${times} 倍，兩人${mode === 'sum' ? `共有 ${sum}` : `相差 ${difference}`} 元，弟弟有多少元？`;
        const ans = mode === 'compare' ? base * times : base;
        return make(text, `${ans} 元`, [`${round(mode === 'sum' ? sum / times : mode === 'diff' ? difference / times : base + times)} 元`,`${mode === 'diff' ? difference : base * (times + 1)} 元`,`${base * (times - 1)} 元`],
          `畫弟弟 1 份、哥哥 ${times} 份，每份一樣大。題目中的${mode === 'sum' ? '總和' : mode === 'diff' ? '差距' : '弟弟金額'}，對應到 ${mode === 'sum' ? times + 1 : mode === 'diff' ? times - 1 : 1} 份。`,
          [['先找份數關係', mode === 'sum' ? `總份數 1 + ${times} = ${times + 1}。` : mode === 'diff' ? `相差份數 ${times} − 1 = ${times - 1}。` : `弟弟一份是 ${base} 元。`], ['再找題目要的量', mode === 'sum' ? `${sum} ÷ ${times + 1} = ${base} 元。` : mode === 'diff' ? `${difference} ÷ ${times - 1} = ${base} 元。` : `${base} × ${times} = ${ans} 元。`]],
          `弟弟 ${base} 元、哥哥 ${base * times} 元，倍數、總和與差距都能放回原題檢查。`, 'trick');
      }
      case 'g6_interval': {
        const intervals = r(5, 12), gap = pick([3,5,10]), length = intervals * gap;
        return make(`一條封閉的環形步道長 ${length} 公尺，每隔 ${gap} 公尺設一盞燈。沿整圈等距設燈，需要幾盞？`, `${intervals} 盞`, [`${intervals + 1} 盞`,`${intervals - 1} 盞`,`${length} 盞`],
          '畫一個圈表示步道。起點繞一圈後就是同一個位置，不能把它算成兩盞燈。',
          [['先算間隔數', `${length} ÷ ${gap} = ${intervals} 個間隔。`], ['對應封閉路線的燈數', `每個間隔配一盞燈，繞回起點不再新增，所以是 ${intervals} 盞。`]],
          `${intervals} 個間隔各 ${gap} 公尺，共 ${length} 公尺，最後一段也接回起點。`, 'trick');
      }
      case 'g6_age': {
        const age = r(8, 12), gap = r(23, 30), years = r(3, 8);
        return make(`小立今年 ${age} 歲，媽媽今年 ${age + gap} 歲。${years} 年後，媽媽比小立大幾歲？`, `${gap} 歲`, [`${gap + years} 歲`,`${gap - years} 歲`,`${age + gap + years} 歲`],
          `畫兩條年齡線，每過一年兩個人的年齡都增加 1，所以兩條線的差距不會改變。`,
          [['先找現在的年齡差', `${age + gap} − ${age} = ${gap} 歲。`], ['一起增加相同年數', `${age + gap + years} − ${age + years} = ${gap} 歲。`]],
          '兩個人都長大相同的年數，不能只幫其中一人增加年齡。', 'trick');
      }
      case 'g6_sum_diff': {
        const small = r(12, 30), diff = r(4, 14), large = small + diff, sum = small + large;
        return make(`兩條繩子合長 ${sum} 公尺，長繩比短繩多 ${diff} 公尺，短繩長幾公尺？`, `${small} 公尺`, [`${large} 公尺`,`${sum - diff} 公尺`,`${round(sum / 2)} 公尺`],
          `畫兩條線段，先從長繩剪掉多出的 ${diff} 公尺，剩下的兩段才會一樣長。`,
          [['先移除多出的一段', `${sum} − ${diff} = ${small * 2} 公尺。`], ['再平分成兩段短繩', `${small * 2} ÷ 2 = ${small} 公尺。`]],
          `短繩 ${small} 公尺，長繩 ${large} 公尺，合計 ${sum}、相差 ${diff}，都符合條件。`);
      }
      case 'g6_chicken_rabbit': {
        const rabbits = r(3, 7), chickens = r(4, 9), heads = rabbits + chickens, legs = rabbits * 4 + chickens * 2;
        return make(`雞兔合養共 ${heads} 隻，腳共有 ${legs} 隻。雞每隻 2 腳，兔每隻 4 腳，兔有幾隻？`, `${rabbits} 隻`, [`${chickens} 隻`,`${rabbits * 2} 隻`,`${heads} 隻`],
          `先畫 ${heads} 個圈，每個圈先配 2 隻腳，暫時全部當成雞，再看還缺幾隻腳。`,
          [['先假設全部是雞', `${heads} × 2 = ${heads * 2} 隻腳。`], ['找多出的腳', `${legs} − ${heads * 2} = ${rabbits * 2} 隻腳。`], ['每換一隻兔增加兩腳', `${rabbits * 2} ÷ 2 = ${rabbits} 隻兔。`]],
          `兔 ${rabbits} 隻、雞 ${chickens} 隻，頭共 ${heads}，腳共 ${legs}，兩個條件都相符。`);
      }
      case 'g6_scale': {
        const scale = pick([200,500,1000]), cm = r(3, 8), answer = cm * scale / 100;
        return make(`地圖比例尺是 1：${scale}，圖上兩地距離 ${cm} 公分，實際距離是多少公尺？`, `${answer} 公尺`, [`${cm * scale} 公尺`,`${cm / scale} 公尺`,`${answer * 10} 公尺`],
          `比例尺表示圖上 1 公分對應實際 ${scale} 公分。先放大距離，再把公分換成公尺。`,
          [['先求實際公分數', `${cm} × ${scale} = ${cm * scale} 公分。`], ['換成題目指定單位', `${cm * scale} ÷ 100 = ${answer} 公尺。`]],
          `實際距離大於圖上距離，且答案已把公分換成公尺，不能只做放大就寫公尺。`, 'trick');
      }
      case 'g6_pie_chart': {
        const total = pick([20,40]), percent = pick([20,25,30,40]), people = total * percent / 100;
        return make(`全班 ${total} 人的興趣圓形圖中，閱讀占 ${percent}%。喜歡閱讀的有幾人？`, `${people} 人`, [`${percent} 人`,`${360 * percent / 100} 人`,`${total - people} 人`],
          `整個圓代表全班 ${total} 人，而不是 360 人。百分率指出全班中有多少比例喜歡閱讀。`,
          [['找出基準量', `全班 ${total} 人是 100%。`], ['計算對應人數', `${total} × ${percent}% = ${people} 人。`]],
          `閱讀人數 ${people} 除以全班 ${total} 是 ${percent}%，不是把圓心角直接當成人數。`, 'trick');
      }
      case 'g1_clock_hr':
      case 'g1_clock_half': {
        const hour = r(2, 10), half = topic === 'g1_clock_half', next = hour + 1;
        const answer = half ? `${hour} 點半` : `${hour} 點鐘`;
        return make(half ? `時鐘長針指向 6，短針在 ${hour} 和 ${next} 中間。現在是什麼時刻？` : `時鐘長針指向 12，短針指向 ${hour}。現在是什麼時刻？`, answer,
          half ? [`${next} 點半`,`${hour} 點鐘`,`${next} 點鐘`] : [`12 點鐘`,`${hour} 點半`,`${next} 點鐘`],
          '先找短針判斷小時，再找長針判斷分鐘。長針所指的數字不能直接當成幾點鐘。',
          [['先讀短針', half ? `短針已經過 ${hour}，還沒到 ${next}，所以是 ${hour} 點多。` : `短針指向 ${hour}，表示 ${hour} 點。`], ['再讀長針', half ? '長針走到 6，表示過了半小時，也就是 30 分。' : '長針指向 12，表示 0 分，也就是整點。']],
          `兩根指針合起來讀是 ${answer}，不是只看長針。`, 'trick');
      }
      case 'g1_len_calc':
      case 'g1_cmp100': {
        const small = r(3, 8), difference = r(2, 5), large = small + difference;
        return make(`紅繩長 ${large} 格，藍繩長 ${small} 格，把一端對齊，紅繩比藍繩多出幾格？`, `${difference} 格`, [`${large + small} 格`,`${large} 格`,`${small} 格`],
          '把兩條繩子的起點對齊，重疊的部分一樣長，只數紅繩伸出來的部分。',
          [['分出共同的部分', `兩條繩子共同都有 ${small} 格，這一段不算差距。`], ['找多出的一段', `${large} − ${small} = ${difference} 格。`]],
          `藍繩 ${small} 格加多出的 ${difference} 格，剛好是紅繩 ${large} 格。`);
      }
      case 'g1_stats':
      case 'g3_table':
      case 'g4_charts': {
        const red = r(4, 8), blue = r(2, 3), yellow = r(1, 4), unit = topic === 'g1_stats' ? 1 : pick([2,5]), ans = (red - blue) * unit;
        return make(`借書統計：每個 ★ 代表 ${unit} 本。紅組 ${'★'.repeat(red)}，藍組 ${'★'.repeat(blue)}，黃組 ${'★'.repeat(yellow)}。紅組比藍組多借幾本？`, `${ans} 本`, [`${red - blue} 本`,`${(red + blue) * unit} 本`,`${red * unit} 本`],
          `先看圖例：一個星號代表 ${unit} 本。題目只比較紅組和藍組，黃組資料這次用不到。`,
          [['先比較記號數', `${red} − ${blue} = ${red - blue} 個星號。`], ['依圖例換成本數', `${red - blue} × ${unit} = ${ans} 本。`]],
          `紅組 ${red * unit} 本、藍組 ${blue * unit} 本，相差 ${ans} 本。`, 'trick');
      }
      case 'g1_shapes':
      case 'g1_shapes2':
      case 'g2_plane':
      case 'g2_solid':
      case 'g4_quad':
      case 'g5_solid_elem': {
        const solid = ['g1_shapes','g2_solid','g5_solid_elem'].includes(topic);
        return solid ? make('一個積木有 6 個面，每個面都是一樣大的正方形。它是什麼形體？', '正方體', ['長方體（只有部分面是正方形）','圓柱','球體'],
          '想像手上拿著積木，逐面轉動觀察。要同時符合面數與每一個面的形狀。',
          [['先看平面或曲面', '球體和圓柱有彎曲表面，不符合六個正方形平面的條件。'], ['再核對所有面', '六個面全是一樣大的正方形，符合正方體的特徵。']],
          '每個面都是正方形是關鍵，不能只看物體從正面看到的形狀。', 'trick') : make('一個四邊形有 4 個直角，相鄰兩邊一長一短。下列何者正確？', '是長方形，但不是正方形', ['一定是正方形','是三角形','不是平面圖形'],
          '依題目條件畫出四個方方的角，再畫出相鄰兩邊一長一短，觀察邊長是否全部相同。',
          [['先用角判斷', '四邊形有四個直角，符合長方形的特徵。'], ['再看是否四邊等長', '相鄰兩邊一長一短，不是四條邊都相等，所以不是正方形。']],
          '判斷正方形必須同時核對直角與四邊等長，不能只看角。', 'trick');
      }
      case 'g2_area_cmp':
      case 'g2_cap_weight': {
        const a = r(5, 9), b = r(2, 4), area = topic === 'g2_area_cmp';
        return make(area ? `甲圖形鋪滿要 ${a} 個小正方形，乙圖形鋪滿要 ${b} 個一樣大的小正方形，沒有空隙或重疊。哪個面積較大？` : `用同一個小杯量水，甲瓶可裝 ${a} 杯，乙瓶可裝 ${b} 杯，每杯都裝滿。哪瓶容量較大？`, '甲', ['乙','一樣大','無法比較'],
          area ? '比較面積時，小方格要一樣大，而且要鋪滿、不能重疊。' : '比較容量要用同一個量杯，每次裝滿，才能用杯數比較。',
          [['確認比較單位相同', area ? '兩圖都用一樣大的小方格，所以可以比較格數。' : '兩瓶都用同一個滿杯來量，所以可以比較杯數。'], ['再比較數量', `${a} 大於 ${b}，所以甲比較大。`]],
          '比較時使用的單位相同，較多單位表示較大的量。');
      }
      case 'g2_perim_intro': {
        const side = r(3, 8), ans = side * 4;
        return make(`正方形紙片每邊長 ${side} 公分，小蟲沿邊走一圈回到起點，走了幾公分？`, `${ans} 公分`, [`${side * 2} 公分`,`${side * side} 公分`,`${side + 4} 公分`],
          '畫一個正方形，從一個頂點出發，沿著四條邊各走一次。',
          [['數清楚走過的邊', `正方形有四條一樣長的邊，每邊 ${side} 公分。`], ['合計四邊', `${side} + ${side} + ${side} + ${side} = ${ans} 公分。`]],
          '回到起點沒有再多走一條邊，算的是周長，不是裡面的面積。');
      }
      case 'g2_num200':
      case 'g2_num1000':
      case 'g3_num10000':
      case 'g4_big_num':
      case 'g5_base10': {
        const unit = topic === 'g5_base10' ? 10000000 : topic === 'g4_big_num' ? 10000 : ['g3_num10000','g2_num1000'].includes(topic) ? 100 : 10;
        const groups = topic === 'g2_num1000' ? r(2, 8) : r(11, 19), extra = r(1, 5), total = groups * unit + extra;
        return make(`${groups} 個 ${unit} 和 ${extra} 個一合起來是多少？`, total, [groups + extra,groups * unit,groups * (unit / 10) + extra],
          `每個大單位代表 ${unit} 個一，先把全部大單位換成相同單位，再加入個位。`,
          [['先處理大單位', `${groups} × ${unit} = ${groups * unit}。`], ['再加入個位', `${groups * unit} + ${extra} = ${total}。`]],
          '位值不足的地方要保留 0，不能把單位個數直接連成數字。', 'trick');
      }
      case 'g3_frac_read':
      case 'g3_frac_cmp':
      case 'g4_eq_frac':
      case 'g5_frac_reduce': {
        const d = r(5, 10), a = r(2, d - 2), b = a + 1;
        if (topic === 'g3_frac_read') return make(`一條緞帶平分成 ${d} 段，小晴取其中 ${a} 段，她取了幾條緞帶？`, `${a}/${d} 條`, [`${d}/${a} 條`,`${a}/${a + d} 條`,`${d - a}/${d} 條`],
          '先把整條當成一個整體，分母記整體平分的份數，分子記取的份數。',
          [['確認一份大小', `一條平分 ${d} 份，每份是 1/${d} 條。`], ['數取了幾份', `取 ${a} 份，是 ${a} 個 1/${d}，記成 ${a}/${d} 條。`]],
          '取的份數放分子，平分的總份數放分母，兩者不能顛倒。');
        if (topic === 'g3_frac_cmp') return make(`兩條一樣長的緞帶，甲用 ${a}/${d} 條，乙用 ${b}/${d} 條，誰用得比較多？`, '乙', ['甲','一樣多','無法比較'],
          `把兩條都分成 ${d} 等份，每一份大小相同，只比較取的份數。`,
          [['確認單位相同', `兩個分母都是 ${d}，所以都是以 1/${d} 為一份。`], ['比較分子', `${b} 大於 ${a}，乙取的份數比較多。`]],
          `相差 1/${d} 條，分母相同時分子較大，分數就較大。`, 'trick');
        const factor = r(2, 4), answer = fraction(a,d);
        return make(`把 ${a * factor}/${d * factor} ${topic === 'g5_frac_reduce' ? '約分成最簡分數' : '改寫成分母較小但大小相同的分數'}，下列哪個正確？`, answer,
          [fraction(a + 1,d),fraction(a,d + 1),fraction(a * factor,d)],
          '想像把相鄰小份合成較大的份，整體和取到的量都沒有改變。分子分母要一起做相同的除法。',
          [['找共同可以除的數', `${a * factor} 和 ${d * factor} 都可除以 ${factor}，得到 ${a}/${d}。`], ['繼續檢查是否能約分', `把 ${a}/${d} 約到不能再約，得到 ${answer}，值保持相同。`]],
          `可用交叉相乘檢查大小相同；只除分母或只除分子都會改變分數。`, 'trick');
      }
      case 'g3_pattern':
      case 'g4_pattern4': {
        const start = r(2, 9), step = pick([2,3,5]), answer = start + 4 * step;
        return make(`找出規律：${start}、${start + step}、${start + step * 2}、${start + step * 3}、□。□ 裡應填多少？`, answer,
          [start + step * 3 + 1,start + step * 3 + 2 * step,start + step * 3 - step],
          '先比較相鄰兩個數的差，不是只看最後一個數就猜下一個。',
          [['核對每次增加的量', `每一對相鄰數都增加 ${step}。`], ['再增加一次', `${start + step * 3} + ${step} = ${answer}。`]],
          `把答案接回數列，最後一段也增加 ${step}，和前面的規律一樣。`);
      }
      case 'g3_dec1_intro':
      case 'g4_dec2_intro': {
        const tenths = r(2, 7), hundredths = r(1, 9), fine = topic === 'g4_dec2_intro', answer = fine ? round(tenths / 10 + hundredths / 100) : tenths / 10;
        return make(fine ? `${tenths} 個 0.1 和 ${hundredths} 個 0.01 合起來是多少？` : `把 1 公尺平分成 10 段，取 ${tenths} 段，用小數表示是多少公尺？`, fine ? answer : `${answer} 公尺`,
          (fine ? [round((tenths + hundredths) / 100),round(tenths / 100 + hundredths / 10),tenths + hundredths / 10] : [tenths,round(tenths / 100),round((10 - tenths) / 10)]).map(n=>fine ? n : `${n} 公尺`),
          '先畫一個整體，把整體分成十等份，再觀察每份對應的小數位值。',
          [['認識每份單位', `十分之一寫成 0.1${fine ? '，百分之一寫成 0.01' : ' 公尺'}。`], ['按位值合起來', fine ? `${tenths} × 0.1 + ${hundredths} × 0.01 = ${answer}。` : `${tenths} × 0.1 = ${answer} 公尺。`]],
          '十分位和百分位代表不同大小的單位，小數點位置不能任意移動。', 'trick');
      }
      case 'g3_circle': {
        const diameter = r(3, 9) * 2, radius = diameter / 2;
        return make(`圓形紙片沿著通過圓心的直線對摺，摺痕長 ${diameter} 公分。這個圓的半徑是多少公分？`, `${radius} 公分`, [`${diameter} 公分`,`${diameter * 2} 公分`,`${radius + 1} 公分`],
          '通過圓心、兩端都在圓上的摺痕是直徑。從圓心到圓邊只走這段的一半。',
          [['辨認摺痕', `摺痕是直徑，不是半徑，所以直徑 ${diameter} 公分。`], ['把直徑平分', `${diameter} ÷ 2 = ${radius} 公分。`]],
          `${radius} + ${radius} = ${diameter}，兩條半徑接起來剛好是直徑。`, 'trick');
      }
      case 'g4_triangle': {
        const a = r(4, 7), b = r(4, 7), c = a + b;
        return make(`三根吸管長 ${a}、${b}、${c} 公分，首尾相接可以圍成三角形嗎？`, '不可以，兩短邊和等於最長邊', ['可以，因為有三根吸管','可以，只要兩邊和不小於第三邊','不可以，因為三角形只能三邊等長'],
          '把最長的吸管平放，兩根短吸管從兩端往中間轉，想像能不能留出三角形的高度。',
          [['先合計兩短邊', `${a} + ${b} = ${c}，剛好與最長邊一樣長。`], ['檢查是否能圍起來', '兩短邊只會攤平成一直線，必須兩短邊和大於最長邊，才能圍出三角形。']],
          '等於時不能圍成三角形，不能把「大於」誤讀成「大於或等於」。', 'trick');
      }
      case 'g4_round_ud': {
        const dozens = r(3, 8), remainder = r(1, 9), total = dozens * 10 + remainder;
        return make(`有 ${total} 顆球，每箱最多裝 10 顆，要全部裝完，至少需幾箱？`, `${dozens + 1} 箱`, [`${dozens} 箱`,`${dozens + 2} 箱`,`${total} 箱`],
          '先裝滿可以裝滿的箱子，再看剩下的球。題目要全部裝完，剩下的球即使不滿一箱也要一箱。',
          [['先裝整箱', `${total} ÷ 10 = ${dozens} 餘 ${remainder}。`], ['依情境無條件進入', `${dozens} + 1 = ${dozens + 1} 箱，不能把剩下的球捨去。`]],
          `${dozens} 箱最多裝 ${dozens * 10} 顆，不足以裝完 ${total} 顆。`, 'trick');
      }
      case 'g4_simplify':
      case 'g5_distrib': {
        const price = r(12, 30), a = r(2, 5), b = r(6, 9), ans = price * (a + b);
        return make(`甲班買 ${a} 本、乙班買 ${b} 本相同的筆記本，每本 ${price} 元。哪個算式可求兩班總價？`, `${price} × (${a} + ${b})`,
          [`${price} × ${a} + ${b}`,`${price} + ${a} + ${b}`,`${price} × (${b} − ${a})`],
          '先把兩班的本數合起來，再乘每本價格；也可以先各算總價，再合併。',
          [['先合計本數', `${a} + ${b} = ${a + b} 本。`], ['用分配律核對', `${price} × (${a} + ${b}) = ${price} × ${a} + ${price} × ${b} = ${ans}。`]],
          '每本價格要乘到兩班各自的本數，不能只乘第一班。', 'trick');
      }
      case 'g4_frac_conv': {
        const d = r(3, 7), whole = r(2, 4), n = r(1, d - 1), improper = whole * d + n;
        return make(`每 ${d} 小片可拼成 1 張完整紙片，現有 ${improper} 小片，可以拼成幾張完整紙片，還剩幾小片？`, `${whole} 張，剩 ${n} 片`,
          [`${n} 張，剩 ${whole} 片`,`${whole + 1} 張，剩 ${n} 片`,`${whole} 張，剩 ${d - n} 片`],
          `每次圈出 ${d} 小片就是一整張，先找完整的組，再看沒有圈到的片數。`,
          [['先組成整張', `${d} × ${whole} = ${whole * d} 小片，可以組成 ${whole} 張。`], ['數出剩餘片數', `${improper} − ${whole * d} = ${n} 小片，所以 ${improper}/${d} = ${whole} 又 ${n}/${d}。`]],
          `整張拆回 ${whole * d} 片，再加 ${n} 片，剛好是 ${improper} 片。`);
      }
      case 'g4_frac_dec':
      case 'g5_frac_to_dec': {
        const d = pick([4,5,8,10]), n = r(1, d - 1), value = round(n / d);
        return make(`一條 ${n} 公尺的緞帶平均剪成 ${d} 段，每段長用小數表示是多少公尺？`, `${value} 公尺`, [`${round(d / n)} 公尺`,`${round(value * 10)} 公尺`,`${round(value / 10)} 公尺`],
          '把總長平均分成指定段數，每一段是總長除以段數，分數的分子是被除數。',
          [['先用分數表示', `${n} ÷ ${d} = ${n}/${d} 公尺。`], ['再化成小數', `${n} ÷ ${d} = ${value} 公尺。`]],
          `${value} × ${d} = ${n}，每段長合起來回到原長；分子分母不能顛倒。`);
      }
      case 'g5_time_mul':
      case 'g5_time_div': {
        const minutes = r(2, 5), seconds = pick([20,30,40]), count = pick([3,6]), total = (minutes * 60 + seconds) * count, answer = topic === 'g5_time_div' ? `${minutes} 分 ${seconds} 秒` : `${Math.floor(total / 60)} 分 ${total % 60} 秒`;
        return make(topic === 'g5_time_div' ? `跑 ${count} 圈共用 ${Math.floor(total / 60)} 分 ${total % 60} 秒，每圈時間相同，跑一圈需多久？` : `跑一圈需 ${minutes} 分 ${seconds} 秒，照同樣速度跑 ${count} 圈共需多久？`, answer,
          [`${minutes * count} 分 ${seconds} 秒`,`${minutes} 分 ${seconds * count} 秒`,`${minutes * count + 1} 分 ${seconds} 秒`],
          '先把分和秒換成同一單位再計算。1 分是 60 秒，不能用十進位的進位方式。',
          topic === 'g5_time_div' ? [['先換成秒', `總時間是 ${total} 秒。`], ['平均分到每圈', `${total} ÷ ${count} = ${minutes * 60 + seconds} 秒，就是 ${minutes} 分 ${seconds} 秒。`]] : [['先把每圈時間換成秒', `${minutes} × 60 + ${seconds} = ${minutes * 60 + seconds} 秒。`], ['再乘圈數並換回', `${minutes * 60 + seconds} × ${count} = ${total} 秒，就是 ${answer}。`]],
          '換回分和秒後，秒數必須小於 60，再用逆運算核對。');
      }
      case 'g5_mult_rule':
      case 'g6_prime': {
        if (topic === 'g6_prime') return make('下列哪個敘述正確？', '2 是唯一的偶數質數', ['1 是最小的質數','所有奇數都是質數','0 是質數'],
          '先回想質數的條件：大於 1，而且正因數只有 1 和自己。逐一用定義檢查選項。',
          [['先排除 0 和 1', '0 和 1 都不符合大於 1 的條件。'], ['檢查偶數與奇數', '2 的因數只有 1 和 2；其他偶數至少還有因數 2。9 是奇數但有因數 3，所以奇數不一定是質數。']],
          '不能用奇偶性直接替代質數的定義；符合條件的敘述只有一個。', 'trick');
        const n = pick([25,40,50,65,80]);
        return make(`${n} 的個位數是 ${n % 10}，它一定是哪個數的倍數？`, '5', ['3','7','11'],
          '先看判別規律。5 的倍數個位只會是 0 或 5；其他數需要另外檢查，不能只憑同一條規則。',
          [['辨認個位特徵', `${n} 的個位是 ${n % 10}，符合 5 的倍數特徵。`], ['用除法檢查', `${n} ÷ 5 = ${n / 5}，沒有餘數。`]],
          '題目問由這個個位特徵一定能判定的倍數規則，而不是任意可能的因數。', 'trick');
      }
      case 'g5_poly_sector': {
        const parts = pick([3,4,5,6,8]), answer = 360 / parts;
        return make(`把一個圓平均分成 ${parts} 個扇形，每一個扇形的圓心角是多少度？`, `${answer} 度`, [`${180 / parts} 度`,`${360 - answer} 度`,`${parts} 度`],
          '想像一個完整的圓，從圓心向外分切，每份的圓心角一樣大。',
          [['先確認整圈角度', '繞圓心轉一圈是 360 度，不是 180 度。'], ['平均分角度', `360 ÷ ${parts} = ${answer} 度。`]],
          `${answer} × ${parts} = 360 度，各份合起來回到完整的一圈。`);
      }
      case 'g5_symmetry': {
        return make('一張長 8 公分、寬 5 公分的長方形紙，沿哪一條線對摺，兩側一定完全重合？', '連接兩條長邊中點的直線', ['任一條對角線','沿著其中一條長邊','任意通過紙內的直線'],
          '想像把紙的一半翻過去，檢查每個頂點和每條邊能不能完全對齊。',
          [['試中點連線', '連接兩條長邊中點，紙分成兩個同樣大小的長方形，對摺後兩邊可重合。'], ['排除對角線', '長和寬不相同，沿對角線摺時兩側不能完全重合；這是與正方形不同的地方。']],
          '對稱軸要讓兩側完全重合，單單分成相同面積還不夠。', 'trick');
      }
      case 'g5_vol_m3':
      case 'g5_capacity_vol':
      case 'g5_big_unit': {
        const large = r(2, 6), small = r(1, 4) * 100, capacity = topic === 'g5_capacity_vol', area = topic === 'g5_big_unit';
        const factor = area ? 10000 : 1000, answer = large * factor + small;
        const unit = area ? '平方公尺' : capacity ? '公升' : '公升';
        return make(area ? `農地面積 ${large} 公頃 ${small} 平方公尺，合計多少平方公尺？` : capacity ? `水箱內部容積 ${large * 1000 + small} 立方公分，最多可裝多少毫升的水？` : `水池原有 ${large} 立方公尺的水，再注入 ${small} 公升，合計多少公升？`,
          `${answer} ${capacity ? '毫升' : unit}`, [`${large * (area ? 100 : 100) + small} ${capacity ? '毫升' : unit}`,`${large * factor} ${capacity ? '毫升' : unit}`,`${answer * 10} ${capacity ? '毫升' : unit}`],
          '先寫出大單位和小單位的對應，換成相同單位後才合計，不能直接把兩個數字相加。',
          [['確認單位關係', area ? '1 公頃 = 10000 平方公尺。' : capacity ? '1 立方公分的水等於 1 毫升。' : '1 立方公尺的水等於 1000 公升。'], ['換算並整理', area ? `${large} × 10000 + ${small} = ${answer} 平方公尺。` : capacity ? `${large * 1000 + small} 立方公分對應 ${answer} 毫升。` : `${large} × 1000 + ${small} = ${answer} 公升。`]],
          '最後的單位必須和題目要求相同，面積、體積與長度的換算倍率不能混用。');
      }
      case 'g6_frac_mix':
      case 'g6_fracdec_mix': {
        const whole = r(2, 5), denominator = pick([2,4,5]), portions = r(2, 5), base = topic === 'g6_fracdec_mix' ? 0.5 : whole, answer = round(base + portions);
        return make(`瓶中原有 ${base} 公升水，再倒入 ${portions * denominator} 杯，每杯 1/${denominator} 公升。現在共有多少公升？`, `${answer} 公升`, [`${round((base + 1 / denominator) * portions * denominator)} 公升`,`${round(base + portions * denominator)} 公升`,`${portions} 公升`],
          `先把新倒入的每一杯當成一小份，合計全部新倒入的水，再和原有的水合起來。`,
          [['先算新倒入的量', `1/${denominator} × ${portions * denominator} = ${portions} 公升。`], ['再加原有的量', `${base} + ${portions} = ${answer} 公升。`]],
          '乘法先求新增總量，再加原有水量；原有水量不能也乘杯數。');
      }
      case 'g1_cmp100': {
        const tens = r(3, 8), ones = r(1, 3), a = tens * 10 + ones, b = tens * 10 + ones + r(2, 5);
        return make(`甲有 ${a} 張卡片，乙有 ${b} 張卡片，誰的卡片比較多？`, '乙', ['甲','一樣多','無法比較'],
          '先把兩個數分成幾個十與幾個一。十位相同時，才接著比較個位。',
          [['先比較十位', `兩個數的十位都是 ${tens}，一樣多。`], ['再比較個位', `${b % 10} 比 ${a % 10} 大，所以 ${b} 大於 ${a}，乙比較多。`]],
          '比較時要從較大的位值開始，不能只看數字在題目出現的先後。');
      }
      case 'g2_ymd': {
        const month = pick([4,6,9,11]), day = r(2, 8);
        return make(`${month} 月有 30 天。${month} 月 ${30 - day} 日再過 ${day + 1} 天是幾月幾日？`, `${month + 1} 月 1 日`, [`${month} 月 31 日`,`${month + 1} 月 2 日`,`${month} 月 30 日`],
          `畫出 ${month} 月最後幾天的月曆，這個月最後一天是 30 日，下一天要進入下個月。`,
          [['先走到月底', `從 ${30 - day} 日再過 ${day} 天，是 ${month} 月 30 日。`], ['再過最後一天', `還要再過 1 天，就是 ${month + 1} 月 1 日。`]],
          `總共過了 ${day} + 1 = ${day + 1} 天，不能寫不存在的 ${month} 月 31 日。`, 'trick');
      }
      case 'g3_odd_even': {
        const pairs = r(12, 30), total = pairs * 2 + 1;
        return make(`${total} 人兩人一組，分組後有 1 人剩下。關於 ${total} 的敘述何者正確？`, '是奇數，除以 2 餘 1', ['是偶數，因為可以分組','是偶數，除以 2 餘 1','無法判斷奇數或偶數'],
          '每次圈起兩個人，看全部圈完後有沒有單獨剩下一人。奇偶性要看剩餘，不是看數字大小。',
          [['先圈完整的兩人組', `${total} = 2 × ${pairs} + 1，有 ${pairs} 組並剩 1 人。`], ['用奇數定義判斷', '整數除以 2 餘 1，是奇數；沒有餘數才是偶數。']],
          `${total} 的個位是奇數，與兩人分組剩一人的結果相符。`, 'trick');
      }
      case 'g4_angle_calc': {
        const first = r(3, 7) * 10, second = r(2, 6) * 10, ans = first + second;
        return make(`指針先順時針轉 ${first} 度，再沿同方向轉 ${second} 度，共轉幾度？`, `${ans} 度`, [`${Math.abs(first - second)} 度`,`${360 - ans} 度`,`${first} 度`],
          '在同一個圓心畫出起始方向和兩段旋轉。兩次都朝同方向，所以旋轉量要累積。',
          [['辨認旋轉方向', `兩段都順時針，不是互相抵消。`], ['合併旋轉量', `${first} + ${second} = ${ans} 度。`]],
          '總旋轉量大於每一段單獨的角度，不能把同方向的兩段相減。');
      }
      case 'g5_solid_elem': {
        const side = r(2, 8), ans = side * 12;
        return make(`正方體每一條邊長 ${side} 公分，用細棒搭出它的全部邊，共需多長的細棒？（接點不重疊）`, `${ans} 公分`, [`${side * 6} 公分`,`${side * 8} 公分`,`${side ** 3} 公分`],
          '先畫出正方體骨架，分別數上層、下層和連接上下的邊，避免把面數或頂點數當作邊數。',
          [['分層數邊', '上層 4 條、下層 4 條、上下連接 4 條，共 12 條邊。'], ['乘每條邊長', `12 × ${side} = ${ans} 公分。`]],
          '邊有 12 條，不是 6 個面或 8 個頂點；算的是長度，所以用公分。', 'trick');
      }
      case 'g5_frac_mul2': {
        const numerator = r(1, 3), denominator = numerator + 2, take = r(2, 4), whole = take + 1, answer = fraction(numerator * take, denominator * whole);
        return make(`一塊蛋糕剩下原來的 ${numerator}/${denominator}，小晴吃掉剩下部分的 ${take}/${whole}。她吃掉原來整塊蛋糕的幾分之幾？`, answer,
          [fraction(take,whole),fraction(numerator + take,denominator + whole),fraction(numerator * whole,denominator * take)],
          `先把原來整塊蛋糕當作 1。現在要取的是「剩下那塊」的 ${take}/${whole}，基準已經縮小，不能仍把整塊當基準。`,
          [['先分剩下的蛋糕', `把剩下的 ${numerator}/${denominator} 再平均分成 ${whole} 份，每份占原整塊的 ${numerator}/${denominator * whole}。`], ['取其中指定份數', `${numerator}/${denominator} × ${take}/${whole} = ${answer}。`]],
          `吃掉的量小於原來剩下的 ${numerator}/${denominator}，因為只取剩下部分的一部分。`, 'trick');
      }
      case 'g5_dec_mul': {
        const price = r(12, 35) / 10, weight = pick([0.4,0.5,0.8]), answer = round(price * weight);
        return make(`某種材料每公斤 ${price} 元，買 ${weight} 公斤，需付多少元？`, `${answer} 元`, [`${round(price + weight)} 元`,`${round(answer * 10)} 元`,`${round(answer / 10)} 元`],
          '畫一條線段表示 1 公斤的價錢。買不到 1 公斤，價錢應是每公斤價格的一部分。',
          [['把小數先當整數算', `${price * 10} × ${weight * 10} = ${round(price * weight * 100)}。`], ['還原兩個十分之一', `兩個因數各縮小為十分之一，乘積要除以 100，所以是 ${answer} 元。`]],
          `${weight} 小於 1，總價 ${answer} 應比每公斤 ${price} 元小，能協助檢查小數點位置。`, 'trick');
      }
      case 'g4_time_calc4':
      case 'g4_time_diff4': {
        const start = r(20, 23), end = r(1, 4), before = 24 - start, elapsed = before + end;
        return make(`夜間工程從晚上 ${start - 12} 時開始，到隔天凌晨 ${end} 時結束，共持續幾小時？`, `${elapsed} 小時`, [`${start - end} 小時`,`${end} 小時`,`${elapsed + 1} 小時`],
          '畫跨過午夜的時間線，先算到午夜 24 時，再算隔天凌晨的部分，不能直接用兩個鐘面數字相減。',
          [['先走到午夜', `晚上 ${start - 12} 時是 ${start} 時，24 − ${start} = ${before} 小時。`], ['加上隔天的部分', `午夜到凌晨 ${end} 時是 ${end} 小時，共 ${before} + ${end} = ${elapsed} 小時。`]],
          '兩段時間接在午夜，沒有重複或漏掉跨日的時間。', 'trick');
      }
      case 'g4_frac_ops': {
        const d = r(5, 9), whole = r(1, 3), n = r(2, d - 2), m = d - n + 1, numerator = (whole + 1) * d + n + m, answer = fraction(numerator,d);
        return make(`紅繩長 ${whole} 又 ${n}/${d} 公尺，藍繩長 1 又 ${m}/${d} 公尺，接起來（不重疊）共長幾公尺？`, `${answer} 公尺`,
          [`${fraction(numerator, d * 2)} 公尺`,`${fraction(numerator - d,d)} 公尺`,`${fraction(numerator + d,d)} 公尺`],
          `先把每條繩子分成整公尺與不足一公尺的部分。兩條繩子的小份都以 1/${d} 公尺作單位。`,
          [['先合併整公尺', `${whole} + 1 = ${whole + 1} 公尺。`], ['再合併分數部分', `${n}/${d} + ${m}/${d} = ${n + m}/${d} = 1 又 1/${d} 公尺，滿 ${d} 份要換成 1 公尺。`], ['最後合起來', `${whole + 1} 公尺加上 1 又 1/${d} 公尺，是 ${whole + 2} 又 1/${d} 公尺，也就是 ${answer} 公尺。`]],
          '整數部分與分數部分都算到了，分母代表同樣的份量，合併後仍不改變分母。', 'trick');
      }
      case 'g1_compare_len': {
        return make('把紅繩和藍繩的一端對齊，紅繩的另一端比藍繩伸得更遠。哪一條比較長？', '紅繩', ['藍繩','一樣長','無法比較'],
          '先檢查兩條繩子是不是拉直，而且從同一個位置開始。對齊一端後才能直接比較另一端。',
          [['先對齊起點', '把紅繩和藍繩的左端放在一起，不讓任何一條向前或向後移。', '紅繩：━━━━━━━━\n藍繩：━━━━━'], ['再看另一端', '紅繩伸得比較遠，所以紅繩比較長，不用從繩子的顏色來猜。']],
          '兩條繩子起點相同，另一端伸得更遠的比較長。');
      }
      default:
        return null;
    }
  }
};

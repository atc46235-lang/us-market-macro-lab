(() => {
  "use strict";

  // Columns in DATA:
  // [0:date, 1:spy, 2:qqq, 3:hyg, 4:irx, 5:tnx, 6:vix, 7:vr, 8:dxy, 9:gld, 10:rsp, 11:oil]

  const ERAS = {
    all: {
      short: "20年全貌",
      badge: "20 年宏觀全貌",
      badgeClass: "status-amber",
      title: "拉長 20 年，睇穿美股所有大跌嘅底層邏輯",
      period: "2007-04 至最新",
      start: null,
      end: null,
      desc: "由 2007 年至今經歷咗金融海嘯、歐債、縮表、疫情、暴力加息同高息震盪。把「股市＋息口＋債市＋恐慌＋資金輪動」放喺同一個 16:9 畫面，每次大跌係真熊定洗倉一目了然。",
      lesson: "用法：可以跟右邊「6 堂底層課」一步步學，亦可以切去「自由時期對比」自揀任何兩個時代比較。"
    },
    "2008": {
      short: "08 海嘯",
      badge: "🔴 衰退型真大熊",
      badgeClass: "status-red",
      title: "2008 金融海嘯：信貸爆煲，減息到零都照跌",
      period: "2007-10 至 2009-03",
      start: "2007-10-01",
      end: "2009-03-31",
      desc: "典型「經濟衰退＋銀行信貸危機」熊市。聯儲局把短債息由 3.9% 急劈至 0.1%，但企業債 HYG 照樣大崩逾 40%，VIX 飆上 79（倒掛 1.43x），股市跌逾一半，花超過 5 年先返前頂。",
      lesson: "底層邏輯：減息唔一定即時止跌——如果係信貸爆煲（HYG 狂跌），必須等企業債止跌企穩先係大底。"
    },
    "2011": {
      short: "11 歐債",
      badge: "🟡 宏觀恐慌回調",
      badgeClass: "status-amber",
      title: "2011 歐債危機＋美債降評：零息環境急插洗倉",
      period: "2011-04 至 2011-10",
      start: "2011-04-25",
      end: "2011-10-15",
      desc: "美國被降評加上歐債危機爆發，股市 5 個月回調約 17%，VIX 升上 43（倒掛 1.14x）。但短債息近零、10 年債息由 3.3% 急跌至 2.2% 反而紓緩估值壓力，最終未演變成衰退大熊。",
      lesson: "底層邏輯：新聞睇落天塌落嚟，但如果聯儲局維持寬鬆＋長債息向下，大跌通常幾個月內消化完畢。"
    },
    "2018": {
      short: "18 縮表",
      badge: "🟡 加息尾聲急插",
      badgeClass: "status-amber",
      title: "2018 Q4 加息縮表急插：鮑威爾一轉鴿即 V 彈",
      period: "2018-09 至 2019-01",
      start: "2018-09-15",
      end: "2019-01-15",
      desc: "聯儲局連續加息兼縮表，短債息升至 2.4%、10 年息抽上 3.2%，美股 Q4 急跌近 18%，VIX 倒掛 1.15x。但 HYG 只回調約 7%，2019 年初一改口「暫停加息」，股市即刻單邊收復失地。",
      lesson: "底層邏輯：政策緊縮引起嘅跌市，轉捩點唔係業績，而係聯儲局口風轉變＋10 年債息見頂。"
    },
    "2020": {
      short: "20 疫情",
      badge: "🟠 突發流動性休克",
      badgeClass: "status-orange",
      title: "2020 疫情閃崩：一個月暴跌 32%，無限放水極速 V 彈",
      period: "2020-02 至 2020-05",
      start: "2020-02-10",
      end: "2020-05-15",
      desc: "全球封城引發美元流動性恐慌，股債一度齊插（HYG 急跌 21%、VIX 飆上 66 倒掛 1.34x）。但聯儲局 2 星期內緊急減息至零兼出手托企業債，HYG 即時彈起，半年內已經重創歷史新高。",
      lesson: "底層邏輯：突發黑天鵝睇兩件事——央行放水速度，同埋 HYG 企業債幾時止血。"
    },
    "2022": {
      short: "22 熊市",
      badge: "🔴 通脹加息型熊市",
      badgeClass: "status-red",
      title: "2022 暴力加息熊市：油價通脹迫加息，股債雙殺 10 個月",
      period: "2022-01 至 2022-11",
      start: "2022-01-01",
      end: "2022-11-15",
      desc: "高通脹（油價飆破 $110）迫使聯儲局一年內把短債息由 0.1% 狂加去 4.1%，10 年債息飆上 4.2%；企業債 HYG 同步跌 17%。結果 SPY 跌逾 23%、QQQ 跌逾 33%，花約兩年先重返前頂。",
      lesson: "底層邏輯：短債息直線抽升 ＋ HYG 同步破底 ＝ 真加息熊市，一定要留住彈藥慢手分批。"
    },
    "2023": {
      short: "23 高息",
      badge: "🟡 停加息後高息回調",
      badgeClass: "status-amber",
      title: "2023 秋高息回調：10 年息抽近 5%，但加息見頂即反攻",
      period: "2023-07 至 2023-11",
      start: "2023-07-20",
      end: "2023-11-20",
      desc: "10 年債息由 3.8% 抽上 4.9%，股市回調約 10%。但短債息穩喺 5.3% 唔再升（確認停加息），HYG 只微跌 4.6%、VIX 甚至冇倒掛。10 月尾長債息一掉頭，股市即時爆發大升浪。",
      lesson: "底層邏輯：唔使等減息——只要「停加息 ＋ 10 年債息見頂 ＋ 債市硬淨」，就係極佳換馬窗口。"
    },
    "2025": {
      short: "25 洗倉",
      badge: "🟢 恐慌洗倉經典底",
      badgeClass: "status-green",
      title: "2025 關稅急插：VIX 狂飆倒掛 1.23x，但企業債完全冇爆",
      period: "2025-02 至 2025-05",
      start: "2025-02-15",
      end: "2025-05-25",
      desc: "關稅恐慌令股市急插近 16%，VIX 飆上 45、倒掛高達 1.23x（圖③超高紅柱）。但企業債 HYG 只微跌 4.2% 就企穩，息口亦無失控——證明係純情緒洗倉，恐慌一退即創新高。",
      lesson: "底層邏輯：「VIX 極端倒掛 ＋ HYG 企得穩」係長線執平貨勝率最高嘅黃金形態。"
    },
    "2026now": {
      short: "26 現況",
      badge: "🟡 高息震盪觀察",
      badgeClass: "status-amber",
      title: "2026 年底現況：高息壓估值，但債市暫未見 2022 式崩盤",
      period: "2026-10 至今",
      start: "2026-10-01",
      end: "2099-12-31",
      desc: "聯儲局重啟加息推高短債息至 4.28%、10 年債息企近 5%，11 月中曾出現 VIX 倒掛 (1.16x) 洗倉低位。但對照 2008 或 2022，企業債 HYG 至今只跌不足 2%，仍屬高息壓估值震盪，未見系統性信貸危機。",
      lesson: "底層邏輯：守好長線核心倉 ＋ 短債繼續收 4%+ 息，緊盯 10 年息幾時回落同 HYG 會否跌穿橫行區。"
    }
  };

  // 6 Guided Interactive Lessons (auto-configures all 3 charts + era comparison!)
  const LESSONS = [
    {
      title: "第 1 課｜點解長線唔怕跌？睇「高位回撤」同「返家鄉時間」",
      pair: "對照：08 海嘯 vs 22 熊市",
      range: "20y",
      p1: "drawdown",
      p2: "rates",
      p3: "bond",
      a: "2008",
      b: "2022",
      body: "散戶最驚跌市，係因為淨係望住近幾日紅字。把圖①切去「高位回撤 %」拉長 20 年睇：普通 -10% 調整幾乎年年都有，連 2008 (-56%) 同 2022 (-23%) 呢啲世紀大熊，最後全部都升返上 0% 創新高。",
      watch: "👀 望左邊圖①：留意條 -10%（普通回調）同 -20%（熊市）虛線。每次跌穿 -20% 後幾耐爬返上 0%？下面對比表幫你計埋「返家鄉時間」。",
      action: "🎯 長線啟示：買 S&P 500／納指唔使估最低點，最緊要唔好喺跌到 -15%～-25% 嗰陣被恐懼嚇到清倉，反而要靠短債現金捱過返家鄉期。"
    },
    {
      title: "第 2 課｜真熊市 vs 假跌洗倉：大戶必睇 HYG 企業債",
      pair: "對照：22 熊市 vs 25 洗倉",
      range: "10y",
      p1: "price",
      p2: "rates",
      p3: "bond",
      a: "2022",
      b: "2025",
      body: "點分一次大跌係「跌足一年嘅真熊市」，定「幾星期就 V 彈嘅洗倉」？核心唔係睇新聞有幾恐怖，而係睇圖③綠線 HYG 企業債——債市大戶借錢畀企業，如果企業真係會執笠，債市一定第一時間大跌。",
      watch: "👀 望左邊圖③：綠線係 HYG 實際價，藍虛線係撇除加息影響嘅「HYG/美債淨化線」。如果淨化線企得穩（例如 2025 同 2026），就證明 HYG 下跌大部分係加息數學，唔係企業集體爆雷！亦可以撳「純信用 HYG/美債」獨立放大睇。",
      action: "🎯 長線啟示：見到股市急插但 HYG 同淨化信用線企得穩，多數係情緒洗倉；如果兩條線同步破底，先要進入防守模式慢慢等。"
    },
    {
      title: "第 3 課｜聯儲局息口四季：點解短債係最佳「等車位」",
      pair: "對照：18 縮表 vs 23 高息",
      range: "10y",
      p1: "price",
      p2: "rates",
      p3: "bond",
      a: "2018",
      b: "2023",
      body: "息口係股市嘅「地心吸力」。圖②黃色虛線（3 個月短債息）直接反映聯儲局政策，青綠色實線（10 年債息）就壓住科技股估值。歷史證明：股市唔會等到減息先升，只要聯儲局「停加息」＋10 年息見頂，就會提早轉彎！",
      watch: "👀 望左邊圖②：睇 2018 尾同 2023 秋——當時短債息已經橫行唔再升，一等到 10 年債息回落，圖①股市即刻起飛。",
      action: "🎯 長線啟示：喺高息震盪期（例如 2023 或 2026），將暫時唔入市嘅錢放喺美國 1–3 個月短債（U03A），一邊安穩收 4%+ 高息，一邊等 10 年息掉頭先轉去股票。"
    },
    {
      title: "第 4 課｜衰退警報：點解「息差倒掛完轉正」先係真危機？",
      pair: "對照：08 海嘯 vs 22 熊市",
      range: "20y",
      p1: "price",
      p2: "spread",
      p3: "bond",
      a: "2008",
      b: "2022",
      body: "財經新聞成日講「債息倒掛（10Y − 3M < 0%）」代表經濟衰退。但好多人中伏：其實倒掛當日股市仲可以升多一年！真正危險係「倒掛結束、曲線急劇重新升返上 0% 以上」嗰一刻——因為代表經濟撐唔住，聯儲局被迫急減短息！",
      watch: "👀 望左邊圖②紅色陰影區：睇 2007 年紅區結束轉正之後發生咩事（2008 崩盤），再對比 2023–2024 倒掛結束但 HYG 冇爆，點解美股冇崩。",
      action: "🎯 長線啟示：息差倒掛係「黃燈預警」，唔係「即刻清倉按鈕」；要配合圖③ HYG 企業債睇有冇出現信貸爆煲先作準。"
    },
    {
      title: "第 5 課｜恐慌溫度計：點用 VIX 紅柱捉「洗倉尾聲」",
      pair: "對照：20 疫情 vs 25 洗倉",
      range: "10y",
      p1: "price",
      p2: "macro",
      p3: "bond",
      a: "2020",
      b: "2025",
      body: "平時市場正常，30 日恐慌（VIX）會低過 3 個月恐慌（VIX3M），比值 < 1.0。但當大戶嚇到爭住買即月保險，比值就會衝破 1.0 出現圖③「紅柱倒掛」——歷史上幾乎每次極端紅柱都係短期洗倉高潮。",
      watch: "👀 望左邊圖③紅柱：2020/03（1.34x）同 2025/04（1.23x）都係高聳紅柱；同場順便睇埋圖②油價＋美元，2020 恐慌搶美元（DXY 抽升）但油價暴跌，同 2022 油價飆升推高通脹完全相反。",
      action: "🎯 長線啟示：見到紅柱第一日唔好急住接飛刀，等紅柱見頂回落返 1.0 以下（恐慌退潮）先分批出手，勝率高好多。"
    },
    {
      title: "第 6 課｜資金點換馬？科技 (QQQ) vs 大市 (SPY) 同避險黃金",
      pair: "對照：22 熊市 vs 26 現況",
      range: "10y",
      p1: "price",
      p2: "rates",
      p3: "rotation",
      a: "2022",
      b: "2026now",
      body: "你只揸 S&P 500（CSPX）同納指 100（CNDX），一定要明兩者脾氣。圖③藍線「QQQ / SPY 比值」上升代表資金追科技股；虛線「RSP / SPY」反映大市係得幾隻巨頭升定百花齊放。",
      watch: "👀 望左邊圖③：睇 2022 加息嗰陣，藍線 QQQ/SPY 明顯向下（高息最傷科技股）；但停加息後藍線即重新跑贏大市。你亦可以撳圖③「避險黃金」睇埋 GLD 點樣喺高通脹同動盪期走強。",
      action: "🎯 長線啟示：加息壓估值期，S&P 500 會硬淨過納指；一旦息口見頂轉寬鬆，納指彈性最大——明呢個輪動邏輯，就唔會喺科技股跑輸嗰陣嚇到亂轉倉。"
    },
    {
      title: "第 7 課｜壓力測試：模型幾時會失效？（美債信用・油價・滯脹）",
      pair: "對照：22 俄烏油價熊 vs 26 現況",
      range: "20y",
      p1: "price",
      p2: "macro",
      p3: "gold",
      a: "2022",
      b: "2026now",
      body: "任何 20 年模型都有盲區！過去 20 年嘅大前提係「美債仲係全球最信任嘅避風港」。真係可以推翻舊邏輯嘅只有三個劇本：① 債主罷買美債（唔係違約，係 10Y 債息飆去 6%+ 壓唔落）、② 戰爭／油價長企高位引發「滯脹」（衰退＋高通脹令聯儲局救唔到市）、③ 類似 2000 科網極端泡沫爆破。",
      watch: "👀 望左邊圖②「油價＋美元」同圖③「黃金 GLD」：正常危機係「搶美元 DXY 升 ＋ 搶美債 10Y 息跌」；如果將來見到「美元大跌 ＋ 10Y 債息狂升 ＋ 油價長高 ＋ 黃金暴衝」同時出現，就係美債信用／滯脹嘅終極紅燈！",
      action: "🎯 防爆自保：唔買長年期美債（防債價大插），保留 1–3 個月短債（U03A）收息抗波動，配合 S&P 500（企業有定價權抗通脹），係對抗未知黑天鵝最實際嘅底層防守。"
    }
  ];

  let payload = null;
  let DATA = [];
  let smaSpy = [];
  let smaQqq = [];
  let ddSpy = [];
  let ddQqq = [];

  let rangeMode = "20y"; // "20y" | "10y" | "5y" | "zoom"
  let eqMode = "spy";    // "spy" | "qqq"
  let logScale = true;
  let showSma = true;

  let p1Mode = "drawdown"; // "price" | "drawdown"
  let p2Mode = "rates";    // "rates" | "spread" | "macro"
  let p3Mode = "bond";     // "bond" | "rotation" | "gold"

  let sidebarTab = "lessons"; // "lessons" | "compare"
  let currentLesson = 0;

  let eraA = "2008";
  let eraB = "2022";
  let hoverIdx = null;
  let pinnedIdx = null;

  const c1 = document.getElementById("c1");
  const c2 = document.getElementById("c2");
  const c3 = document.getElementById("c3");
  const w1 = document.getElementById("wrap-1");
  const w2 = document.getElementById("wrap-2");
  const w3 = document.getElementById("wrap-3");

  function cssVar(name, fb) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fb;
  }

  function computeSma(arr, period) {
    const out = new Array(arr.length).fill(null);
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
      if (i >= period) sum -= arr[i - period];
      if (i >= period - 1) out[i] = sum / period;
    }
    return out;
  }

  function computeDrawdown(arr) {
    const out = new Array(arr.length).fill(0);
    let peak = -Infinity;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > peak) peak = arr[i];
      out[i] = peak > 0 ? ((arr[i] - peak) / peak) * 100 : 0;
    }
    return out;
  }

  function evalTrafficLight(hygDrop12w, rateHikeJump, tnx, vr) {
    if (hygDrop12w <= -6.0) return { label: "🔴 債市大跌・高度防守", cls: "status-red" };
    if (vr >= 1.0) return { label: "🟠 恐慌倒掛・洗倉觀察", cls: "status-orange" };
    if (rateHikeJump >= 0.4 || tnx >= 4.7) return { label: "🟡 高息壓力・按兵不動", cls: "status-amber" };
    return { label: "🟢 債市平穩・環境偏穩", cls: "status-green" };
  }

  function setStatusBadge(el, label, cls) {
    el.textContent = label;
    el.className = "status-badge " + cls;
  }

  function idxRangeForEra(key) {
    const c = ERAS[key];
    if (!c || !c.start || !DATA.length) return null;
    let s = DATA.findIndex((r) => r[0] >= c.start);
    let e = DATA.length - 1;
    for (let i = DATA.length - 1; i >= 0; i--) {
      if (DATA[i][0] <= c.end) {
        e = i;
        break;
      }
    }
    if (s < 0) s = 0;
    if (e < s) e = DATA.length - 1;
    return [s, e];
  }

  function calcEraStats(key) {
    if (!key || key === "none" || key === "all" || !DATA.length) return null;
    const rng = idxRangeForEra(key);
    if (!rng) return null;
    const [startIdx, endIdx] = rng;
    const sub = DATA.slice(startIdx, endIdx + 1);
    if (!sub.length) return null;

    const eqCol = eqMode === "spy" ? 1 : 2;
    let eqHi = -Infinity;
    let eqHiLocalIdx = 0;
    let eqMaxDd = 0;
    let peakGlobalIdx = startIdx;
    let troughGlobalIdx = startIdx;
    let peakValForMaxDd = sub[0][eqCol];

    let hygHi = -Infinity;
    let hygMaxDd = 0;
    let creditHi = -Infinity;
    let creditMaxDd = 0;
    let vixMax = 0;
    let vrMax = 0;
    let oilMax = 0;

    for (let k = 0; k < sub.length; k++) {
      const r = sub[k];
      if (r[eqCol] > eqHi) {
        eqHi = r[eqCol];
        eqHiLocalIdx = k;
      }
      const dd = ((r[eqCol] - eqHi) / eqHi) * 100;
      if (dd < eqMaxDd) {
        eqMaxDd = dd;
        peakGlobalIdx = startIdx + eqHiLocalIdx;
        troughGlobalIdx = startIdx + k;
        peakValForMaxDd = eqHi;
      }

      if (r[3] > hygHi) hygHi = r[3];
      const hdd = ((r[3] - hygHi) / hygHi) * 100;
      if (hdd < hygMaxDd) hygMaxDd = hdd;

      const iei = r[12] || 1;
      const cr = r[3] / iei;
      if (cr > creditHi) creditHi = cr;
      const cdd = ((cr - creditHi) / creditHi) * 100;
      if (cdd < creditMaxDd) creditMaxDd = cdd;

      if (r[6] > vixMax) vixMax = r[6];
      if (r[7] > vrMax) vrMax = r[7];
      if (r[11] > oilMax) oilMax = r[11];
    }

    // Recovery time: weeks from peakGlobalIdx until price regains peakValForMaxDd after trough
    let recoveryTxt = "未返頂";
    for (let j = troughGlobalIdx + 1; j < DATA.length; j++) {
      if (DATA[j][eqCol] >= peakValForMaxDd) {
        const recMonths = Math.max(1, Math.round((j - peakGlobalIdx) / 4.33));
        recoveryTxt = recMonths >= 24 ? `約 ${(recMonths / 12).toFixed(1)} 年` : `約 ${recMonths} 個月`;
        break;
      }
    }

    const gldStart = sub[0][9];
    const gldEnd = sub[sub.length - 1][9];
    const gldPct = gldStart > 0 ? ((gldEnd - gldStart) / gldStart) * 100 : 0;

    const months = Math.max(1, Math.round((sub.length / 4.33) * 10) / 10);
    return {
      short: ERAS[key].short,
      eqMaxDd,
      hygMaxDd,
      creditMaxDd,
      irxStart: sub[0][4],
      irxEnd: sub[sub.length - 1][4],
      tnxStart: sub[0][5],
      tnxEnd: sub[sub.length - 1][5],
      vixMax,
      vrMax,
      oilMax,
      dxyStart: sub[0][8],
      dxyEnd: sub[sub.length - 1][8],
      gldEnd,
      gldPct,
      months,
      recoveryTxt
    };
  }

  function getViewWindow() {
    if (!DATA.length) return [0, 0];
    const lastIdx = DATA.length - 1;
    if (rangeMode === "zoom" && eraA !== "all") {
      const hl = idxRangeForEra(eraA);
      if (hl) return [Math.max(0, hl[0] - 4), Math.min(lastIdx, hl[1] + 4)];
    }
    if (rangeMode === "5y") return [Math.max(0, lastIdx - 260), lastIdx];
    if (rangeMode === "10y") return [Math.max(0, lastIdx - 520), lastIdx];
    return [0, lastIdx];
  }

  function ensureRangeCovers(keys) {
    if (!DATA.length || rangeMode === "zoom") return;
    const [vStart] = getViewWindow();
    let earliestNeeded = DATA.length - 1;
    for (const k of keys) {
      const r = idxRangeForEra(k);
      if (r && r[0] < earliestNeeded) earliestNeeded = r[0];
    }
    if (earliestNeeded < vStart) {
      const lastIdx = DATA.length - 1;
      setRangeMode(earliestNeeded >= lastIdx - 520 ? "10y" : "20y", false);
    }
  }

  function setRangeMode(mode, shouldDraw = true) {
    if (mode === "zoom" && eraA === "all") return;
    rangeMode = mode;
    document.querySelectorAll("[data-range]").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-range") === rangeMode);
    });
    pinnedIdx = null;
    hoverIdx = null;
    if (shouldDraw) drawAll();
  }

  function syncMiniButtons() {
    document.querySelectorAll("[data-p1]").forEach((b) =>
      b.classList.toggle("is-active", b.getAttribute("data-p1") === p1Mode)
    );
    document.querySelectorAll("[data-p2]").forEach((b) =>
      b.classList.toggle("is-active", b.getAttribute("data-p2") === p2Mode)
    );
    document.querySelectorAll("[data-p3]").forEach((b) =>
      b.classList.toggle("is-active", b.getAttribute("data-p3") === p3Mode)
    );

    const eqTag = eqMode === "spy" ? "SPY" : "QQQ";
    const scaleTag = logScale ? "對數" : "線性";
    document.getElementById("p1-title").textContent =
      p1Mode === "price" ? `① ${eqTag} 走勢 (${scaleTag})` : `① ${eqTag} 高位回撤 %`;

    // Legends dynamically match active sub-modes
    const bandLeg =
      (eraA !== "all" ? `<span class="legend-item"><span class="swatch-band-a"></span>A:${ERAS[eraA].short}</span>` : "") +
      (eraB !== "none" && eraB !== eraA ? `<span class="legend-item"><span class="swatch-band-b"></span>B:${ERAS[eraB].short}</span>` : "");

    if (p1Mode === "price") {
      document.getElementById("p1-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-eq)"></span>${eqTag}</span>` +
        (showSma ? `<span class="legend-item"><span class="swatch-line swatch-dashed" style="color:var(--c-sma)"></span>40週線</span>` : "") +
        bandLeg;
    } else {
      document.getElementById("p1-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-panic)"></span>距前頂跌幅</span>` +
        `<span class="legend-item"><span class="swatch-line swatch-dashed" style="color:var(--c-sma)"></span>-10% / -20% 警戒線</span>` +
        bandLeg;
    }

    if (p2Mode === "rates") {
      document.getElementById("p2-title").textContent = "② 利率「地心吸力」";
      document.getElementById("p2-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-10y)"></span>10年債息</span>` +
        `<span class="legend-item"><span class="swatch-line swatch-dashed" style="color:var(--c-3m)"></span>3個月短債息</span>`;
    } else if (p2Mode === "spread") {
      document.getElementById("p2-title").textContent = "② 長短債息差 (10Y − 3M)";
      document.getElementById("p2-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-10y)"></span>10Y−3M 息差</span>` +
        `<span class="legend-item"><span class="swatch-bar"></span>紅區 = 息差倒掛 (&lt;0%)</span>`;
    } else {
      document.getElementById("p2-title").textContent = "② 通脹油價 ＋ 美元強弱";
      document.getElementById("p2-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-3m)"></span>WTI 原油 ($)</span>` +
        `<span class="legend-item"><span class="swatch-line swatch-dashed" style="color:var(--c-10y)"></span>美元指數 DXY</span>`;
    }

    if (p3Mode === "bond") {
      document.getElementById("p3-title").textContent = "③ 大戶照妖鏡（債市＋淨化信用＋恐慌）";
      document.getElementById("p3-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-hyg)"></span>HYG 實際價</span>` +
        `<span class="legend-item"><span class="swatch-line swatch-dashed" style="color:var(--c-eq)"></span>HYG/美債 淨化線</span>` +
        `<span class="legend-item"><span class="swatch-bar"></span>VIX 倒掛 (&gt;1.0)</span>`;
    } else if (p3Mode === "credit") {
      document.getElementById("p3-title").textContent = "③ 純信用利差線 (HYG ÷ 3–7年美債 IEI)";
      document.getElementById("p3-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-eq)"></span>HYG/IEI（撇除加息・越低越驚違約）</span>` +
        `<span class="legend-item"><span class="swatch-bar"></span>VIX 倒掛 (&gt;1.0)</span>`;
    } else if (p3Mode === "rotation") {
      document.getElementById("p3-title").textContent = "③ 資金輪動（相對強弱 = 100 起點）";
      document.getElementById("p3-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-eq)"></span>QQQ/SPY (科技強弱)</span>` +
        `<span class="legend-item"><span class="swatch-line swatch-dashed" style="color:var(--c-hyg)"></span>RSP/SPY (大市寬度)</span>`;
    } else {
      document.getElementById("p3-title").textContent = "③ 避險黃金 (GLD) ＋ 恐慌倒掛";
      document.getElementById("p3-legend").innerHTML =
        `<span class="legend-item"><span class="swatch-line" style="color:var(--c-3m)"></span>黃金 ETF (GLD)</span>` +
        `<span class="legend-item"><span class="swatch-bar"></span>VIX 倒掛 (&gt;1.0)</span>`;
    }
  }

  function renderComparisonTable() {
    const aStats = calcEraStats(eraA);
    const bStats = calcEraStats(eraB);
    const card = document.getElementById("cmp-card");
    const tbody = document.getElementById("cmp-tbody");
    const thA = document.getElementById("th-a");
    const thB = document.getElementById("th-b");
    document.getElementById("cmp-eq-tag").textContent =
      eqMode === "spy" ? "SPY 週線統計" : "QQQ 週線統計";

    if (!aStats && !bStats) {
      card.style.display = "none";
      return;
    }
    card.style.display = "flex";
    thA.textContent = aStats ? `A: ${aStats.short}` : "—";
    thB.textContent = bStats ? `B: ${bStats.short}` : "未選對比";

    const rows = [
      [
        eqMode === "spy" ? "SPY 最大跌幅" : "QQQ 最大跌幅",
        aStats ? `${aStats.eqMaxDd.toFixed(1)}%` : "—",
        bStats ? `${bStats.eqMaxDd.toFixed(1)}%` : "—"
      ],
      [
        "由頂返家鄉時間",
        aStats ? aStats.recoveryTxt : "—",
        bStats ? bStats.recoveryTxt : "—"
      ],
      [
        "HYG 企業債跌幅",
        aStats ? `${aStats.hygMaxDd.toFixed(1)}%` : "—",
        bStats ? `${bStats.hygMaxDd.toFixed(1)}%` : "—"
      ],
      [
        "純信用 (HYG/美債)",
        aStats ? `${aStats.creditMaxDd.toFixed(1)}%` : "—",
        bStats ? `${bStats.creditMaxDd.toFixed(1)}%` : "—"
      ],
      [
        "3M 短債息變化",
        aStats ? `${aStats.irxStart.toFixed(1)}→${aStats.irxEnd.toFixed(1)}%` : "—",
        bStats ? `${bStats.irxStart.toFixed(1)}→${bStats.irxEnd.toFixed(1)}%` : "—"
      ],
      [
        "10Y 長債息變化",
        aStats ? `${aStats.tnxStart.toFixed(1)}→${aStats.tnxEnd.toFixed(1)}%` : "—",
        bStats ? `${bStats.tnxStart.toFixed(1)}→${bStats.tnxEnd.toFixed(1)}%` : "—"
      ],
      [
        "VIX 最高 (倒掛)",
        aStats ? `${aStats.vixMax.toFixed(0)} (${aStats.vrMax.toFixed(2)}x)` : "—",
        bStats ? `${bStats.vixMax.toFixed(0)} (${bStats.vrMax.toFixed(2)}x)` : "—"
      ]
    ];

    if (p2Mode === "macro" || p3Mode === "gold") {
      rows.push(
        [
          "WTI 油價最高",
          aStats ? `$${aStats.oilMax.toFixed(0)}` : "—",
          bStats ? `$${bStats.oilMax.toFixed(0)}` : "—"
        ],
        [
          "美元 DXY 變化",
          aStats ? `${aStats.dxyStart.toFixed(0)}→${aStats.dxyEnd.toFixed(0)}` : "—",
          bStats ? `${bStats.dxyStart.toFixed(0)}→${bStats.dxyEnd.toFixed(0)}` : "—"
        ],
        [
          "黃金 GLD 走勢",
          aStats ? `$${aStats.gldEnd.toFixed(0)} (${aStats.gldPct >= 0 ? "+" : ""}${aStats.gldPct.toFixed(0)}%)` : "—",
          bStats ? `$${bStats.gldEnd.toFixed(0)} (${bStats.gldPct >= 0 ? "+" : ""}${bStats.gldPct.toFixed(0)}%)` : "—"
        ]
      );
    }

    tbody.innerHTML = rows
      .map(([k, va, vb]) => `<tr><td>${k}</td><td>${va}</td><td>${vb}</td></tr>`)
      .join("");
  }

  function updateSidebarContent() {
    // Compare tab insight card
    const c = ERAS[eraA];
    setStatusBadge(document.getElementById("insight-badge"), c.badge, c.badgeClass);
    document.getElementById("insight-period").textContent =
      eraA === "all" && DATA.length
        ? `${DATA[0][0].slice(0, 7)} 至 ${DATA[DATA.length - 1][0].slice(0, 7)}`
        : c.period;
    document.getElementById("insight-title").textContent = c.title;
    document.getElementById("insight-desc").textContent = c.desc;

    const aStats = calcEraStats(eraA);
    const bStats = calcEraStats(eraB);
    let takeaway = c.lesson;
    if (aStats && bStats && eraA !== eraB) {
      const hygGap = Math.abs(aStats.hygMaxDd) - Math.abs(bStats.hygMaxDd);
      const bondComment =
        Math.abs(hygGap) >= 6
          ? hygGap > 0
            ? `${aStats.short} 債市跌得重得多（HYG ${aStats.hygMaxDd.toFixed(1)}% vs ${bStats.hygMaxDd.toFixed(1)}%），係區分真熊定震盪嘅核心關鍵。`
            : `${bStats.short} 債市跌得更深（HYG ${bStats.hygMaxDd.toFixed(1)}% vs ${aStats.hygMaxDd.toFixed(1)}%），反映兩次風險性質唔同。`
          : `兩段時期 HYG 跌幅接近（${aStats.hygMaxDd.toFixed(1)}% vs ${bStats.hygMaxDd.toFixed(1)}%），再對照圖②息口方向就可以分出走勢節奏。`;
      takeaway = `對比焦點（${aStats.short} vs ${bStats.short}）：${bondComment}`;
    }
    document.getElementById("insight-lesson").textContent = takeaway;

    // Lesson tab card
    const L = LESSONS[currentLesson];
    document.getElementById("lesson-badge").textContent = `第 ${currentLesson + 1} 課 / 共 ${LESSONS.length} 課`;
    document.getElementById("lesson-pair").textContent = L.pair;
    document.getElementById("lesson-title").textContent = L.title;
    document.getElementById("lesson-body").textContent = L.body;
    document.getElementById("lesson-watch").textContent = L.watch;
    document.getElementById("lesson-action").textContent = L.action;
    document.getElementById("btn-prev-lesson").disabled = currentLesson === 0;
    document.getElementById("btn-next-lesson").disabled = currentLesson === LESSONS.length - 1;
    const lessonVidBtn = document.getElementById("btn-lesson-video");
    if (lessonVidBtn) {
      const epMap = {
        0: ["ep01", "▶ 睇第 1 集詳解片（20年股災史與返家鄉）"],
        1: ["ep02", "▶ 睇第 2 集詳解片（HYG 債市＋淨化信用線）"],
        2: ["ep03", "▶ 睇第 3 集詳解片（息口地心吸力＋短債等車位）"],
        3: ["ep04", "▶ 睇第 4 集詳解片（債息倒掛轉正衰退陷阱）"],
        4: ["ep05", "▶ 睇第 5 集詳解片（VIX 恐慌紅柱三步捉底）"],
        5: ["ep06", "▶ 睇第 6 集詳解片（標普 CSPX vs 納指 CNDX 輪動）"],
        6: ["ep07", "▶ 睇第 7 集詳解片（美債・油價・黃金終極壓力測試）"]
      };
      if (epMap[currentLesson]) {
        lessonVidBtn.hidden = false;
        lessonVidBtn.dataset.ep = epMap[currentLesson][0];
        lessonVidBtn.textContent = epMap[currentLesson][1];
      } else {
        lessonVidBtn.hidden = true;
      }
    }
    document.querySelectorAll(".lesson-btn").forEach((b) =>
      b.classList.toggle("is-active", Number(b.getAttribute("data-lesson")) === currentLesson)
    );

    // Sync Era A/B UI state
    document.querySelectorAll(".era-btn").forEach((b) =>
      b.classList.toggle("is-active", b.getAttribute("data-era") === eraA)
    );
    const selB = document.getElementById("compare-b");
    selB.value = eraB;
    selB.classList.toggle("has-b", eraB !== "none");

    const zoomBtn = document.getElementById("range-zoom");
    zoomBtn.disabled = eraA === "all";
    if (eraA === "all" && rangeMode === "zoom") setRangeMode("20y", false);

    syncMiniButtons();
    renderComparisonTable();
  }

  function updateReadout(idx) {
    if (!DATA.length) return;
    const i = idx != null ? idx : DATA.length - 1;
    const [d, spy, qqq, hyg, irx, tnx, vix, vr, dxy, gld, rsp, oil, iei] = DATA[i];
    const creditRatio = iei ? hyg / iei : 0;
    const isLatest = i === DATA.length - 1;
    const ddArr = eqMode === "spy" ? ddSpy : ddQqq;

    document.getElementById("ro-date").textContent = isLatest ? `${d} (最新)` : `${d} 週`;
    document.getElementById("btn-reset-cursor").hidden = pinnedIdx == null;

    // Metric 1: Equity price or Drawdown
    const k1 = document.getElementById("ro-k1");
    const v1 = document.getElementById("ro-v1");
    const eqLbl = eqMode === "spy" ? "SPY" : "QQQ";
    const eqVal = eqMode === "spy" ? spy : qqq;
    if (p1Mode === "drawdown") {
      k1.textContent = `${eqLbl}回撤`;
      v1.textContent = `${ddArr[i].toFixed(1)}% ($${eqVal.toFixed(0)})`;
      v1.style.color = ddArr[i] <= -15 ? cssVar("--c-panic", "#dc2626") : cssVar("--c-eq", "#1d4ed8");
    } else {
      k1.textContent = "股市";
      v1.textContent = `${eqLbl} $${eqVal.toFixed(1)}`;
      v1.style.color = cssVar("--c-eq", "#1d4ed8");
    }

    // Metric 2: Rates, Spread, or Oil+DXY
    const k2 = document.getElementById("ro-k2");
    const v2 = document.getElementById("ro-v2");
    if (p2Mode === "spread") {
      const sp = tnx - irx;
      k2.textContent = "10Y−3M";
      v2.textContent = `${sp >= 0 ? "+" : ""}${sp.toFixed(2)}%`;
      v2.style.color = sp < 0 ? cssVar("--c-panic", "#dc2626") : cssVar("--c-10y", "#0f766e");
    } else if (p2Mode === "macro") {
      k2.textContent = "油/美匯";
      v2.textContent = `$${oil.toFixed(0)} / ${dxy.toFixed(1)}`;
      v2.style.color = cssVar("--ink", "#16171a");
    } else {
      k2.textContent = "3M/10Y";
      v2.textContent = `${irx.toFixed(2)}% / ${tnx.toFixed(2)}%`;
      v2.style.color = cssVar("--ink", "#16171a");
    }

    // Metric 3: HYG, Credit Spread, Rotation, or Gold
    const k3 = document.getElementById("ro-k3");
    const v3 = document.getElementById("ro-v3");
    if (p3Mode === "credit") {
      k3.textContent = "HYG/美債";
      v3.textContent = `${creditRatio.toFixed(3)} (HYG $${hyg.toFixed(1)})`;
      v3.style.color = cssVar("--c-eq", "#1d4ed8");
    } else if (p3Mode === "rotation") {
      k3.textContent = "QQQ/SPY";
      v3.textContent = `${(qqq / spy).toFixed(2)} · 寬 ${(rsp / spy).toFixed(2)}`;
      v3.style.color = cssVar("--c-eq", "#1d4ed8");
    } else if (p3Mode === "gold") {
      k3.textContent = "黃金GLD";
      v3.textContent = `$${gld.toFixed(1)}`;
      v3.style.color = cssVar("--c-3m", "#d97706");
    } else {
      k3.textContent = "HYG/淨信用";
      v3.textContent = `$${hyg.toFixed(1)} · ${creditRatio.toFixed(3)}`;
      v3.style.color = cssVar("--c-hyg", "#15803d");
    }

    // Metric 4: VIX & Ratio
    const v4 = document.getElementById("ro-v4");
    v4.textContent = `${vix.toFixed(1)} (${vr.toFixed(2)}x${vr >= 1.0 ? "!" : ""})`;
    v4.style.color = vr >= 1.0 ? cssVar("--c-panic", "#dc2626") : cssVar("--ink", "#16171a");

    const prev12Hyg = DATA[Math.max(0, i - 12)][3];
    const hygDrop12w = ((hyg - prev12Hyg) / prev12Hyg) * 100;
    const prev12Irx = DATA[Math.max(0, i - 12)][4];
    const rateHikeJump = irx - prev12Irx;
    const sig = evalTrafficLight(hygDrop12w, rateHikeJump, tnx, vr);
    setStatusBadge(document.getElementById("ro-lamp"), sig.label, sig.cls);
  }

  function prepCanvas(canvas, wrap) {
    const rect = wrap.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(115, Math.floor(rect.height));
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function drawAll() {
    if (!DATA.length) return;

    const ink = cssVar("--ink", "#16171a");
    const muted = cssVar("--ink-muted", "#565a66");
    const border = cssVar("--border", "#dedad0");
    const cEq = cssVar("--c-eq", "#1d4ed8");
    const cEqFill = cssVar("--c-eq-fill", "rgba(29,78,216,0.08)");
    const cSma = cssVar("--c-sma", "#64748b");
    const c10y = cssVar("--c-10y", "#0f766e");
    const c3m = cssVar("--c-3m", "#d97706");
    const cHyg = cssVar("--c-hyg", "#15803d");
    const cPanic = cssVar("--c-panic", "#dc2626");
    const bandA = cssVar("--band-a", "rgba(217,119,6,0.17)");
    const bandABorder = cssVar("--band-a-border", "#d97706");
    const bandB = cssVar("--band-b", "rgba(15,118,110,0.17)");
    const bandBBorder = cssVar("--band-b-border", "#0f766e");

    const [vStart, vEnd] = getViewWindow();
    const count = Math.max(1, vEnd - vStart);
    const padL = 56;
    const padR = 14;
    const padT = 10;
    const padB = 22;

    const hlA = eraA !== "all" ? idxRangeForEra(eraA) : null;
    const hlB = eraB !== "none" ? idxRangeForEra(eraB) : null;
    const activeCursor = hoverIdx != null ? hoverIdx : pinnedIdx;

    function drawBand(ctx, w, xFor, plotH, rng, fill, stroke, tag, showTag) {
      if (!rng) return;
      const hs = Math.max(vStart, rng[0]);
      const he = Math.min(vEnd, rng[1]);
      if (he < hs) return;
      const x1 = xFor(hs);
      const x2 = xFor(he);
      const bw = Math.max(6, x2 - x1);
      ctx.fillStyle = fill;
      ctx.fillRect(x1, padT, bw, plotH);

      ctx.save();
      ctx.fillStyle = stroke;
      ctx.fillRect(x1, padT, bw, 2.5);
      if (showTag) {
        ctx.font = '700 11px "Noto Sans TC", sans-serif';
        ctx.textBaseline = "top";
        const textW = ctx.measureText(tag).width;
        if (x1 + 4 + textW > w - padR - 2) {
          ctx.textAlign = "right";
          ctx.fillText(tag, Math.min(w - padR - 4, Math.max(x2 - 2, padL + textW + 6)), padT + 5);
        } else {
          ctx.textAlign = "left";
          ctx.fillText(tag, x1 + 4, padT + 5);
        }
      }
      ctx.restore();
    }

    function drawCommonBg(ctx, w, h, yTicks, labelFn, showBandTags) {
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const xFor = (globalIdx) => padL + ((globalIdx - vStart) / count) * plotW;

      drawBand(ctx, w, xFor, plotH, hlA, bandA, bandABorder, `A:${ERAS[eraA]?.short || ""}`, showBandTags);
      if (eraB !== eraA) {
        drawBand(ctx, w, xFor, plotH, hlB, bandB, bandBBorder, `B:${ERAS[eraB]?.short || ""}`, showBandTags);
      }

      const fontSize = w < 520 ? 12 : 12.5;
      ctx.font = `600 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      for (const [val, y] of yTicks) {
        const yy = Math.round(y) + 0.5;
        ctx.beginPath();
        ctx.moveTo(padL, yy);
        ctx.lineTo(w - padR, yy);
        ctx.stroke();

        ctx.fillStyle = muted;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText(labelFn(val), padL - 7, yy);
      }

      ctx.fillStyle = muted;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      if (rangeMode !== "zoom") {
        const yearStep = rangeMode === "20y" ? (w < 640 ? 4 : 2) : 1;
        const seenYears = new Set();
        let lastX = -999;
        for (let i = vStart; i <= vEnd; i++) {
          const yrStr = DATA[i][0].slice(0, 4);
          const mo = DATA[i][0].slice(5, 7);
          const yr = Number(yrStr);
          if (!seenYears.has(yrStr) && mo === "01" && yr % yearStep === 0) {
            seenYears.add(yrStr);
            const x = xFor(i);
            if (x >= padL + 16 && x <= w - padR - 16 && x - lastX >= 42) {
              ctx.fillText(yrStr, x, h - padB + 5);
              lastX = x;
            }
          }
        }
      } else {
        const maxTicks = w < 460 ? 4 : 7;
        const step = Math.max(1, Math.floor((vEnd - vStart) / maxTicks));
        let lastX = -999;
        for (let i = vStart; i <= vEnd; i += step) {
          const x = xFor(i);
          if (x - lastX >= 58 && x <= w - padR - 20) {
            if (x < padL + 24) {
              ctx.textAlign = "left";
              ctx.fillText(DATA[i][0].slice(2, 7), padL + 4, h - padB + 5);
              ctx.textAlign = "center";
              lastX = padL + 28;
            } else {
              ctx.fillText(DATA[i][0].slice(2, 7), x, h - padB + 5);
              lastX = x;
            }
          }
        }
      }

      return { xFor, plotW, plotH };
    }

    function drawCursor(ctx, w, h, xFor, dotY, dotColor) {
      if (activeCursor == null || activeCursor < vStart || activeCursor > vEnd) return;
      const x = xFor(activeCursor);
      ctx.save();
      ctx.strokeStyle = muted;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, h - padB);
      ctx.stroke();
      ctx.restore();

      if (dotY != null) {
        ctx.beginPath();
        ctx.arc(x, dotY, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
    }

    // ==================== PANEL 1: Price OR Drawdown % ====================
    {
      const { ctx, w, h } = prepCanvas(c1, w1);
      const col = eqMode === "spy" ? 1 : 2;
      const plotH = h - padT - padB;

      if (p1Mode === "price") {
        const smaArr = eqMode === "spy" ? smaSpy : smaQqq;
        let minV = Infinity;
        let maxV = -Infinity;
        for (let i = vStart; i <= vEnd; i++) {
          const v = DATA[i][col];
          if (v < minV) minV = v;
          if (v > maxV) maxV = v;
          if (showSma && smaArr[i] != null) {
            if (smaArr[i] < minV) minV = smaArr[i];
            if (smaArr[i] > maxV) maxV = smaArr[i];
          }
        }
        if (logScale) {
          minV = Math.max(1, minV * 0.9);
          maxV = maxV * 1.08;
        } else {
          const span = Math.max(10, maxV - minV);
          minV = Math.max(0, minV - span * 0.08);
          maxV += span * 0.08;
        }

        const yFor = logScale
          ? (v) => padT + plotH - ((Math.log(Math.max(1, v)) - Math.log(minV)) / (Math.log(maxV) - Math.log(minV))) * plotH
          : (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;

        const tickFracs = h >= 200 ? [0, 0.33, 0.67, 1] : [0, 0.5, 1];
        const ticks = tickFracs.map((t) => {
          const v = logScale
            ? Math.exp(Math.log(minV) + (Math.log(maxV) - Math.log(minV)) * t)
            : minV + (maxV - minV) * t;
          return [v, yFor(v)];
        });
        const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => "$" + Math.round(v), true);

        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][col]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(xFor(vEnd), padT + plotH);
        ctx.lineTo(xFor(vStart), padT + plotH);
        ctx.closePath();
        ctx.fillStyle = cEqFill;
        ctx.fill();

        if (showSma) {
          ctx.save();
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          let started = false;
          for (let i = vStart; i <= vEnd; i++) {
            if (smaArr[i] == null) continue;
            const x = xFor(i);
            const y = yFor(smaArr[i]);
            if (!started) {
              ctx.moveTo(x, y);
              started = true;
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.strokeStyle = cSma;
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();
        }

        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][col]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cEq;
        ctx.lineWidth = 2.1;
        ctx.lineJoin = "round";
        ctx.stroke();

        drawCursor(ctx, w, h, xFor, activeCursor != null ? yFor(DATA[activeCursor][col]) : null, cEq);
      } else {
        // Drawdown % from peak
        const ddArr = eqMode === "spy" ? ddSpy : ddQqq;
        let minDd = -25;
        for (let i = vStart; i <= vEnd; i++) {
          if (ddArr[i] < minDd) minDd = ddArr[i];
        }
        minDd = Math.floor(minDd / 10) * 10 - 4;
        const maxDd = 2;
        const yFor = (v) => padT + plotH - ((v - minDd) / (maxDd - minDd)) * plotH;

        const tickVals = minDd <= -45 ? [0, -20, -40, -60] : minDd <= -30 ? [0, -10, -20, -35] : [0, -10, -20, -30];
        const ticks = tickVals.filter((v) => v >= minDd).map((v) => [v, yFor(v)]);
        const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => v + "%", true);

        // -10% and -20% dashed reference lines
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = cSma;
        ctx.lineWidth = 1.2;
        for (const lv of [-10, -20]) {
          if (lv > minDd) {
            const yy = Math.round(yFor(lv)) + 0.5;
            ctx.beginPath();
            ctx.moveTo(padL, yy);
            ctx.lineTo(w - padR, yy);
            ctx.stroke();
          }
        }
        ctx.restore();

        // Filled drawdown area down from 0%
        const y0 = yFor(0);
        ctx.beginPath();
        ctx.moveTo(xFor(vStart), y0);
        for (let i = vStart; i <= vEnd; i++) {
          ctx.lineTo(xFor(i), yFor(ddArr[i]));
        }
        ctx.lineTo(xFor(vEnd), y0);
        ctx.closePath();
        ctx.fillStyle = cPanic;
        ctx.globalAlpha = 0.16;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(ddArr[i]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cPanic;
        ctx.lineWidth = 2.0;
        ctx.lineJoin = "round";
        ctx.stroke();

        drawCursor(ctx, w, h, xFor, activeCursor != null ? yFor(ddArr[activeCursor]) : null, cPanic);
      }
    }

    // ==================== PANEL 2: Rates OR Yield Spread OR Oil+DXY ====================
    {
      const { ctx, w, h } = prepCanvas(c2, w2);
      const plotH = h - padT - padB;

      if (p2Mode === "rates") {
        const minV = 0;
        const maxV = 6.0;
        const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
        const ticks = [0, 3, 6].map((v) => [v, yFor(v)]);
        const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => v.toFixed(0) + "%", false);

        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][5]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c10y;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][4]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c3m;
        ctx.lineWidth = 2.0;
        ctx.stroke();
        ctx.restore();

        drawCursor(ctx, w, h, xFor, activeCursor != null ? yFor(DATA[activeCursor][5]) : null, c10y);
      } else if (p2Mode === "spread") {
        // 10Y - 3M Yield Curve Spread with red shaded inversion zones (< 0%)
        const minV = -2.2;
        const maxV = 4.2;
        const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
        const ticks = [-2, 0, 2, 4].map((v) => [v, yFor(v)]);
        const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => (v > 0 ? "+" : "") + v + "%", false);

        const yZero = yFor(0);
        // Zero axis emphasis
        ctx.save();
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(padL, yZero);
        ctx.lineTo(w - padR, yZero);
        ctx.stroke();
        ctx.restore();

        // Shade below 0% in crimson
        ctx.save();
        ctx.beginPath();
        ctx.rect(padL, yZero, w - padL - padR, padT + plotH - yZero);
        ctx.clip();
        ctx.beginPath();
        ctx.moveTo(xFor(vStart), yZero);
        for (let i = vStart; i <= vEnd; i++) {
          ctx.lineTo(xFor(i), yFor(DATA[i][5] - DATA[i][4]));
        }
        ctx.lineTo(xFor(vEnd), yZero);
        ctx.closePath();
        ctx.fillStyle = cPanic;
        ctx.globalAlpha = 0.34;
        ctx.fill();
        ctx.restore();

        // Spread curve
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][5] - DATA[i][4]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c10y;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        const curSp = activeCursor != null ? DATA[activeCursor][5] - DATA[activeCursor][4] : null;
        drawCursor(ctx, w, h, xFor, curSp != null ? yFor(curSp) : null, curSp != null && curSp < 0 ? cPanic : c10y);
      } else {
        // WTI Oil ($) + DXY Dollar Index (shared 20-145 numeric range)
        let minV = Infinity;
        let maxV = -Infinity;
        for (let i = vStart; i <= vEnd; i++) {
          const oil = DATA[i][11];
          const dxy = DATA[i][8];
          if (oil < minV) minV = oil;
          if (oil > maxV) maxV = oil;
          if (dxy < minV) minV = dxy;
          if (dxy > maxV) maxV = dxy;
        }
        minV = Math.max(0, Math.floor((minV - 8) / 10) * 10);
        maxV = Math.ceil((maxV + 8) / 10) * 10;
        const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
        const ticks = [0, 0.5, 1].map((t) => {
          const v = minV + (maxV - minV) * t;
          return [v, yFor(v)];
        });
        const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => Math.round(v), false);

        // Oil solid amber
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][11]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c3m;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        // DXY dashed teal
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][8]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c10y;
        ctx.lineWidth = 2.0;
        ctx.stroke();
        ctx.restore();

        drawCursor(ctx, w, h, xFor, activeCursor != null ? yFor(DATA[activeCursor][11]) : null, c3m);
      }
    }

    // ==================== PANEL 3: Bond+Credit+VIX OR Credit OR Rotation OR Gold ====================
    {
      const { ctx, w, h } = prepCanvas(c3, w3);
      const plotH = h - padT - padB;

      if (p3Mode === "bond") {
        // Compute scaled HYG/IEI purified line aligned to HYG[vStart] at left edge of current view
        const baseRatio = DATA[vStart][12] ? DATA[vStart][3] / DATA[vStart][12] : 1;
        const baseHyg = DATA[vStart][3];
        const pureScaled = [];
        let minV = Infinity;
        let maxV = -Infinity;
        for (let i = vStart; i <= vEnd; i++) {
          const v = DATA[i][3];
          const cr = DATA[i][12] ? DATA[i][3] / DATA[i][12] : baseRatio;
          const ps = (cr / baseRatio) * baseHyg;
          pureScaled.push(ps);
          if (v < minV) minV = v;
          if (v > maxV) maxV = v;
          if (ps < minV) minV = ps;
          if (ps > maxV) maxV = ps;
        }
        minV = Math.floor(minV - 2);
        maxV = Math.ceil(maxV + 2);
        const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
        const ticks = [0, 0.5, 1].map((t) => {
          const v = minV + (maxV - minV) * t;
          return [v, yFor(v)];
        });
        const { xFor, plotW } = drawCommonBg(ctx, w, h, ticks, (v) => "$" + Math.round(v), false);

        const barW = Math.max(2, Math.min(10, (plotW / Math.max(1, count)) * 0.85));
        for (let i = vStart; i <= vEnd; i++) {
          const vr = DATA[i][7];
          if (vr >= 1.0) {
            const intensity = Math.min(1, (vr - 0.98) / 0.36);
            const bh = Math.max(10, intensity * plotH * 0.86);
            ctx.fillStyle = cPanic;
            ctx.globalAlpha = 0.58;
            ctx.fillRect(xFor(i) - barW / 2, padT + plotH - bh, barW, bh);
            ctx.globalAlpha = 1;
          }
        }

        // Purified HYG/IEI dashed blue line (strips out Treasury interest-rate math!)
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(pureScaled[i - vStart]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cEq;
        ctx.lineWidth = 1.9;
        ctx.stroke();
        ctx.restore();

        // Actual HYG emerald line
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][3]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cHyg;
        ctx.lineWidth = 2.1;
        ctx.stroke();

        drawCursor(ctx, w, h, xFor, activeCursor != null ? yFor(DATA[activeCursor][3]) : null, cHyg);
      } else if (p3Mode === "credit") {
        // Dedicated Pure Credit Spread Proxy: HYG / IEI (3-7Y US Treasury)
        const ratios = [];
        let minV = Infinity;
        let maxV = -Infinity;
        for (let i = vStart; i <= vEnd; i++) {
          const r = DATA[i][12] ? DATA[i][3] / DATA[i][12] : 0.65;
          ratios.push(r);
          if (r < minV) minV = r;
          if (r > maxV) maxV = r;
        }
        const span = Math.max(0.06, maxV - minV);
        minV = Math.max(0.3, minV - span * 0.1);
        maxV = maxV + span * 0.1;
        const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
        const ticks = [0, 0.5, 1].map((t) => {
          const v = minV + (maxV - minV) * t;
          return [v, yFor(v)];
        });
        const { xFor, plotW } = drawCommonBg(ctx, w, h, ticks, (v) => v.toFixed(2), false);

        const barW = Math.max(2, Math.min(10, (plotW / Math.max(1, count)) * 0.85));
        for (let i = vStart; i <= vEnd; i++) {
          const vr = DATA[i][7];
          if (vr >= 1.0) {
            const intensity = Math.min(1, (vr - 0.98) / 0.36);
            const bh = Math.max(10, intensity * plotH * 0.84);
            ctx.fillStyle = cPanic;
            ctx.globalAlpha = 0.52;
            ctx.fillRect(xFor(i) - barW / 2, padT + plotH - bh, barW, bh);
            ctx.globalAlpha = 1;
          }
        }

        // Subtle area fill under credit ratio
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(ratios[i - vStart]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(xFor(vEnd), padT + plotH);
        ctx.lineTo(xFor(vStart), padT + plotH);
        ctx.closePath();
        ctx.fillStyle = cEqFill;
        ctx.fill();

        // Main HYG / IEI curve
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(ratios[i - vStart]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cEq;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        const dotY =
          activeCursor != null && activeCursor >= vStart && activeCursor <= vEnd
            ? yFor(ratios[activeCursor - vStart])
            : null;
        drawCursor(ctx, w, h, xFor, dotY, cEq);
      } else if (p3Mode === "rotation") {
        // Normalized QQQ/SPY & RSP/SPY indexed to 100 at vStart
        const baseQ = DATA[vStart][2] / DATA[vStart][1];
        const baseR = DATA[vStart][10] / DATA[vStart][1];
        const qSeries = [];
        const rSeries = [];
        let minV = Infinity;
        let maxV = -Infinity;
        for (let i = vStart; i <= vEnd; i++) {
          const qv = ((DATA[i][2] / DATA[i][1]) / baseQ) * 100;
          const rv = ((DATA[i][10] / DATA[i][1]) / baseR) * 100;
          qSeries.push(qv);
          rSeries.push(rv);
          if (qv < minV) minV = qv;
          if (qv > maxV) maxV = qv;
          if (rv < minV) minV = rv;
          if (rv > maxV) maxV = rv;
        }
        const span = Math.max(15, maxV - minV);
        minV = Math.max(40, Math.floor(minV - span * 0.08));
        maxV = Math.ceil(maxV + span * 0.08);
        const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
        const ticks = [0, 0.5, 1].map((t) => {
          const v = minV + (maxV - minV) * t;
          return [v, yFor(v)];
        });
        const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => Math.round(v), false);

        // Baseline 100
        if (100 >= minV && 100 <= maxV) {
          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = muted;
          ctx.lineWidth = 1;
          const y100 = Math.round(yFor(100)) + 0.5;
          ctx.beginPath();
          ctx.moveTo(padL, y100);
          ctx.lineTo(w - padR, y100);
          ctx.stroke();
          ctx.restore();
        }

        // QQQ/SPY solid blue
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(qSeries[i - vStart]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cEq;
        ctx.lineWidth = 2.1;
        ctx.stroke();

        // RSP/SPY dashed emerald
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(rSeries[i - vStart]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cHyg;
        ctx.lineWidth = 2.0;
        ctx.stroke();
        ctx.restore();

        const dotY = activeCursor != null && activeCursor >= vStart && activeCursor <= vEnd
          ? yFor(qSeries[activeCursor - vStart])
          : null;
        drawCursor(ctx, w, h, xFor, dotY, cEq);
      } else {
        // Gold ETF (GLD) + VIX inversion panic bars
        let minV = Infinity;
        let maxV = -Infinity;
        for (let i = vStart; i <= vEnd; i++) {
          const v = DATA[i][9];
          if (v < minV) minV = v;
          if (v > maxV) maxV = v;
        }
        minV = Math.max(0, Math.floor(minV * 0.92));
        maxV = Math.ceil(maxV * 1.06);
        const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
        const ticks = [0, 0.5, 1].map((t) => {
          const v = minV + (maxV - minV) * t;
          return [v, yFor(v)];
        });
        const { xFor, plotW } = drawCommonBg(ctx, w, h, ticks, (v) => "$" + Math.round(v), false);

        const barW = Math.max(2, Math.min(10, (plotW / Math.max(1, count)) * 0.85));
        for (let i = vStart; i <= vEnd; i++) {
          const vr = DATA[i][7];
          if (vr >= 1.0) {
            const intensity = Math.min(1, (vr - 0.98) / 0.36);
            const bh = Math.max(10, intensity * plotH * 0.82);
            ctx.fillStyle = cPanic;
            ctx.globalAlpha = 0.45;
            ctx.fillRect(xFor(i) - barW / 2, padT + plotH - bh, barW, bh);
            ctx.globalAlpha = 1;
          }
        }

        ctx.beginPath();
        for (let i = vStart; i <= vEnd; i++) {
          const x = xFor(i);
          const y = yFor(DATA[i][9]);
          if (i === vStart) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c3m;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        drawCursor(ctx, w, h, xFor, activeCursor != null ? yFor(DATA[activeCursor][9]) : null, c3m);
      }
    }

    updateReadout(activeCursor);
  }

  function bindCanvasInteraction(canvas) {
    function indexFromClientX(clientX, clamp) {
      const rect = canvas.getBoundingClientRect();
      const padL = 56;
      const padR = 14;
      const plotW = Math.max(1, rect.width - padL - padR);
      const frac = (clientX - rect.left - padL) / plotW;
      const [vStart, vEnd] = getViewWindow();
      let idx = Math.round(vStart + frac * (vEnd - vStart));
      if (clamp) idx = Math.max(vStart, Math.min(vEnd, idx));
      return idx >= vStart && idx <= vEnd ? idx : null;
    }

    canvas.addEventListener("mousemove", (e) => {
      hoverIdx = indexFromClientX(e.clientX, false);
      drawAll();
    });

    canvas.addEventListener("mouseleave", () => {
      hoverIdx = null;
      drawAll();
    });

    canvas.addEventListener("click", (e) => {
      const idx = indexFromClientX(e.clientX, true);
      if (idx != null) {
        pinnedIdx = pinnedIdx === idx ? null : idx;
        drawAll();
      }
    });

    canvas.addEventListener("dblclick", () => {
      pinnedIdx = null;
      hoverIdx = null;
      drawAll();
    });

    let sx = 0;
    let sy = 0;
    canvas.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        pinnedIdx = indexFromClientX(sx, true);
        hoverIdx = null;
        drawAll();
      },
      { passive: true }
    );

    canvas.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches.length) return;
        const dx = Math.abs(e.touches[0].clientX - sx);
        const dy = Math.abs(e.touches[0].clientY - sy);
        if (dx >= dy) {
          pinnedIdx = indexFromClientX(e.touches[0].clientX, true);
          drawAll();
        }
      },
      { passive: true }
    );
  }

  function applyLesson(index) {
    currentLesson = Math.max(0, Math.min(LESSONS.length - 1, index));
    const L = LESSONS[currentLesson];
    p1Mode = L.p1;
    p2Mode = L.p2;
    p3Mode = L.p3;
    eraA = L.a;
    eraB = L.b;
    setRangeMode(L.range, false);
    updateSidebarContent();
    drawAll();
  }

  function setSidebarTab(tab) {
    sidebarTab = tab;
    document.querySelectorAll(".side-tab").forEach((b) => {
      const on = b.getAttribute("data-tab") === tab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    document.getElementById("panel-lessons").hidden = tab !== "lessons";
    document.getElementById("panel-compare").hidden = tab !== "compare";
  }

  function selectEraA(key, autoExpand = true) {
    eraA = key;
    if (autoExpand && eraA !== "all") ensureRangeCovers([eraA, eraB]);
    updateSidebarContent();
    drawAll();
  }

  function selectEraB(key, autoExpand = true) {
    eraB = key;
    if (autoExpand && eraB !== "none") ensureRangeCovers([eraA, eraB]);
    updateSidebarContent();
    drawAll();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("macro-lab-theme", theme);
    document.getElementById("btn-theme").textContent = theme === "dark" ? "淺色" : "深色";
    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0e1217" : "#f4f3ee");
    drawAll();
  }

  function initTheme() {
    const saved = localStorage.getItem("macro-lab-theme");
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));

    document.getElementById("btn-theme").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  function initFullscreen() {
    const btn = document.getElementById("btn-fullscreen");
    const canFs =
      document.fullscreenEnabled && typeof document.documentElement.requestFullscreen === "function";
    if (!canFs) return;

    btn.hidden = false;
    function syncLabel() {
      btn.textContent = document.fullscreenElement ? "退出全螢幕" : "全螢幕";
    }
    btn.addEventListener("click", async () => {
      try {
        if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
        else await document.exitFullscreen();
      } catch (_) {}
    });
    document.addEventListener("fullscreenchange", () => {
      syncLabel();
      requestAnimationFrame(drawAll);
    });
    syncLabel();
  }

  function buildAiPrompt() {
    const idx = pinnedIdx != null ? pinnedIdx : DATA.length - 1;
    const [d, spy, qqq, hyg, irx, tnx, vix, vr, dxy, gld, rsp, oil] = DATA[idx];
    const eqName = eqMode === "spy" ? "S&P 500 (SPY)" : "納指 100 (QQQ)";
    const aStats = calcEraStats(eraA);
    const bStats = calcEraStats(eraB);

    const lines = [
      sidebarTab === "lessons"
        ? `我上緊美股 20 年課室【${LESSONS[currentLesson].title}】（${eqName}）：`
        : `我睇緊美股 20 年圖表課室自由對比（${eqName}）：`,
      `• 焦點日期 ${d}：SPY $${spy.toFixed(1)}（距頂 ${ddSpy[idx].toFixed(1)}%）｜3M息 ${irx.toFixed(2)}%｜10Y息 ${tnx.toFixed(2)}%（息差 ${(tnx - irx).toFixed(2)}%）｜HYG $${hyg.toFixed(2)}｜VIX ${vix.toFixed(1)} (${vr.toFixed(2)}x)｜油 $${oil.toFixed(0)}｜美匯 ${dxy.toFixed(1)}｜黃金 $${gld.toFixed(0)}｜QQQ/SPY ${(qqq / spy).toFixed(2)}`
    ];
    if (aStats) {
      lines.push(
        `• 時期 A【${aStats.short}】：跌幅 ${aStats.eqMaxDd.toFixed(1)}%（返家鄉 ${aStats.recoveryTxt}）｜HYG ${aStats.hygMaxDd.toFixed(1)}%｜3M ${aStats.irxStart.toFixed(1)}→${aStats.irxEnd.toFixed(1)}%｜10Y ${aStats.tnxStart.toFixed(1)}→${aStats.tnxEnd.toFixed(1)}%｜VIX ${aStats.vixMax.toFixed(0)} (${aStats.vrMax.toFixed(2)}x)`
      );
    }
    if (bStats && eraB !== eraA) {
      lines.push(
        `• 時期 B【${bStats.short}】：跌幅 ${bStats.eqMaxDd.toFixed(1)}%（返家鄉 ${bStats.recoveryTxt}）｜HYG ${bStats.hygMaxDd.toFixed(1)}%｜3M ${bStats.irxStart.toFixed(1)}→${bStats.irxEnd.toFixed(1)}%｜10Y ${bStats.tnxStart.toFixed(1)}→${bStats.tnxEnd.toFixed(1)}%｜VIX ${bStats.vixMax.toFixed(0)} (${bStats.vrMax.toFixed(2)}x)`
      );
    }
    lines.push("請用白話廣東話同我深入拆解呢張圖背後嘅底層邏輯，同埋對長線持有 S&P 500／納指／美國短債嘅啟示。");
    return lines.join("\n");
  }

  function initControls() {
    document.querySelectorAll("[data-range]").forEach((btn) => {
      btn.addEventListener("click", () => setRangeMode(btn.getAttribute("data-range"), true));
    });

    document.querySelectorAll("[data-eq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        eqMode = btn.getAttribute("data-eq");
        document.querySelectorAll("[data-eq]").forEach((b) =>
          b.classList.toggle("is-active", b === btn)
        );
        updateSidebarContent();
        drawAll();
      });
    });

    const logBtn = document.getElementById("btn-log");
    logBtn.addEventListener("click", () => {
      logScale = !logScale;
      logBtn.classList.toggle("is-active", logScale);
      logBtn.setAttribute("aria-pressed", String(logScale));
      syncMiniButtons();
      drawAll();
    });

    const smaBtn = document.getElementById("btn-sma");
    smaBtn.addEventListener("click", () => {
      showSma = !showSma;
      smaBtn.classList.toggle("is-active", showSma);
      smaBtn.setAttribute("aria-pressed", String(showSma));
      syncMiniButtons();
      drawAll();
    });

    // In-panel chart mode switchers
    document.querySelectorAll("[data-p1]").forEach((btn) => {
      btn.addEventListener("click", () => {
        p1Mode = btn.getAttribute("data-p1");
        syncMiniButtons();
        drawAll();
      });
    });
    document.querySelectorAll("[data-p2]").forEach((btn) => {
      btn.addEventListener("click", () => {
        p2Mode = btn.getAttribute("data-p2");
        syncMiniButtons();
        renderComparisonTable();
        drawAll();
      });
    });
    document.querySelectorAll("[data-p3]").forEach((btn) => {
      btn.addEventListener("click", () => {
        p3Mode = btn.getAttribute("data-p3");
        syncMiniButtons();
        renderComparisonTable();
        drawAll();
      });
    });

    // Sidebar Tabs
    document.querySelectorAll(".side-tab").forEach((btn) => {
      btn.addEventListener("click", () => setSidebarTab(btn.getAttribute("data-tab")));
    });

    // Guided 6 Lessons
    document.querySelectorAll(".lesson-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLesson(Number(btn.getAttribute("data-lesson"))));
    });
    document.getElementById("btn-prev-lesson").addEventListener("click", () => applyLesson(currentLesson - 1));
    document.getElementById("btn-next-lesson").addEventListener("click", () => applyLesson(currentLesson + 1));

    // Free Compare Era controls
    document.querySelectorAll(".era-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectEraA(btn.getAttribute("data-era"), true));
    });
    document.getElementById("compare-b").addEventListener("change", (e) => selectEraB(e.target.value, true));
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = btn.getAttribute("data-a");
        const b = btn.getAttribute("data-b");
        if (rangeMode === "zoom") setRangeMode("20y", false);
        selectEraA(a, false);
        selectEraB(b, true);
      });
    });

    document.getElementById("btn-reset-cursor").addEventListener("click", () => {
      pinnedIdx = null;
      hoverIdx = null;
      drawAll();
    });

    const copyBtn = document.getElementById("btn-copy-ai");
    copyBtn.addEventListener("click", async () => {
      if (!DATA.length) return;
      const text = buildAiPrompt();
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "已複製！可直接貼返入聊天問 AI";
        setTimeout(() => {
          copyBtn.textContent = "複製目前圖表與課程數據問 AI";
        }, 2400);
      } catch (_) {
        window.prompt("複製以下內容貼返入聊天問 AI：", text);
      }
    });

    [c1, c2, c3].forEach(bindCanvasInteraction);

    const ro = new ResizeObserver(() => requestAnimationFrame(drawAll));
    ro.observe(w1);
    ro.observe(w2);
    ro.observe(w3);
    window.addEventListener("resize", () => requestAnimationFrame(drawAll));
  }

  function initVideoModal() {
    const openBtn = document.getElementById("btn-video");
    const lessonVidBtn = document.getElementById("btn-lesson-video");
    const closeBtn = document.getElementById("btn-close-video");
    const modal = document.getElementById("video-modal");
    const video = document.getElementById("lesson-video");
    const titleEl = document.getElementById("video-modal-title");
    const dlEl = document.getElementById("video-download");
    if (!openBtn || !modal || !video) return;

    const VIDEO_EPS = {
      ep01: {
        title: "第 1 集｜20 年股災史與「返家鄉」真相（慢速詳解版）",
        src: "media/ep01_drawdown_history.mp4",
        file: "ep01_drawdown_history.mp4"
      },
      ep02: {
        title: "第 2 集｜HYG 債市照妖鏡 ＋ 淨化信用線（慢速詳解版）",
        src: "media/ep02_hyg_credit_truth.mp4",
        file: "ep02_hyg_credit_truth.mp4"
      },
      ep03: {
        title: "第 3 集｜息口地心吸力 ＋ 美國短債最佳等車位（慢速詳解版）",
        src: "media/ep03_rates_short_bond.mp4",
        file: "ep03_rates_short_bond.mp4"
      },
      ep04: {
        title: "第 4 集｜債息倒掛點解轉正先爆雷？（慢速詳解版）",
        src: "media/ep04_yield_curve_trap.mp4",
        file: "ep04_yield_curve_trap.mp4"
      },
      ep05: {
        title: "第 5 集｜VIX 恐慌倒掛紅柱・三步捉洗倉底（慢速詳解版）",
        src: "media/ep05_vix_panic_bottom.mp4",
        file: "ep05_vix_panic_bottom.mp4"
      },
      ep06: {
        title: "第 6 集｜標普 CSPX vs 納指 CNDX 資金輪動脾氣（慢速詳解版）",
        src: "media/ep06_tech_rotation.mp4",
        file: "ep06_tech_rotation.mp4"
      },
      ep07: {
        title: "第 7 集｜美債・油價・黃金終極壓力測試（慢速詳解版）",
        src: "media/ep07_stress_test_risks.mp4",
        file: "ep07_stress_test_risks.mp4"
      },
      overview: {
        title: "全課 4 分鐘精華總覽（導播同步版）",
        src: "media/us_market_logic_guide.mp4?v=2",
        file: "us_market_logic_guide.mp4"
      }
    };

    let activeEp = "ep01";

    function selectEpisode(epId, autoPlay) {
      const ep = VIDEO_EPS[epId] || VIDEO_EPS.ep01;
      activeEp = epId in VIDEO_EPS ? epId : "ep01";
      document.querySelectorAll(".ep-tab").forEach((b) =>
        b.classList.toggle("is-active", b.getAttribute("data-ep") === activeEp)
      );
      if (titleEl) titleEl.textContent = ep.title;
      if (dlEl) {
        dlEl.href = ep.src;
        dlEl.setAttribute("download", ep.file);
      }
      if (!video.getAttribute("src") || video.getAttribute("src") !== ep.src) {
        video.setAttribute("src", ep.src);
        video.load();
      }
      if (autoPlay) video.play().catch(() => {});
    }

    function openModal(epId) {
      modal.hidden = false;
      selectEpisode(epId || activeEp, true);
    }
    function closeModal() {
      video.pause();
      modal.hidden = true;
    }

    openBtn.addEventListener("click", () => openModal(activeEp));
    if (lessonVidBtn) {
      lessonVidBtn.addEventListener("click", () => openModal(lessonVidBtn.dataset.ep || "ep01"));
    }
    document.querySelectorAll(".ep-tab").forEach((btn) => {
      btn.addEventListener("click", () => selectEpisode(btn.getAttribute("data-ep"), true));
    });
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  async function boot() {
    initTheme();
    initFullscreen();
    initVideoModal();
    initControls();

    try {
      const res = await fetch("./data/macro.json", { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      payload = await res.json();
      DATA = payload.weekly || [];
      const spyArr = DATA.map((r) => r[1]);
      const qqqArr = DATA.map((r) => r[2]);
      smaSpy = computeSma(spyArr, 40);
      smaQqq = computeSma(qqqArr, 40);
      ddSpy = computeDrawdown(spyArr);
      ddQqq = computeDrawdown(qqqArr);

      const firstYr = DATA.length ? DATA[0][0].slice(0, 7) : "";
      document.getElementById("topbar-meta").textContent =
        `${firstYr} → ${payload.as_of}（${DATA.length} 週真實數據）`;
      document.getElementById("sidebar-foot").textContent =
        `公開市場數據（Yahoo Finance）｜更新至 ${payload.as_of}`;

      // Open cleanly into Lesson 1 (Guided Classroom) so user starts learning immediately
      setSidebarTab("lessons");
      applyLesson(0);
    } catch (err) {
      document.getElementById("topbar-meta").textContent = "數據載入失敗，請重新整理";
      document.getElementById("lesson-body").textContent = String(err);
    }
  }

  boot();
})();

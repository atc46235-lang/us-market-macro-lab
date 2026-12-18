(() => {
  "use strict";

  const ERAS = {
    all: {
      short: "20年全貌",
      badge: "20 年宏觀全貌",
      badgeClass: "status-amber",
      title: "拉長 20 年，睇穿美股所有大跌嘅底層邏輯",
      period: "2007-04 至最新",
      start: null,
      end: null,
      desc: "由 2007 年至今經歷咗金融海嘯、歐債、縮表、疫情、暴力加息同高息震盪。只要把「股市＋息口＋企業債 HYG＋VIX 倒掛」放喺同一個 16:9 畫面對照，每次大跌係真熊市定純洗倉一目了然。",
      lesson: "用法：喺右邊揀「時期 A」同「對比時期 B」，或者直接撳預設組合，唔使上下碌頁就可以同屏比較兩個時代嘅分別。"
    },
    "2008": {
      short: "08 海嘯",
      badge: "🔴 衰退型真大熊",
      badgeClass: "status-red",
      title: "2008 金融海嘯：信貸爆煲，減息到零都照跌",
      period: "2007-10 至 2009-03",
      start: "2007-10-01",
      end: "2009-03-31",
      desc: "典型「經濟衰退＋銀行信貸危機」熊市。聯儲局把短債息由 3.9% 急劈至 0.1%，但企業債 HYG 照樣大崩逾 40%，VIX 飆上 79（倒掛 1.43x），股市足足跌咗 17 個月、蒸發逾半。",
      lesson: "底層邏輯：減息唔一定即時止跌——如果係信貸爆煲（HYG 狂跌），必須等企業債止跌企穩先係大底。"
    },
    "2011": {
      short: "11 歐債",
      badge: "🟡 宏觀恐慌回調",
      badgeClass: "status-amber",
      title: "2011 歐債危機＋美債降評：零息環境下急插洗倉",
      period: "2011-04 至 2011-10",
      start: "2011-04-25",
      end: "2011-10-15",
      desc: "美國被標普降評加上歐債危機爆發，股市 5 個月回調約 17%，VIX 升上 43（倒掛 1.14x）。但因為當時短債息近零、10 年債息由 3.3% 急跌至 2.2% 反而紓緩估值壓力，最終未演變成衰退大熊。",
      lesson: "底層邏輯：新聞好似天塌落嚟，但如果聯儲局維持寬鬆＋長債息向下，大跌通常幾個月內消化完畢。"
    },
    "2018": {
      short: "18 縮表",
      badge: "🟡 加息尾聲急插",
      badgeClass: "status-amber",
      title: "2018 Q4 加息縮表急插：鮑威爾一轉鴿即 V 彈",
      period: "2018-09 至 2019-01",
      start: "2018-09-15",
      end: "2019-01-15",
      desc: "聯儲局連續加息兼縮表，短債息升至 2.4%、10 年息抽上 3.2%，美股 Q4 急跌近 18%，VIX 倒掛 1.15x。但 HYG 只回調約 7%，到 2019 年初聯儲局一改口「暫停加息」，股市即刻單邊收復失地。",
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
      desc: "全球封城引發美元流動性恐慌，股債一度齊插（HYG 急跌 21%、VIX 飆上 66 倒掛 1.34x）。但聯儲局 2 星期內緊急減息至零兼直接出手托企業債市場，HYG 即時彈起，股市創史上最快 V 彈。",
      lesson: "底層邏輯：突發黑天鵝睇兩件事——央行放水速度，同埋 HYG 企業債幾時止血。"
    },
    "2022": {
      short: "22 熊市",
      badge: "🔴 通脹加息型熊市",
      badgeClass: "status-red",
      title: "2022 暴力加息熊市：息口地心吸力急升，股債雙殺 10 個月",
      period: "2022-01 至 2022-11",
      start: "2022-01-01",
      end: "2022-11-15",
      desc: "高通脹迫使聯儲局一年內把短債息由 0.1% 狂加去 4.1%，10 年債息飆上 4.2%；企業債 HYG 同步跌 17%。結果 SPY 跌逾 23%、納指 QQQ 跌逾 33%，每次反彈都被更高息口壓低，直到 10 月 HYG 築底先見真底。",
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
      desc: "聯儲局重啟加息推高短債息至 4.28%、10 年債息企近 5%，11 月中曾出現 VIX 倒掛 (1.16x) 洗倉低位。但對照 2008 或 2022，企業債 HYG 至今只跌不足 2%，反映目前仍屬高息壓估值震盪，未見系統性信貸危機。",
      lesson: "底層邏輯：守好長線核心倉 ＋ 短債繼續收 4%+ 息，緊盯 10 年息幾時回落同 HYG 會否跌穿橫行區。"
    }
  };

  let payload = null;
  let DATA = [];
  let smaSpy = [];
  let smaQqq = [];

  let rangeMode = "20y"; // "20y" | "10y" | "5y" | "zoom"
  let eqMode = "spy";    // "spy" | "qqq"
  let logScale = true;
  let showSma = true;
  let eraA = "2022";
  let eraB = "2026now";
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
    const sub = DATA.slice(rng[0], rng[1] + 1);
    if (!sub.length) return null;

    const eqCol = eqMode === "spy" ? 1 : 2;
    let eqHi = -Infinity;
    let eqMaxDd = 0;
    let hygHi = -Infinity;
    let hygMaxDd = 0;
    let vixMax = 0;
    let vrMax = 0;

    for (const r of sub) {
      if (r[eqCol] > eqHi) eqHi = r[eqCol];
      const dd = ((r[eqCol] - eqHi) / eqHi) * 100;
      if (dd < eqMaxDd) eqMaxDd = dd;

      if (r[3] > hygHi) hygHi = r[3];
      const hdd = ((r[3] - hygHi) / hygHi) * 100;
      if (hdd < hygMaxDd) hygMaxDd = hdd;

      if (r[6] > vixMax) vixMax = r[6];
      if (r[7] > vrMax) vrMax = r[7];
    }

    const months = Math.max(1, Math.round((sub.length / 4.33) * 10) / 10);
    return {
      short: ERAS[key].short,
      eqMaxDd,
      hygMaxDd,
      irxStart: sub[0][4],
      irxEnd: sub[sub.length - 1][4],
      tnxStart: sub[0][5],
      tnxEnd: sub[sub.length - 1][5],
      vixMax,
      vrMax,
      months
    };
  }

  function getViewWindow() {
    if (!DATA.length) return [0, 0];
    const lastIdx = DATA.length - 1;
    if (rangeMode === "zoom" && eraA !== "all") {
      const hl = idxRangeForEra(eraA);
      if (hl) {
        return [Math.max(0, hl[0] - 4), Math.min(lastIdx, hl[1] + 4)];
      }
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
      if (earliestNeeded >= lastIdx - 520) {
        setRangeMode("10y", false);
      } else {
        setRangeMode("20y", false);
      }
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

  function renderComparisonTable() {
    const aStats = calcEraStats(eraA);
    const bStats = calcEraStats(eraB);
    const card = document.getElementById("cmp-card");
    const tbody = document.getElementById("cmp-tbody");
    const thA = document.getElementById("th-a");
    const thB = document.getElementById("th-b");
    document.getElementById("cmp-eq-tag").textContent =
      eqMode === "spy" ? "SPY 週線實盤統計" : "QQQ 週線實盤統計";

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
        "HYG 企業債跌幅",
        aStats ? `${aStats.hygMaxDd.toFixed(1)}%` : "—",
        bStats ? `${bStats.hygMaxDd.toFixed(1)}%` : "—"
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
      ],
      [
        "持續時間",
        aStats ? `約 ${aStats.months} 個月` : "—",
        bStats ? `約 ${bStats.months} 個月` : "—"
      ]
    ];

    tbody.innerHTML = rows
      .map(
        ([k, va, vb]) =>
          `<tr><td>${k}</td><td>${va}</td><td>${vb}</td></tr>`
      )
      .join("");
  }

  function updateSidebarContent() {
    const c = ERAS[eraA];
    setStatusBadge(document.getElementById("insight-badge"), c.badge, c.badgeClass);
    document.getElementById("insight-period").textContent =
      eraA === "all" && DATA.length
        ? `${DATA[0][0].slice(0, 7)} 至 ${DATA[DATA.length - 1][0].slice(0, 7)}`
        : c.period;
    document.getElementById("insight-title").textContent = c.title;
    document.getElementById("insight-desc").textContent = c.desc;

    // If comparing two eras, enrich the takeaway line with live contrast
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

    // Update Panel 1 band legend
    const legA = document.getElementById("legend-a");
    const legB = document.getElementById("legend-b");
    if (eraA !== "all") {
      legA.style.display = "inline-flex";
      document.getElementById("legend-a-txt").textContent = `A:${ERAS[eraA].short}`;
    } else {
      legA.style.display = "none";
    }
    if (eraB !== "none") {
      legB.style.display = "inline-flex";
      document.getElementById("legend-b-txt").textContent = `B:${ERAS[eraB].short}`;
    } else {
      legB.style.display = "none";
    }

    // Update Zoom A button enabled state
    const zoomBtn = document.getElementById("range-zoom");
    zoomBtn.disabled = eraA === "all";
    if (eraA === "all" && rangeMode === "zoom") {
      setRangeMode("20y", false);
    }

    renderComparisonTable();
  }

  function updateReadout(idx) {
    if (!DATA.length) return;
    const i = idx != null ? idx : DATA.length - 1;
    const [d, spy, qqq, hyg, irx, tnx, vix, vr] = DATA[i];
    const isLatest = i === DATA.length - 1;

    document.getElementById("ro-date").textContent = isLatest ? `${d} (最新)` : `${d} 週`;
    document.getElementById("btn-reset-cursor").hidden = pinnedIdx == null;

    const eqEl = document.getElementById("ro-eq");
    eqEl.textContent = eqMode === "spy" ? `SPY $${spy.toFixed(1)}` : `QQQ $${qqq.toFixed(1)}`;
    eqEl.style.color = cssVar("--c-eq", "#1d4ed8");

    document.getElementById("ro-rates").textContent = `${irx.toFixed(2)}% / ${tnx.toFixed(2)}%`;

    const hygEl = document.getElementById("ro-hyg");
    hygEl.textContent = `$${hyg.toFixed(2)}`;
    hygEl.style.color = cssVar("--c-hyg", "#15803d");

    const vixEl = document.getElementById("ro-vix");
    vixEl.textContent = `${vix.toFixed(1)} (${vr.toFixed(2)}x${vr >= 1.0 ? "!" : ""})`;
    vixEl.style.color = vr >= 1.0 ? cssVar("--c-panic", "#dc2626") : cssVar("--ink", "#16171a");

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

      // Y-axis gridlines & labels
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

      // X-axis ticks (years in 20y/10y/5y; YY-MM when zoomed)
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

    // --- Panel 1: Equity (SPY or QQQ, optional Log scale & 40-week SMA) ---
    {
      const { ctx, w, h } = prepCanvas(c1, w1);
      const col = eqMode === "spy" ? 1 : 2;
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

      const plotH = h - padT - padB;
      const yFor = logScale
        ? (v) => padT + plotH - ((Math.log(Math.max(1, v)) - Math.log(minV)) / (Math.log(maxV) - Math.log(minV))) * plotH
        : (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;

      const tickFracs = h >= 210 ? [0, 0.33, 0.67, 1] : [0, 0.5, 1];
      const ticks = tickFracs.map((t) => {
        const v = logScale
          ? Math.exp(Math.log(minV) + (Math.log(maxV) - Math.log(minV)) * t)
          : minV + (maxV - minV) * t;
        return [v, yFor(v)];
      });
      const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => "$" + Math.round(v), true);

      // Subtle area fill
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

      // 40-week SMA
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

      // Equity curve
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
    }

    // --- Panel 2: 10Y Treasury & 3M T-bill Yields ---
    {
      const { ctx, w, h } = prepCanvas(c2, w2);
      const minV = 0;
      const maxV = 6.0;
      const plotH = h - padT - padB;
      const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
      const ticks = [0, 3, 6].map((v) => [v, yFor(v)]);
      const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => v.toFixed(0) + "%", false);

      // 10Y solid
      ctx.beginPath();
      for (let i = vStart; i <= vEnd; i++) {
        const x = xFor(i);
        const y = yFor(DATA[i][5]);
        if (i === vStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = c10y;
      ctx.lineWidth = 2.0;
      ctx.lineJoin = "round";
      ctx.stroke();

      // 3M dashed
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
    }

    // --- Panel 3: HYG Corporate Bond + VIX/VIX3M panic inversion bars ---
    {
      const { ctx, w, h } = prepCanvas(c3, w3);
      let minV = Infinity;
      let maxV = -Infinity;
      for (let i = vStart; i <= vEnd; i++) {
        const v = DATA[i][3];
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      minV = Math.floor(minV - 2);
      maxV = Math.ceil(maxV + 2);

      const plotH = h - padT - padB;
      const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
      const ticks = [0, 0.5, 1].map((t) => {
        const v = minV + (maxV - minV) * t;
        return [v, yFor(v)];
      });
      const { xFor, plotW } = drawCommonBg(ctx, w, h, ticks, (v) => "$" + Math.round(v), false);

      // Red panic inversion spikes when VIX/VIX3M >= 1.0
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

      // HYG line
      ctx.beginPath();
      for (let i = vStart; i <= vEnd; i++) {
        const x = xFor(i);
        const y = yFor(DATA[i][3]);
        if (i === vStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = cHyg;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = "round";
      ctx.stroke();

      drawCursor(ctx, w, h, xFor, activeCursor != null ? yFor(DATA[activeCursor][3]) : null, cHyg);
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

  function updatePanel1Title() {
    const scaleTxt = logScale ? "對數" : "線性";
    document.getElementById("p1-title").textContent =
      eqMode === "spy"
        ? `① 股市走勢：S&P 500 (SPY · ${scaleTxt})`
        : `① 股市走勢：納指 100 (QQQ · ${scaleTxt})`;
    document.getElementById("p1-legend-eq").textContent = eqMode === "spy" ? "SPY" : "QQQ";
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
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch (_) {
        // Ignore browser restriction errors
      }
    });
    document.addEventListener("fullscreenchange", () => {
      syncLabel();
      requestAnimationFrame(drawAll);
    });
    syncLabel();
  }

  function buildAiPrompt() {
    const idx = pinnedIdx != null ? pinnedIdx : DATA.length - 1;
    const [d, spy, qqq, hyg, irx, tnx, vix, vr] = DATA[idx];
    const eqName = eqMode === "spy" ? "S&P 500 (SPY)" : "納指 100 (QQQ)";
    const aStats = calcEraStats(eraA);
    const bStats = calcEraStats(eraB);

    const lines = [
      `我而家睇緊美股 20 年圖表課室（${eqName}）：`,
      `• 焦點日期 ${d}：SPY $${spy.toFixed(1)}｜QQQ $${qqq.toFixed(1)}｜3M短息 ${irx.toFixed(2)}%｜10Y債息 ${tnx.toFixed(2)}%｜HYG $${hyg.toFixed(2)}｜VIX ${vix.toFixed(1)} (${vr.toFixed(2)}x)`
    ];
    if (aStats) {
      lines.push(
        `• 時期 A【${aStats.short}】：股市跌幅 ${aStats.eqMaxDd.toFixed(1)}%｜HYG ${aStats.hygMaxDd.toFixed(1)}%｜3M息 ${aStats.irxStart.toFixed(1)}→${aStats.irxEnd.toFixed(1)}%｜10Y息 ${aStats.tnxStart.toFixed(1)}→${aStats.tnxEnd.toFixed(1)}%｜VIX最高 ${aStats.vixMax.toFixed(0)} (${aStats.vrMax.toFixed(2)}x)｜歷時約 ${aStats.months} 個月`
      );
    }
    if (bStats && eraB !== eraA) {
      lines.push(
        `• 時期 B【${bStats.short}】：股市跌幅 ${bStats.eqMaxDd.toFixed(1)}%｜HYG ${bStats.hygMaxDd.toFixed(1)}%｜3M息 ${bStats.irxStart.toFixed(1)}→${bStats.irxEnd.toFixed(1)}%｜10Y息 ${bStats.tnxStart.toFixed(1)}→${bStats.tnxEnd.toFixed(1)}%｜VIX最高 ${bStats.vixMax.toFixed(0)} (${bStats.vrMax.toFixed(2)}x)｜歷時約 ${bStats.months} 個月`
      );
      lines.push(`請用白話廣東話同我深入對比【${aStats ? aStats.short : "A"}】同【${bStats.short}】背後嘅股市底層邏輯分別，同埋長線投資應該點理解。`);
    } else {
      lines.push("請用白話廣東話幫我拆解呢個時期背後嘅股市、息口同債市底層邏輯。");
    }
    return lines.join("\n");
  }

  function selectEraA(key, autoExpand = true) {
    eraA = key;
    document.querySelectorAll(".era-btn").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-era") === eraA);
    });
    if (autoExpand && eraA !== "all") {
      ensureRangeCovers([eraA, eraB]);
    }
    updateSidebarContent();
    drawAll();
  }

  function selectEraB(key, autoExpand = true) {
    eraB = key;
    const sel = document.getElementById("compare-b");
    sel.value = eraB;
    sel.classList.toggle("has-b", eraB !== "none");
    if (autoExpand && eraB !== "none") {
      ensureRangeCovers([eraA, eraB]);
    }
    updateSidebarContent();
    drawAll();
  }

  function initControls() {
    // Time range controls
    document.querySelectorAll("[data-range]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setRangeMode(btn.getAttribute("data-range"), true);
      });
    });

    // Equity switcher
    document.querySelectorAll("[data-eq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        eqMode = btn.getAttribute("data-eq");
        document.querySelectorAll("[data-eq]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        updatePanel1Title();
        renderComparisonTable();
        drawAll();
      });
    });

    // Log scale toggle
    const logBtn = document.getElementById("btn-log");
    logBtn.addEventListener("click", () => {
      logScale = !logScale;
      logBtn.classList.toggle("is-active", logScale);
      logBtn.setAttribute("aria-pressed", String(logScale));
      updatePanel1Title();
      drawAll();
    });

    // 40-week SMA toggle
    const smaBtn = document.getElementById("btn-sma");
    smaBtn.addEventListener("click", () => {
      showSma = !showSma;
      smaBtn.classList.toggle("is-active", showSma);
      smaBtn.setAttribute("aria-pressed", String(showSma));
      document.getElementById("p1-legend-sma").style.display = showSma ? "inline-flex" : "none";
      drawAll();
    });

    // Era A buttons
    document.querySelectorAll(".era-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectEraA(btn.getAttribute("data-era"), true);
      });
    });

    // Era B select
    document.getElementById("compare-b").addEventListener("change", (e) => {
      selectEraB(e.target.value, true);
    });

    // 1-click classic comparison presets
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = btn.getAttribute("data-a");
        const b = btn.getAttribute("data-b");
        if (rangeMode === "zoom") setRangeMode("20y", false);
        selectEraA(a, false);
        selectEraB(b, true);
      });
    });

    // Reset pinned cursor
    document.getElementById("btn-reset-cursor").addEventListener("click", () => {
      pinnedIdx = null;
      hoverIdx = null;
      drawAll();
    });

    // Copy current comparison data prompt for AI
    const copyBtn = document.getElementById("btn-copy-ai");
    copyBtn.addEventListener("click", async () => {
      if (!DATA.length) return;
      const text = buildAiPrompt();
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "已複製！直接貼返入聊天問 AI";
        setTimeout(() => {
          copyBtn.textContent = "複製目前對比數據問 AI";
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

  async function boot() {
    initTheme();
    initFullscreen();
    initControls();
    updatePanel1Title();

    try {
      const res = await fetch("./data/macro.json", { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      payload = await res.json();
      DATA = payload.weekly || [];
      smaSpy = computeSma(DATA.map((r) => r[1]), 40);
      smaQqq = computeSma(DATA.map((r) => r[2]), 40);

      const firstYr = DATA.length ? DATA[0][0].slice(0, 7) : "";
      document.getElementById("topbar-meta").textContent =
        `${firstYr} → ${payload.as_of}（${DATA.length} 週真實數據）`;
      document.getElementById("sidebar-foot").textContent =
        `公開市場數據（Yahoo Finance）｜更新至 ${payload.as_of}`;

      updateSidebarContent();
      drawAll();
    } catch (err) {
      document.getElementById("topbar-meta").textContent = "數據載入失敗，請重新整理";
      document.getElementById("insight-desc").textContent = String(err);
    }
  }

  boot();
})();

(() => {
  "use strict";

  const CASES = {
    all: {
      badge: "5 年全貌",
      badgeClass: "status-amber",
      title: "點解大戶一定同時睇「股市 ＋ 息口 ＋ 債市」？",
      period: "近 5 年真實數據",
      start: null,
      end: null,
      desc: "拉長 5 年對比就一眼明：每次聯儲局急加息（圖②）加上企業債 HYG 同步崩跌（圖③綠線），股市就會變長期熊市（2022）；但如果 HYG 企得住、只係恐慌指標倒掛（圖③紅柱 > 1.0），跌市往往幾星期至兩三個月就見底反彈。",
      lesson: "提示：點按上面 ① 至 ⑤ 歷史事件，可以開「放大選中時期」細睇，或者用手指點按／掃過圖表對齊同一星期。"
    },
    "2022": {
      badge: "🔴 真熊市教材",
      badgeClass: "status-red",
      title: "① 2022 年暴力加息熊市：股債雙殺，磨足 10 個月",
      period: "2022-01 至 2022-11",
      start: "2022-01-01",
      end: "2022-11-15",
      desc: "短債息由 0.1% 直線飆上 4.1%，10 年債息由 1.5% 衝上 4.2%（地心吸力急劇加重）；同時企業債 HYG 由 $87 大插至 $71（跌 18%）。結果 SPY 跌 25%、QQQ 跌逾 33%，期間每次反彈都被再壓低，直到 10 月 HYG 企穩唔再破底先真正見大底。",
      lesson: "教訓：當「短債息直線抽升 ＋ HYG 同步破底」時，千萬唔好跌 5% 就急住打晒所有子彈。"
    },
    "2023": {
      badge: "🟡 高息普通回調",
      badgeClass: "status-amber",
      title: "② 2023 年秋高息回調：10 年息抽近 5%，但加息見頂",
      period: "2023-07 至 2023-11",
      start: "2023-07-20",
      end: "2023-11-20",
      desc: "10 年美債息由 3.8% 急抽上 4.92%，SPY 回調約 10%。但關鍵分別在於：短債息已喺 5.3% 橫行（聯儲局停加息），HYG 亦冇破 2022 年前低。結果 10 月尾 10 年債息一掉頭，股市即刻爆發新一輪大升浪。",
      lesson: "教訓：唔使等到聯儲局減息，只要「停加息 ＋ 10 年債息見頂」，就已經係分批轉倉黃金點。"
    },
    "2025": {
      badge: "🟢 恐慌洗倉經典底",
      badgeClass: "status-green",
      title: "③ 2025 年 4 月關稅急插：VIX 極端倒掛但債市冇爆",
      period: "2025-02 至 2025-05",
      start: "2025-02-15",
      end: "2025-05-25",
      desc: "股市一個月急插近 17%，恐慌指標 VIX 飆上 45、VIX/VIX3M 急劇倒掛至 1.23（圖③最搶眼嘅高紅柱）。但你睇 HYG 企業債只係由 $80 微跌去 $76.7 就企穩，短債息亦無急升——結果恐慌一退（紅柱回落 1.0 以下），兩個月內直接 V 彈創新高。",
      lesson: "教訓：「VIX 極端倒掛 ＋ HYG 企得穩」係長線執平貨勝率最高嘅訊號之一。"
    },
    "2026mar": {
      badge: "🟢 突發事件洗盤",
      badgeClass: "status-green",
      title: "④ 2026 年 3 月中東衝擊：地緣政治嚇跌，債市極冷靜",
      period: "2026-02 至 2026-04",
      start: "2026-02-20",
      end: "2026-04-25",
      desc: "中東局勢緊張令 SPY 回調近 9%，VIX/VIX3M 短暫倒掛至 1.07；但企業債 HYG 穩守 $78.7、短債息亦紋風不動，證明對美國企業基本面衝擊有限，4 月隨即強勢反彈。",
      lesson: "教訓：地緣新聞睇落好恐佈，只要債市唔爆、息口唔失控，急跌往往好快收復。"
    },
    "2026now": {
      badge: "🟡 近期走勢觀察",
      badgeClass: "status-amber",
      title: "⑤ 2026 年底至最新：高息壓住估值，睇緊債市企唔企得穩",
      period: "2026-10 至今",
      start: "2026-10-01",
      end: "2099-12-31",
      desc: "聯儲局重啟加息令短債息升至 4% 以上、10 年債息企近 5%，11 月中亦曾出現 VIX 倒掛 (1.16) 嘅恐慌低位。不過對比 2022 年，HYG 企業債一直守喺 $76–$77 橫行未見崩盤，屬於高息磨底震盪多於信貸危機。",
      lesson: "觀察重點：守好長線底倉 ＋ 短債繼續收息，留意 10 年債息幾時轉弱同 HYG 會否失守橫行區。"
    }
  };

  let payload = null;
  let DATA = [];
  let smaSpy = [];
  let smaQqq = [];

  let eqMode = "spy";
  let showSma = true;
  let activeCase = "all";
  let zoomCase = false;
  let hoverIdx = null;
  let pinnedIdx = null;

  const c1 = document.getElementById("c1");
  const c2 = document.getElementById("c2");
  const c3 = document.getElementById("c3");
  const w1 = document.getElementById("wrap-1");
  const w2 = document.getElementById("wrap-2");
  const w3 = document.getElementById("wrap-3");

  function cssVar(name, fb) {
    const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return val || fb;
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
    if (hygDrop12w <= -6.0) {
      return {
        label: "🔴 債市大跌・高度防守",
        cls: "status-red",
        note: "企業債 HYG 12 週跌逾 6%，反映資金真正避險撤離，類似真熊市環境，防守優先、切忌心急抄底。"
      };
    }
    if (vr >= 1.0) {
      return {
        label: "🟠 恐慌倒掛・洗倉觀察",
        cls: "status-orange",
        note: "VIX 倒掛（> 1.0x）代表市場出現短線恐慌對沖；若 HYG 企業債企得穩，通常屬於洗倉過程，等倒掛回落 1.0 以下更穩陣。"
      };
    }
    if (rateHikeJump >= 0.4 || tnx >= 4.7) {
      return {
        label: "🟡 高息壓力・按兵不動",
        cls: "status-amber",
        note: "10 年美債息處高水平壓住股市估值，但企業債 HYG 暫時企穩冇崩盤；長線持貨配短債收息，耐心等息口轉弱。"
      };
    }
    return {
      label: "🟢 債市平穩・環境偏穩",
      cls: "status-green",
      note: "息口壓力溫和、企業債 HYG 穩定且恐慌指數無倒掛，屬於正常長線持有環境。"
    };
  }

  function setStatusBadge(el, label, cls) {
    el.textContent = label;
    el.className = "status-badge " + cls;
  }

  function fmtSignedPct(v) {
    const sign = v > 0 ? "+" : "";
    return `${sign}${v.toFixed(2)}%`;
  }

  function renderTodayBanner() {
    if (!payload || !payload.latest) return;
    const L = payload.latest;
    const firstDate = DATA.length ? DATA[0][0].slice(0, 7) : "";
    const lastDate = L.date;

    document.getElementById("brand-meta").textContent =
      `${firstDate} 至 ${lastDate} 公開市場數據｜每日美股收市自動更新`;
    document.getElementById("today-date").textContent = `收市 ${lastDate}`;
    document.getElementById("footer-updated").textContent =
      `最新收市日：${lastDate}`;

    const isSpy = eqMode === "spy";
    const eqPrice = isSpy ? L.spy : L.qqq;
    const eqChg = isSpy ? L.spy_chg_pct : L.qqq_chg_pct;
    const eqSma = isSpy ? L.spy_sma200 : L.qqq_sma200;
    const vsSmaPct = ((eqPrice - eqSma) / eqSma) * 100;

    document.getElementById("kpi-eq-label").textContent = isSpy ? "S&P 500 (SPY)" : "納指 100 (QQQ)";
    const eqValEl = document.getElementById("kpi-eq-val");
    eqValEl.textContent = `$${eqPrice.toFixed(2)}`;
    eqValEl.style.color = cssVar("--c-eq", "#1d4ed8");
    const eqSubEl = document.getElementById("kpi-eq-sub");
    eqSubEl.innerHTML =
      `<span class="${eqChg >= 0 ? "val-up" : "val-down"}">${fmtSignedPct(eqChg)}</span> · 距200日線 ${fmtSignedPct(vsSmaPct)}`;

    document.getElementById("kpi-rates-val").textContent = `${L.irx.toFixed(2)}% / ${L.tnx.toFixed(2)}%`;
    const spread = L.tnx - L.irx;
    document.getElementById("kpi-rates-sub").textContent =
      `長短息差 ${spread >= 0 ? "+" : ""}${spread.toFixed(2)}%`;

    const hygValEl = document.getElementById("kpi-hyg-val");
    hygValEl.textContent = `$${L.hyg.toFixed(2)}`;
    hygValEl.style.color = cssVar("--c-hyg", "#15803d");
    document.getElementById("kpi-hyg-sub").textContent =
      `12 週變化 ${fmtSignedPct(L.hyg_12w_pct)}`;

    const vixValEl = document.getElementById("kpi-vix-val");
    vixValEl.textContent = `${L.vix.toFixed(1)} (${L.vix_ratio.toFixed(2)}x)`;
    vixValEl.style.color = L.vix_ratio >= 1.0 ? cssVar("--c-panic", "#dc2626") : cssVar("--ink", "#17171a");
    document.getElementById("kpi-vix-sub").textContent =
      L.vix_ratio >= 1.0 ? "⚠ 短期恐慌倒掛中" : `3個月 VIX3M ${L.vix3m.toFixed(1)}`;

    const signal = evalTrafficLight(L.hyg_12w_pct, L.irx_12w_diff, L.tnx, L.vix_ratio);
    setStatusBadge(document.getElementById("today-lamp"), signal.label, signal.cls);
    document.getElementById("today-note").textContent = signal.note;
  }

  function idxRangeForCase(key) {
    const c = CASES[key];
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

  function getViewWindow() {
    if (!DATA.length) return [0, 0];
    if (!zoomCase || activeCase === "all") return [0, DATA.length - 1];
    const hl = idxRangeForCase(activeCase);
    if (!hl) return [0, DATA.length - 1];
    const pad = 3;
    return [Math.max(0, hl[0] - pad), Math.min(DATA.length - 1, hl[1] + pad)];
  }

  function updateInsightCard() {
    const c = CASES[activeCase];
    setStatusBadge(document.getElementById("insight-badge"), c.badge, c.badgeClass);
    document.getElementById("insight-period").textContent =
      activeCase === "all" && DATA.length
        ? `${DATA[0][0].slice(0, 7)} 至 ${DATA[DATA.length - 1][0].slice(0, 7)}`
        : c.period;
    document.getElementById("insight-title").textContent = c.title;
    document.getElementById("insight-desc").textContent = c.desc;
    document.getElementById("insight-lesson").textContent = c.lesson;
  }

  function updateReadout(idx) {
    if (!DATA.length) return;
    const i = idx != null ? idx : DATA.length - 1;
    const [d, spy, qqq, hyg, irx, tnx, vix, vr] = DATA[i];
    const isLatest = i === DATA.length - 1;

    document.getElementById("ro-date").textContent = isLatest ? `${d}（最新）` : `${d} 週`;
    const resetBtn = document.getElementById("btn-reset-cursor");
    resetBtn.hidden = pinnedIdx == null;

    const eqEl = document.getElementById("ro-eq");
    eqEl.textContent = eqMode === "spy" ? `SPY $${spy.toFixed(1)}` : `QQQ $${qqq.toFixed(1)}`;
    eqEl.style.color = cssVar("--c-eq", "#1d4ed8");

    document.getElementById("ro-rates").textContent = `${irx.toFixed(2)}% / ${tnx.toFixed(2)}%`;

    const hygEl = document.getElementById("ro-hyg");
    hygEl.textContent = `$${hyg.toFixed(2)}`;
    hygEl.style.color = cssVar("--c-hyg", "#15803d");

    const vixEl = document.getElementById("ro-vix");
    vixEl.textContent = `${vix.toFixed(1)} (${vr.toFixed(2)}x${vr >= 1.0 ? "!" : ""})`;
    vixEl.style.color = vr >= 1.0 ? cssVar("--c-panic", "#dc2626") : cssVar("--ink", "#17171a");

    const prev12Hyg = DATA[Math.max(0, i - 12)][3];
    const hygDrop12w = ((hyg - prev12Hyg) / prev12Hyg) * 100;
    const prev12Irx = DATA[Math.max(0, i - 12)][4];
    const rateHikeJump = irx - prev12Irx;
    const signal = evalTrafficLight(hygDrop12w, rateHikeJump, tnx, vr);
    setStatusBadge(document.getElementById("ro-lamp"), signal.label, signal.cls);
  }

  function prepCanvas(canvas, wrap) {
    const rect = wrap.getBoundingClientRect();
    const w = Math.max(280, Math.floor(rect.width));
    const h = Math.max(150, Math.floor(rect.height));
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

    const ink = cssVar("--ink", "#17171a");
    const muted = cssVar("--ink-muted", "#575b66");
    const border = cssVar("--border", "#e2dfd7");
    const cEq = cssVar("--c-eq", "#1d4ed8");
    const cEqFill = cssVar("--c-eq-fill", "rgba(29,78,216,0.08)");
    const cSma = cssVar("--c-sma", "#64748b");
    const c10y = cssVar("--c-10y", "#0f766e");
    const c3m = cssVar("--c-3m", "#d97706");
    const cHyg = cssVar("--c-hyg", "#15803d");
    const cPanic = cssVar("--c-panic", "#dc2626");
    const cHighlight = cssVar("--c-highlight", "rgba(217,119,6,0.14)");

    const [vStart, vEnd] = getViewWindow();
    const count = Math.max(1, vEnd - vStart);
    const padL = 58;
    const padR = 14;
    const padT = 12;
    const padB = 26;
    const hl = idxRangeForCase(activeCase);
    const activeCursor = hoverIdx != null ? hoverIdx : pinnedIdx;

    function drawCommonBg(ctx, w, h, yTicks, labelFn) {
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const xFor = (globalIdx) => padL + ((globalIdx - vStart) / count) * plotW;

      // Highlighted historical event band
      if (hl) {
        const hs = Math.max(vStart, hl[0]);
        const he = Math.min(vEnd, hl[1]);
        if (he >= hs) {
          const x1 = xFor(hs);
          const x2 = xFor(he);
          ctx.fillStyle = cHighlight;
          ctx.fillRect(x1, padT, Math.max(6, x2 - x1), plotH);
        }
      }

      // Y-axis gridlines & labels
      ctx.font = '600 14px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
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
        ctx.fillText(labelFn(val), padL - 8, yy);
      }

      // X-axis labels: years for full view, YY/MM when zoomed in
      ctx.fillStyle = muted;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      if (!zoomCase) {
        const seenYears = new Set();
        for (let i = vStart; i <= vEnd; i++) {
          const yr = DATA[i][0].slice(0, 4);
          const mo = DATA[i][0].slice(5, 7);
          if (!seenYears.has(yr) && mo === "01") {
            seenYears.add(yr);
            const x = xFor(i);
            if (x >= padL + 16 && x <= w - padR - 16) {
              ctx.fillText(yr, x, h - padB + 6);
            }
          }
        }
      } else {
        const maxTicks = w < 440 ? 4 : 6;
        const step = Math.max(1, Math.floor((vEnd - vStart) / maxTicks));
        let lastX = -999;
        for (let i = vStart; i <= vEnd; i += step) {
          const x = xFor(i);
          if (x - lastX >= 60 && x <= w - padR - 22) {
            if (x < padL + 24) {
              ctx.textAlign = "left";
              ctx.fillText(DATA[i][0].slice(2, 7), padL + 4, h - padB + 6);
              ctx.textAlign = "center";
              lastX = padL + 28;
            } else {
              ctx.fillText(DATA[i][0].slice(2, 7), x, h - padB + 6);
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
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, h - padB);
      ctx.stroke();
      ctx.restore();

      if (dotY != null) {
        ctx.beginPath();
        ctx.arc(x, dotY, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    // --- Panel 1: Equity (SPY or QQQ) + optional 40-week SMA ---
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
      const span = Math.max(10, maxV - minV);
      minV -= span * 0.08;
      maxV += span * 0.08;

      const plotH = h - padT - padB;
      const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
      const ticks = [0, 0.5, 1].map((t) => {
        const v = minV + (maxV - minV) * t;
        return [v, yFor(v)];
      });
      const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => "$" + Math.round(v));

      // Subtle area fill under price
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

      // Optional 40-week SMA (bull/bear line)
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
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();
      }

      // Main price curve
      ctx.beginPath();
      for (let i = vStart; i <= vEnd; i++) {
        const x = xFor(i);
        const y = yFor(DATA[i][col]);
        if (i === vStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = cEq;
      ctx.lineWidth = 2.4;
      ctx.lineJoin = "round";
      ctx.stroke();

      drawCursor(
        ctx,
        w,
        h,
        xFor,
        activeCursor != null ? yFor(DATA[activeCursor][col]) : null,
        cEq
      );
    }

    // --- Panel 2: 10Y Treasury & 3M T-bill Yields ---
    {
      const { ctx, w, h } = prepCanvas(c2, w2);
      const minV = 0;
      const maxV = 6.0;
      const plotH = h - padT - padB;
      const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
      const ticks = [0, 3, 6].map((v) => [v, yFor(v)]);
      const { xFor } = drawCommonBg(ctx, w, h, ticks, (v) => v.toFixed(0) + "%");

      // 10Y solid
      ctx.beginPath();
      for (let i = vStart; i <= vEnd; i++) {
        const x = xFor(i);
        const y = yFor(DATA[i][5]);
        if (i === vStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = c10y;
      ctx.lineWidth = 2.3;
      ctx.lineJoin = "round";
      ctx.stroke();

      // 3M dashed
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = vStart; i <= vEnd; i++) {
        const x = xFor(i);
        const y = yFor(DATA[i][4]);
        if (i === vStart) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = c3m;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();

      drawCursor(
        ctx,
        w,
        h,
        xFor,
        activeCursor != null ? yFor(DATA[activeCursor][5]) : null,
        c10y
      );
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
      minV = Math.floor(minV - 1.5);
      maxV = Math.ceil(maxV + 1.5);

      const plotH = h - padT - padB;
      const yFor = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
      const ticks = [0, 0.5, 1].map((t) => {
        const v = minV + (maxV - minV) * t;
        return [v, yFor(v)];
      });
      const { xFor, plotW } = drawCommonBg(ctx, w, h, ticks, (v) => "$" + Math.round(v));

      // Red inversion bars when VIX/VIX3M >= 1.0
      const barW = Math.max(3, Math.min(14, (plotW / Math.max(1, count)) * 0.72));
      for (let i = vStart; i <= vEnd; i++) {
        const vr = DATA[i][7];
        if (vr >= 1.0) {
          const intensity = Math.min(1, (vr - 0.98) / 0.26);
          const bh = Math.max(12, intensity * plotH * 0.85);
          ctx.fillStyle = cPanic;
          ctx.globalAlpha = 0.56;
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
      ctx.lineWidth = 2.4;
      ctx.lineJoin = "round";
      ctx.stroke();

      drawCursor(
        ctx,
        w,
        h,
        xFor,
        activeCursor != null ? yFor(DATA[activeCursor][3]) : null,
        cHyg
      );
    }

    updateReadout(activeCursor);
  }

  function bindCanvasInteraction(canvas) {
    function indexFromClientX(clientX, clamp) {
      const rect = canvas.getBoundingClientRect();
      const padL = 58;
      const padR = 14;
      const plotW = Math.max(1, rect.width - padL - padR);
      const frac = (clientX - rect.left - padL) / plotW;
      const [vStart, vEnd] = getViewWindow();
      let idx = Math.round(vStart + frac * (vEnd - vStart));
      if (clamp) {
        idx = Math.max(vStart, Math.min(vEnd, idx));
      }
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

    let touchStartX = 0;
    let touchStartY = 0;
    canvas.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        pinnedIdx = indexFromClientX(touchStartX, true);
        hoverIdx = null;
        drawAll();
      },
      { passive: true }
    );

    canvas.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches.length) return;
        const dx = Math.abs(e.touches[0].clientX - touchStartX);
        const dy = Math.abs(e.touches[0].clientY - touchStartY);
        if (dx >= dy) {
          pinnedIdx = indexFromClientX(e.touches[0].clientX, true);
          drawAll();
        }
      },
      { passive: true }
    );
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("macro-lab-theme", theme);
    const btn = document.getElementById("btn-theme");
    btn.textContent = theme === "dark" ? "淺色" : "深色";
    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0f1318" : "#f6f5f1");
    }
    renderTodayBanner();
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
      btn.textContent = document.fullscreenElement ? "離開全螢幕" : "全螢幕";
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
      drawAll();
    });
    syncLabel();
  }

  function initControls() {
    // Equity switcher
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        eqMode = btn.getAttribute("data-eq");
        document.querySelectorAll(".seg-btn").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });
        document.getElementById("p1-title").textContent =
          eqMode === "spy" ? "① 股市走勢：S&P 500 (SPY)" : "① 股市走勢：納指 100 (QQQ)";
        document.getElementById("p1-legend-eq").textContent =
          eqMode === "spy" ? "SPY 收市價" : "QQQ 收市價";
        renderTodayBanner();
        drawAll();
      });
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

    // Zoom selected period toggle
    const zoomBtn = document.getElementById("btn-zoom");
    zoomBtn.addEventListener("click", () => {
      if (activeCase === "all") return;
      zoomCase = !zoomCase;
      zoomBtn.classList.toggle("is-active", zoomCase);
      zoomBtn.setAttribute("aria-pressed", String(zoomCase));
      pinnedIdx = null;
      hoverIdx = null;
      drawAll();
    });

    // Case strip buttons
    document.querySelectorAll(".case-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCase = btn.getAttribute("data-case");
        document.querySelectorAll(".case-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        if (activeCase === "all") {
          zoomCase = false;
          zoomBtn.disabled = true;
          zoomBtn.classList.remove("is-active");
          zoomBtn.setAttribute("aria-pressed", "false");
        } else {
          zoomBtn.disabled = false;
        }
        pinnedIdx = null;
        hoverIdx = null;
        updateInsightCard();
        drawAll();
      });
    });

    // Reset pinned cursor
    document.getElementById("btn-reset-cursor").addEventListener("click", () => {
      pinnedIdx = null;
      hoverIdx = null;
      drawAll();
    });

    // Hide Add-to-Home-Screen tip if already launched as standalone web app
    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
    if (isStandalone) {
      const tip = document.getElementById("install-tip");
      if (tip) tip.style.display = "none";
    }

    [c1, c2, c3].forEach(bindCanvasInteraction);
    new ResizeObserver(drawAll).observe(w1);
  }

  async function boot() {
    initTheme();
    initFullscreen();
    initControls();
    updateInsightCard();

    try {
      const res = await fetch("./data/macro.json", { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      payload = await res.json();
      DATA = payload.weekly || [];
      smaSpy = computeSma(DATA.map((r) => r[1]), 40);
      smaQqq = computeSma(DATA.map((r) => r[2]), 40);
      updateInsightCard();
      renderTodayBanner();
      drawAll();
    } catch (err) {
      document.getElementById("brand-meta").textContent =
        "無法載入市場數據（請重新整理頁面）";
      document.getElementById("today-note").textContent =
        "數據讀取失敗：" + String(err);
    }
  }

  boot();
})();

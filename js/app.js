/* =========================================================
 * Tstory.ai Interactive WBS Dashboard — App Logic
 * Vanilla JS · 외부 라이브러리 없음
 * ========================================================= */
(function () {
  "use strict";

  /* ---------- Date Utils (날짜 단위로만 계산) ---------- */
  const DAY = 86400000;
  function d(str) {
    const [y, m, dd] = str.split("-").map(Number);
    return new Date(y, m - 1, dd);
  }
  const PROJ_START = d(PROJECT.startDate);
  const PROJ_END = d(PROJECT.endDate);
  const TOTAL_DAYS = Math.round((PROJ_END - PROJ_START) / DAY) + 1; // 73

  const now = new Date();
  const TODAY = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  function dayIdx(date) {
    return Math.round((date - PROJ_START) / DAY);
  }
  function fmtMD(date) {
    return String(date.getMonth() + 1).padStart(2, "0") + "." + String(date.getDate()).padStart(2, "0");
  }
  function fmtFull(date) {
    return date.getFullYear() + "." + fmtMD(date);
  }
  function dday(target) {
    const diff = Math.round((target - TODAY) / DAY);
    if (diff === 0) return "D-DAY";
    return diff > 0 ? "D-" + diff : "D+" + Math.abs(diff);
  }

  /* ---------- Status (실제 값 vs 일정 기준 구분) ---------- */
  const STATUS_META = {
    completed:  { label: "✓ 완료",        cls: "st-completed",  real: true },
    in_progress:{ label: "● 진행 중",     cls: "st-inprogress", real: true },
    delayed:    { label: "! 지연",        cls: "st-delayed",    real: true },
    hold:       { label: "보류",          cls: "st-hold",       real: true },
    not_started:{ label: "예정",          cls: "st-planned",    real: true },
    /* 일정 기준 자동 산출 (실제 상태 미입력 시) */
    sch_done:   { label: "기간 종료 · 확인 필요", cls: "st-schdone",  real: false },
    sch_ongoing:{ label: "● 진행 구간(일정)",     cls: "st-inprogress", real: false },
    sch_planned:{ label: "예정",          cls: "st-planned",    real: false },
  };

  function taskStatus(t) {
    if (t.status && STATUS_META[t.status]) return t.status;
    const s = d(t.startDate), e = d(t.endDate);
    if (TODAY > e) return "sch_done";
    if (TODAY >= s) return "sch_ongoing";
    return "sch_planned";
  }
  function statusBucket(key) {
    // 필터용 버킷
    if (key === "completed") return "completed";
    if (key === "in_progress" || key === "sch_ongoing") return "in_progress";
    if (key === "delayed" || key === "sch_done") return "delayed";
    if (key === "hold") return "hold";
    return "planned";
  }

  /* ---------- State ---------- */
  const state = {
    mode: "exec",            // exec | detail
    view: "month",           // month | week
    stage: 0,                // 0 = 전체, 1~3
    owner: "all",
    status: "all",
    search: "",
    expanded: new Set(),     // phaseNo
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  /* ========================================================
   * SECTION 01. Executive Header
   * ====================================================== */
  function renderHeader() {
    $("#baseDate").textContent = "기준일 " + fmtFull(TODAY);
    $("#projPeriod").textContent = "전체 기간 " + fmtFull(PROJ_START) + " ~ " + fmtFull(PROJ_END);

    $("#btnModeExec").addEventListener("click", () => setMode("exec"));
    $("#btnModeDetail").addEventListener("click", () => setMode("detail"));
    $("#btnFullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    });
  }

  function setMode(mode) {
    state.mode = mode;
    document.body.classList.toggle("mode-detail", mode === "detail");
    $("#btnModeExec").classList.toggle("active", mode === "exec");
    $("#btnModeDetail").classList.toggle("active", mode === "detail");
    state.expanded = mode === "detail" ? new Set(PHASES.map((p) => p.no)) : new Set();
    renderGantt();
  }

  /* ========================================================
   * SECTION 02. Executive Summary (KPI)
   * ====================================================== */
  function nextMilestone() {
    return MILESTONES.find((m) => d(m.date) >= TODAY) || MILESTONES[MILESTONES.length - 1];
  }

  function renderSummary() {
    // KPI 1 — 전체 일정 + 시간 경과율 (진행률 아님을 명시)
    const elapsed = Math.min(Math.max(dayIdx(TODAY) + 1, 0), TOTAL_DAYS);
    const pct = Math.round((elapsed / TOTAL_DAYS) * 100);
    countUp($("#kpiDays"), TOTAL_DAYS);
    $("#kpiPeriod").textContent = fmtFull(PROJ_START) + " → " + fmtFull(PROJ_END);
    const bar = $("#timeBar");
    requestAnimationFrame(() => (bar.style.width = pct + "%"));
    $("#timeBarLabel").textContent = "시간 경과 " + pct + "% (실제 진행률 아님)";

    // KPI 2 — 전체 WBS
    countUp($("#kpiTasks"), PROJECT.totalTasks);
    $("#kpiPhaseMs").textContent = PROJECT.totalPhases + " Phase / " + PROJECT.totalMilestones + " Milestones";

    // KPI 3 — NEXT MILESTONE (가장 강조)
    const nm = nextMilestone();
    const nmDate = d(nm.date);
    $("#kpiNextDate").textContent = fmtMD(nmDate);
    $("#kpiNextTitle").textContent = nm.title;
    const ddEl = $("#kpiNextDday");
    ddEl.textContent = dday(nmDate);
    if (dday(nmDate) === "D-DAY") ddEl.classList.add("dday-today");
    $("#cardNext").addEventListener("click", () => jumpToMilestone(nm));

    // KPI 4 — Project Status
    const withProgress = TASKS.filter((t) => t.actualProgress !== null);
    if (withProgress.length) {
      const avg = Math.round(withProgress.reduce((a, t) => a + t.actualProgress, 0) / withProgress.length);
      $("#kpiStatus").textContent = avg + "%";
      $("#kpiStatusSub").textContent = "정상 진행";
    } else {
      $("#kpiStatus").textContent = "일정 기준";
      $("#kpiStatusSub").textContent = "진행 중 · 실제 진행률 미입력";
    }
    const running = TASKS.filter((t) => statusBucket(taskStatus(t)) === "in_progress").length;
    $("#kpiStatusDetail").textContent = "오늘 기준 진행 구간 과업 " + running + "건";
    $("#cardStatus").addEventListener("click", () => {
      state.status = "in_progress";
      $("#filterStatus").value = "in_progress";
      renderGantt();
      $("#gantt-section").scrollIntoView({ behavior: "smooth" });
    });
    $("#cardTasks").addEventListener("click", () => {
      resetFilters();
      $("#gantt-section").scrollIntoView({ behavior: "smooth" });
    });
  }

  function countUp(node, target) {
    const dur = 400;
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1);
      node.textContent = Math.round(target * p);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ========================================================
   * SECTION 03. 3-Stage Roadmap
   * ====================================================== */
  function stageOf(today) {
    for (const s of STAGES) if (today <= d(s.endDate)) return s.id;
    return 3;
  }

  function renderRoadmap() {
    const wrap = $("#roadmap");
    wrap.innerHTML = "";
    const current = stageOf(TODAY);
    STAGES.forEach((s, i) => {
      const done = TODAY > d(s.endDate);
      const card = el("div", "stage-card" + (s.id === current ? " current" : "") + (done ? " done" : "") + (d(s.startDate) > TODAY ? " future" : ""));
      card.innerHTML =
        '<div class="stage-num">' + String(s.id).padStart(2, "0") + (done ? ' <span class="stage-check">✓</span>' : "") + "</div>" +
        '<div class="stage-label">' + s.label + "</div>" +
        '<div class="stage-title">' + s.title + "</div>" +
        '<div class="stage-period">' + s.period + "</div>" +
        '<ul class="stage-goals">' + s.goals.map((g) => "<li>" + g + "</li>").join("") + "</ul>" +
        '<div class="stage-ms">◆ ' + s.keyMilestone + "</div>";
      card.addEventListener("click", () => {
        state.stage = state.stage === s.id ? 0 : s.id;
        syncStageButtons();
        renderGantt();
        $("#gantt-section").scrollIntoView({ behavior: "smooth" });
      });
      wrap.appendChild(card);
      if (i < STAGES.length - 1) wrap.appendChild(el("div", "stage-arrow", "⟶"));
    });
  }

  /* ========================================================
   * SECTION 04. Interactive WBS Gantt
   * ====================================================== */
  function dayWidth() {
    return state.view === "week" ? 26 : 9;
  }

  function visibleTasks() {
    return TASKS.filter((t) => {
      if (state.stage) {
        const st = STAGES.find((s) => s.id === state.stage);
        if (!st.phaseNos.includes(t.phaseNo)) return false;
      }
      if (state.owner !== "all" && !t.owner.includes(state.owner)) return false;
      if (state.status !== "all" && statusBucket(taskStatus(t)) !== state.status) return false;
      if (state.search && !t.task.toLowerCase().includes(state.search.toLowerCase())) return false;
      return true;
    });
  }

  function renderGanttHeader() {
    const w = dayWidth();
    const monthsRow = $("#ganttMonths");
    const daysRow = $("#ganttDays");
    monthsRow.innerHTML = "";
    daysRow.innerHTML = "";

    let cur = new Date(PROJ_START);
    let monthStart = 0;
    for (let i = 0; i <= TOTAL_DAYS; i++) {
      const isLast = i === TOTAL_DAYS;
      if (isLast || (i > 0 && cur.getDate() === 1)) {
        const span = i - monthStart;
        const prev = new Date(PROJ_START.getTime() + monthStart * DAY);
        const m = el("div", "gm-cell");
        m.style.width = span * w + "px";
        m.textContent = prev.getMonth() + 1 + "월";
        monthsRow.appendChild(m);
        monthStart = i;
      }
      if (!isLast) {
        const cell = el("div", "gd-cell" + (cur.getDay() === 0 || cur.getDay() === 6 ? " weekend" : ""));
        cell.style.width = w + "px";
        if (state.view === "week") cell.textContent = cur.getDate();
        else if (cur.getDay() === 1) cell.classList.add("week-tick");
        daysRow.appendChild(cell);
        cur = new Date(cur.getTime() + DAY);
      }
    }
  }

  function barFor(startStr, endStr) {
    const w = dayWidth();
    const s = dayIdx(d(startStr));
    const days = Math.round((d(endStr) - d(startStr)) / DAY) + 1;
    return { left: s * w, width: Math.max(days * w - 2, 6) };
  }

  function renderGantt() {
    renderGanttHeader();
    const w = dayWidth();
    const body = $("#ganttBody");
    body.innerHTML = "";
    $("#ganttTimeline").style.width = TOTAL_DAYS * w + "px";

    const tasks = visibleTasks();
    const byPhase = new Map();
    tasks.forEach((t) => {
      if (!byPhase.has(t.phaseNo)) byPhase.set(t.phaseNo, []);
      byPhase.get(t.phaseNo).push(t);
    });

    let firstMatch = null;

    PHASES.forEach((p) => {
      const list = byPhase.get(p.no);
      if (!list || !list.length) return;
      const open = state.expanded.has(p.no);

      /* Phase row */
      const minS = list.reduce((a, t) => (t.startDate < a ? t.startDate : a), list[0].startDate);
      const maxE = list.reduce((a, t) => (t.endDate > a ? t.endDate : a), list[0].endDate);
      const row = el("div", "g-row phase-row" + (open ? " open" : ""));
      const label = el("div", "g-label phase-label");
      label.innerHTML =
        '<span class="caret">' + (open ? "▼" : "▶") + "</span>" +
        '<span class="p-name">' + p.name + "</span>" +
        '<span class="p-count">' + list.length + "</span>";
      label.addEventListener("click", () => {
        state.expanded.has(p.no) ? state.expanded.delete(p.no) : state.expanded.add(p.no);
        renderGantt();
      });
      row.appendChild(label);

      const track = el("div", "g-track");
      track.style.width = TOTAL_DAYS * w + "px";
      const pb = barFor(minS, maxE);
      const pbar = el("div", "g-bar phase-bar");
      pbar.style.left = pb.left + "px";
      pbar.style.width = pb.width + "px";
      track.appendChild(pbar);
      list.filter((t) => t.milestone).forEach((t) => {
        track.appendChild(diamond(t, w));
      });
      row.appendChild(track);
      body.appendChild(row);

      /* Task rows */
      if (open) {
        list.forEach((t) => {
          const stKey = taskStatus(t);
          const meta = STATUS_META[stKey];
          const trow = el("div", "g-row task-row" + (state.search ? " hit" : ""));
          trow.dataset.taskId = t.id;
          if (!firstMatch && state.search) firstMatch = trow;

          const tlabel = el("div", "g-label task-label");
          tlabel.innerHTML =
            '<span class="t-name">' + t.task + "</span>" +
            '<span class="t-owner">' + t.owner + "</span>" +
            '<span class="t-dates detail-only">' + fmtMD(d(t.startDate)) + "→" + fmtMD(d(t.endDate)) + " · " + t.duration + "일</span>" +
            '<span class="t-status detail-only ' + meta.cls + '">' + meta.label + "</span>" +
            '<span class="t-progress detail-only">' + (t.actualProgress !== null ? t.actualProgress + "%" : "–") + "</span>";
          tlabel.addEventListener("click", () => openDrawer(t));
          trow.appendChild(tlabel);

          const ttrack = el("div", "g-track");
          ttrack.style.width = TOTAL_DAYS * w + "px";
          const b = barFor(t.startDate, t.endDate);
          const bar = el("div", "g-bar task-bar " + meta.cls);
          bar.style.left = b.left + "px";
          bar.style.width = b.width + "px";
          if (t.actualProgress !== null) {
            const fill = el("div", "g-bar-fill");
            fill.style.width = t.actualProgress + "%";
            bar.appendChild(fill);
          }
          bar.addEventListener("click", () => openDrawer(t));
          bar.addEventListener("mousemove", (e) => showTooltip(e, t, meta));
          bar.addEventListener("mouseleave", hideTooltip);
          ttrack.appendChild(bar);
          if (t.milestone) ttrack.appendChild(diamond(t, w));
          trow.appendChild(ttrack);
          body.appendChild(trow);
        });
      }
    });

    if (!body.children.length) {
      body.appendChild(el("div", "g-empty", "조건에 해당하는 과업이 없습니다."));
    }

    renderTodayLine();
    $("#taskCount").textContent = tasks.length + " / " + PROJECT.totalTasks + " 과업";
    if (firstMatch) firstMatch.scrollIntoView({ block: "nearest" });
  }

  function diamond(t, w) {
    const idx = dayIdx(d(t.endDate));
    const dm = el("div", "g-diamond", "◆");
    dm.style.left = idx * w + w / 2 + "px";
    dm.title = t.milestone + " (" + fmtMD(d(t.endDate)) + ")";
    dm.addEventListener("click", (e) => {
      e.stopPropagation();
      openDrawer(t);
    });
    return dm;
  }

  function renderTodayLine() {
    const wrap = $("#ganttTimeline");
    $$(".today-line, .today-flag", wrap).forEach((n) => n.remove());
    if (TODAY < PROJ_START || TODAY > PROJ_END) return;
    const w = dayWidth();
    const x = dayIdx(TODAY) * w + w / 2;
    const line = el("div", "today-line");
    line.style.left = x + "px";
    const flag = el("div", "today-flag", "TODAY " + fmtMD(TODAY));
    flag.style.left = x + "px";
    wrap.appendChild(line);
    wrap.appendChild(flag);
  }

  function scrollToToday() {
    const scroller = $("#ganttScroll");
    const w = dayWidth();
    const x = dayIdx(TODAY) * w;
    scroller.scrollTo({ left: Math.max(x - scroller.clientWidth / 2 + 150, 0), behavior: "smooth" });
  }

  /* ---------- Tooltip ---------- */
  const tooltip = el("div", "tooltip");
  document.body.appendChild(tooltip);
  function showTooltip(e, t, meta) {
    tooltip.innerHTML =
      '<div class="tt-title">' + t.task + "</div>" +
      '<div class="tt-row"><span>담당</span>' + t.owner + "</div>" +
      '<div class="tt-row"><span>기간</span>' + fmtMD(d(t.startDate)) + " → " + fmtMD(d(t.endDate)) + "</div>" +
      '<div class="tt-row"><span>산출물</span>' + (t.deliverable || "-") + "</div>" +
      '<div class="tt-row"><span>상태</span>' + meta.label + (meta.real ? "" : " <em>(일정 기준)</em>") + "</div>";
    tooltip.style.display = "block";
    const pad = 14;
    let x = e.clientX + pad, y = e.clientY + pad;
    const r = tooltip.getBoundingClientRect();
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - pad;
    if (y + r.height > innerHeight - 8) y = e.clientY - r.height - pad;
    tooltip.style.left = x + "px";
    tooltip.style.top = y + "px";
  }
  function hideTooltip() {
    tooltip.style.display = "none";
  }

  /* ---------- Controls ---------- */
  function syncStageButtons() {
    $$("#stageFilter button").forEach((b) => b.classList.toggle("active", Number(b.dataset.stage) === state.stage));
  }
  function resetFilters() {
    state.stage = 0;
    state.owner = "all";
    state.status = "all";
    state.search = "";
    $("#filterOwner").value = "all";
    $("#filterStatus").value = "all";
    $("#searchBox").value = "";
    syncStageButtons();
    renderGantt();
  }

  function renderControls() {
    $$("#stageFilter button").forEach((b) =>
      b.addEventListener("click", () => {
        state.stage = Number(b.dataset.stage);
        syncStageButtons();
        renderGantt();
      })
    );
    syncStageButtons();

    const owners = ["기획팀", "외주디자이너", "개발팀", "디자인팀", "QA팀", "운영팀", "도서관", "전체"];
    const sel = $("#filterOwner");
    owners.forEach((o) => {
      const opt = el("option");
      opt.value = o;
      opt.textContent = o;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", () => {
      state.owner = sel.value;
      renderGantt();
    });

    $("#filterStatus").addEventListener("change", (e) => {
      state.status = e.target.value;
      renderGantt();
    });

    $("#btnMonth").addEventListener("click", () => setView("month"));
    $("#btnWeek").addEventListener("click", () => setView("week"));
    $("#btnToday").addEventListener("click", scrollToToday);
    $("#btnResetFilter").addEventListener("click", resetFilters);

    let debounce;
    $("#searchBox").addEventListener("input", (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        state.search = e.target.value.trim();
        if (state.search) state.expanded = new Set(PHASES.map((p) => p.no));
        renderGantt();
      }, 200);
    });
  }

  function setView(v) {
    state.view = v;
    $("#btnMonth").classList.toggle("active", v === "month");
    $("#btnWeek").classList.toggle("active", v === "week");
    renderGantt();
  }

  /* ========================================================
   * SECTION 05. Key Milestones Timeline
   * ====================================================== */
  function renderMilestones() {
    const wrap = $("#msTimeline");
    wrap.innerHTML = "";
    const next = nextMilestone();
    MILESTONES.forEach((m, i) => {
      const md = d(m.date);
      const past = md < TODAY;
      const isNext = m === next;
      const node = el("div", "ms-item" + (past ? " past" : "") + (isNext ? " next" : ""));
      node.innerHTML =
        '<div class="ms-diamond">◆</div>' +
        '<div class="ms-date">' + fmtMD(md) + "</div>" +
        '<div class="ms-title">' + m.title + "</div>" +
        '<div class="ms-dday">' + (past ? "완료 구간" : dday(md)) + "</div>";
      node.title = m.group + " · " + m.note;
      node.addEventListener("click", () => jumpToMilestone(m));
      wrap.appendChild(node);
      if (i < MILESTONES.length - 1) wrap.appendChild(el("div", "ms-arrow", "→"));
    });
  }

  function jumpToMilestone(m) {
    const task = TASKS.find((t) => t.id === m.taskId);
    if (!task) return;
    state.expanded.add(task.phaseNo);
    renderGantt();
    $("#gantt-section").scrollIntoView({ behavior: "smooth" });
    const scroller = $("#ganttScroll");
    const w = dayWidth();
    const x = dayIdx(d(m.date)) * w;
    scroller.scrollTo({ left: Math.max(x - scroller.clientWidth / 2 + 150, 0), behavior: "smooth" });
    setTimeout(() => {
      const row = $('.task-row[data-task-id="' + task.id + '"]');
      if (row) {
        row.classList.add("highlight");
        setTimeout(() => row.classList.remove("highlight"), 2000);
      }
      openDrawer(task, m);
    }, 350);
  }

  /* ========================================================
   * SECTION 06. Current Focus
   * ====================================================== */
  function renderFocus() {
    const wrap = $("#focusList");
    const current = TASKS.filter((t) => d(t.startDate) <= TODAY && TODAY <= d(t.endDate));
    $("#focusCount").textContent = current.length
      ? "현재 " + current.length + "개 업무 병행 일정"
      : "오늘 일정 구간에 해당하는 과업 없음";
    wrap.innerHTML = "";
    current.forEach((t) => {
      const item = el("div", "focus-item");
      item.innerHTML =
        '<span class="focus-phase">' + PHASES.find((p) => p.no === t.phaseNo).name + "</span>" +
        '<span class="focus-task">' + t.task + "</span>" +
        '<span class="focus-owner">' + t.owner + "</span>" +
        '<span class="focus-period">' + fmtMD(d(t.startDate)) + " → " + fmtMD(d(t.endDate)) + "</span>";
      item.addEventListener("click", () => openDrawer(t));
      wrap.appendChild(item);
    });
  }

  /* ========================================================
   * SECTION 07. Risk & Decision
   * ====================================================== */
  function renderRisk() {
    const wrap = $("#riskList");
    wrap.innerHTML = "";
    RISKS.forEach((r) => {
      const card = el("div", "risk-card");
      card.innerHTML =
        '<div class="risk-head"><span class="risk-badge">주의</span><span class="risk-cat">' + r.category + "</span></div>" +
        '<div class="risk-title">' + r.title + "</div>" +
        (r.highlight ? '<div class="risk-highlight">' + r.highlight + "</div>" : "") +
        '<div class="risk-detail">' + r.detail + "</div>" +
        '<div class="risk-response"><b>대응</b> ' + r.response + "</div>";
      wrap.appendChild(card);
    });

    const decisions = TASKS.filter((t) => t.decisionRequired);
    const dwrap = $("#decisionBody");
    if (decisions.length) {
      $("#decisionCount").textContent = decisions.length;
      dwrap.innerHTML = "";
      decisions.forEach((t) => {
        const item = el("div", "decision-item", t.task);
        item.addEventListener("click", () => openDrawer(t));
        dwrap.appendChild(item);
      });
    } else {
      $("#decisionCount").textContent = "0";
      dwrap.innerHTML = '<div class="decision-empty">현재 대표 확인 필요사항 없음</div>';
    }
  }

  /* ========================================================
   * 08. Task Detail Drawer
   * ====================================================== */
  function openDrawer(t, milestoneInfo) {
    const stKey = taskStatus(t);
    const meta = STATUS_META[stKey];
    $("#drawerTitle").textContent = t.task;
    const rows = [
      ["Phase", PHASES.find((p) => p.no === t.phaseNo).name],
      ["담당자", t.owner],
      ["기간", fmtMD(d(t.startDate)) + " → " + fmtMD(d(t.endDate)) + " (" + t.duration + "일)"],
      ["현재 상태", meta.label + (meta.real ? "" : " (일정 기준 자동 표시)")],
      ["실제 진행률", t.actualProgress !== null ? t.actualProgress + "%" : "미입력"],
      ["산출물", t.deliverable || "-"],
      ["마일스톤", t.milestone ? t.milestone + (milestoneInfo ? " — " + milestoneInfo.note : "") : "-"],
      ["주요 이슈", t.issue || "-"],
      ["다음 액션", t.nextAction || "-"],
      ["대표 확인 필요", t.decisionRequired ? "필요" : "-"],
      ["최종 업데이트", t.lastUpdated || "-"],
    ];
    const body = $("#drawerBody");
    body.innerHTML = "";
    rows.forEach(([k, v]) => {
      const r = el("div", "drawer-row");
      r.innerHTML = "<span>" + k + "</span><div>" + v + "</div>";
      body.appendChild(r);
    });
    if (t.actualProgress !== null) {
      const pb = el("div", "drawer-progress");
      pb.innerHTML = '<div class="drawer-progress-fill" style="width:' + t.actualProgress + '%"></div>';
      body.insertBefore(pb, body.children[5]);
    }
    $("#drawer").classList.add("open");
    $("#drawerBackdrop").classList.add("open");
  }
  function closeDrawer() {
    $("#drawer").classList.remove("open");
    $("#drawerBackdrop").classList.remove("open");
  }

  /* ========================================================
   * Project position mini-timeline (헤더 하단)
   * ====================================================== */
  function renderPositionBar() {
    const pct = Math.min(Math.max(((dayIdx(TODAY) + 0.5) / TOTAL_DAYS) * 100, 0), 100);
    $("#posPointer").style.left = pct + "%";
    $("#posFill").style.width = pct + "%";
  }

  /* ========================================================
   * Init
   * ====================================================== */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  renderHeader();
  renderSummary();
  renderRoadmap();
  renderControls();
  renderGantt();
  renderMilestones();
  renderFocus();
  renderRisk();
  renderPositionBar();
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerBackdrop").addEventListener("click", closeDrawer);
  $("#btnShowGantt") && $("#btnShowGantt").addEventListener("click", () => {
    $("#gantt-section").classList.add("mobile-visible");
    $("#gantt-section").scrollIntoView({ behavior: "smooth" });
  });
  scrollToToday();
})();

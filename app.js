(function () {
  "use strict";

  const STORE_KEY = "ai-trainer.v1";

  const WEEKS = [
    { id: "week0", n: 0, title: "Python from Zero", deck: 50, file: null,
      tagline: "Set up the tools, run your first script, read a traceback." },
    { id: "week1", n: 1, title: "AI and Agents", deck: 35, file: "ai_week1_agent_project.py",
      tagline: "Percepts, actions, environments — and why a reflex agent gets stuck." },
    { id: "week2", n: 2, title: "Search and Constraint Solving", deck: 34, file: "ai_week2_search_csp_project.py",
      tagline: "BFS, DFS, UCS, A* and backtracking on the campus map." },
    { id: "week3", n: 3, title: "Game Search and Planning", deck: 36, file: "ai_week3_game_planning_project.py",
      tagline: "Minimax, alpha-beta pruning and planning with preconditions." },
    { id: "week4", n: 4, title: "Knowledge Representation and Logic", deck: 35, file: "ai_week4_logic_reasoning_project.py",
      tagline: "Truth tables, forward and backward chaining, unification." },
    { id: "week5", n: 5, title: "Probability and Bayesian Reasoning", deck: 34, file: "ai_week5_probability_bayes_project.py",
      tagline: "Bayes' rule, Bayesian networks, belief updates over time." },
    { id: "week6", n: 6, title: "Decision Making, MDPs & RL", deck: 35, file: "ai_week6_decision_mdp_rl_project.py",
      tagline: "Utility, MDPs, value iteration and Q-learning.", ready: true },
    { id: "week7", n: 7, title: "Machine Learning & Neural Networks", deck: 36, file: "ai_week7_neural_networks.py",
      tagline: "Linear models, logistic regression and a small MLP." },
    { id: "week8", n: 8, title: "Integrated AI Systems", deck: 35, file: "ai_week8_integrated_ai_project.py",
      tagline: "NLP, robot selection, multi-agent assignment and ethics." },
    { id: "week9", n: 9, title: "CampusAI V6 prototype", deck: 65, file: "CampusAI_V6/",
      tagline: "The integrated prototype: every week's algorithm in one project." },
  ];

  const state = {
    page: "week0",
    answers: {},
    examStart: null,
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const view = $("#view");

  /* ---------------- storage ---------------- */

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      state.answers = raw.answers || {};
      state.examStart = raw.examStart || null;
    } catch (err) {
      state.answers = {};
    }
  }

  function save() {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({ answers: state.answers, examStart: state.examStart })
      );
    } catch (err) {
      /* private mode: keep working in memory */
    }
  }

  /* ---------------- helpers ---------------- */

  function weekData(page) {
    const w = WEEKS.find((x) => x.id === page);
    if (!w) return null;
    return window["WEEK" + w.n] || null;
  }

  function allQuestions(page) {
    if (page === "exam") return window.EXAM.sections.flatMap((s) => s.questions);
    const data = weekData(page);
    return data ? data.sections.flatMap((s) => s.questions || []) : [];
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const PY_KEYWORDS =
    "def|return|for|in|if|elif|else|while|import|from|class|True|False|None|not|and|or|try|except|with|as|lambda|yield|break|continue|pass|raise|is";
  const PY_TOKEN = new RegExp(
    "(#[^\\n]*)|(\"\"\"[\\s\\S]*?\"\"\"|\"[^\"\\n]*\"|'[^'\\n]*')|\\b(" +
      PY_KEYWORDS +
      ")\\b|\\b(\\d+(?:\\.\\d+)?)\\b",
    "g"
  );

  function highlight(code, lang) {
    if (lang === "text") return esc(code);
    let out = "";
    let last = 0;
    let m;
    PY_TOKEN.lastIndex = 0;
    while ((m = PY_TOKEN.exec(code)) !== null) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? "cm" : m[2] ? "st" : m[3] ? "kw" : "num";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    out += esc(code.slice(last));
    return out;
  }

  function codeBlock(code) {
    const lang = code.lang || "python";
    return `
      <div class="codecard">
        <div class="codecard-head">
          <span class="file">${esc(code.file || "")}</span>
          <span class="lines">${esc(code.lines || "")}</span>
        </div>
        <pre><code>${highlight(code.src, lang)}</code></pre>
      </div>`;
  }

  /* ---------------- question engine ---------------- */

  function getAnswer(q) {
    return state.answers[q.id] || null;
  }

  function record(q, value, ok) {
    state.answers[q.id] = { v: value, ok: ok };
    save();
    updateRailProgress();
  }

  function isAnswered(q) {
    return !!state.answers[q.id];
  }

  function optionClass(q, i, ans) {
    if (!ans) return "";
    const opt = q.options[i];
    if (opt.correct) return "right";
    if (ans.v === i) return "picked-wrong dim";
    return "dim";
  }

  function workingHTML(q) {
    if (!q.steps || !q.steps.length) return "";
    return `
      <div class="steps">
        <h5>Working</h5>
        <ol>${q.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      </div>`;
  }

  function verdictHTML(q, ans) {
    if (!ans) return "";
    const marks = q.marks || 1;
    const head = ans.ok
      ? `Correct — ${marks} / ${marks} marks`
      : `Not quite — 0 / ${marks} marks`;
    let fix = "";
    if (!ans.ok) {
      if (q.type === "numeric") {
        fix = `<p><b>Correct answer:</b> ${q.answer}${q.unit ? " " + q.unit : ""}</p>`;
      } else {
        const idx = q.options.findIndex((o) => o.correct);
        fix = `<p><b>Correct answer:</b> ${String.fromCharCode(65 + idx)}. ${
          q.options[idx].text
        }</p>`;
      }
    }
    const reasonLabel = q.reason
      ? "Model reason — write a sentence like this in the exam"
      : "Why";
    return `
      <div class="verdict ${ans.ok ? "ok" : "no"}">
        <div class="head">${head}</div>
        ${fix}
        <p><b>${reasonLabel}:</b> ${q.explain || ""}</p>
        ${workingHTML(q)}
      </div>`;
  }

  function questionHTML(q, opts) {
    const ans = getAnswer(q);
    const marks = q.marks || 1;
    const tag = q.tag || "Check";
    let body = "";

    if (q.code) {
      const snippet = typeof q.code === "string" ? q.code : q.code.src;
      body += `<div class="q-code"><pre><code>${highlight(snippet, "python")}</code></pre></div>`;
    }

    if (q.type === "numeric") {
      body += `
        <div class="numeric-row">
          <input type="text" inputmode="decimal" data-num="${q.id}"
            placeholder="your answer"
            ${ans ? `value="${ans.v}" disabled` : ""}
            aria-label="Your numeric answer" />
          ${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ""}
          ${ans ? "" : `<button class="btn" data-check="${q.id}">Check</button>`}
        </div>`;
    } else {
      const letters = ["A", "B", "C", "D", "E"];
      body += `<div class="options">${q.options
        .map((o, i) => {
          const cls = optionClass(q, i, ans);
          return `
            <button class="opt ${cls}" data-qid="${q.id}" data-i="${i}"
              ${ans ? "disabled" : ""}>
              <span class="letter">${letters[i]}</span>
              <span class="txt">${o.text}
                ${ans ? `<span class="why">${o.why}</span>` : ""}
              </span>
            </button>`;
        })
        .join("")}</div>`;
    }

    return `
      <article class="q ${ans ? "answered" : ""}" data-qid="${q.id}">
        <div class="q-head">
          <span class="q-tag">${opts && opts.label ? opts.label + " · " : ""}${tag}</span>
          <span class="q-marks">${marks} ${marks === 1 ? "mark" : "marks"}</span>
        </div>
        ${q.num ? `<div class="part-label">Question ${q.num}</div>` : ""}
        <p class="q-prompt">${q.prompt}</p>
        ${body}
        ${verdictHTML(q, ans)}
      </article>`;
  }

  /* ---------------- page rendering ---------------- */

  function sectionHTML(sec, deckIdx) {
    const paras = sec.body
      .map((p) => (p.trim().startsWith("<") ? p : `<p>${p}</p>`))
      .join("");

    const slides = (sec.slides || [])
      .map(
        (s) => `
        <figure data-slide="${s.n}" data-cap="${esc(s.cap || "")}">
          <img src="slides/c${deckIdx}/s${String(s.n).padStart(2, "0")}.jpg"
               alt="Professor slide ${s.n}: ${esc(s.cap || "")}" loading="lazy" />
          <figcaption>Slide ${s.n} · ${esc(s.cap || "")}</figcaption>
        </figure>`
      )
      .join("");

    const keypoints = sec.keypoints
      ? `<div class="keypoints"><h4>Keep these</h4><ul>${sec.keypoints
          .map((k) => `<li>${k}</li>`)
          .join("")}</ul></div>`
      : "";

    const questions = (sec.questions || []).length
      ? `<div class="practice">
           <div class="practice-label">Check yourself</div>
           ${sec.questions.map((q) => questionHTML(q)).join("")}
         </div>`
      : "";

    return `
      <section class="section" id="${sec.id}">
        <div class="section-head">
          <span class="section-num">${sec.num}</span>
          <h2>${sec.title}</h2>
        </div>
        ${paras}
        ${slides ? `<div class="slides">${slides}</div>` : ""}
        ${keypoints}
        ${sec.code ? codeBlock(sec.code) : ""}
        ${sec.code && sec.code.note ? `<p>${sec.code.note}</p>` : ""}
        ${questions}
      </section>`;
  }

  function weekPageHTML(week, data) {
    const next = WEEKS.find((w) => w.n === week.n + 1);
    const nextLine = next
      ? `Next up: <b>Week ${next.n} — ${next.title}</b>, then the full sample paper.`
      : `That is the last class. Now take the <b>sample paper</b> in exam conditions.`;
    return `
      <div class="view-inner">
        <p class="eyebrow">Week ${week.n} · ${data.date || "class order"}</p>
        <h1>${week.title}</h1>
        <p class="lede">${data.tagline}</p>
        <div class="chips">${(data.chips || []).map((c) => `<span class="chip">${c}</span>`).join("")}</div>
        <div class="objectives">
          <h2>By the end of this week you can</h2>
          <ol>${data.objectives.map((o) => `<li>${o}</li>`).join("")}</ol>
        </div>
        ${data.sections.map((s) => sectionHTML(s, week.n)).join("")}
        <hr class="week-divider" />
        <p class="lede">${nextLine}</p>
      </div>`;
  }

  function placeholderHTML(week) {
    return `
      <div class="view-inner">
        <p class="eyebrow">Week ${week.n} · queued</p>
        <h1>${week.title}</h1>
        <p class="lede">${week.tagline}</p>
        <div class="chips">
          <span class="chip"><b>${week.deck}</b> professor slides</span>
          ${week.file ? `<span class="chip"><b>${esc(week.file)}</b></span>` : ""}
        </div>
        <div class="placeholder">
          <h3>This week's lesson is not written yet</h3>
          <p>
            Week 6 is the pilot: it is finished, and it shows exactly what every other week will look like.
            When this page is built it will follow the professor's ${week.deck} slides in page order, quote the
            matching code with line numbers, and end each concept with interactive checks.
          </p>
          <ul>
            <li>Concept sections built from the slide deck, one idea at a time.</li>
            <li>Every slide image available at full size, in class order.</li>
            <li>Code quoted from ${week.file ? `<code>${esc(week.file)}</code>` : "the week's project"} with line references.</li>
            <li>Exam-style checks with a reason for every option.</li>
          </ul>
          <span class="soon">Queued after Week 6 is approved</span>
        </div>
      </div>`;
  }

  /* ---------------- exam ---------------- */

  function examHeaderHTML() {
    return `
      <div class="exam-bar">
        <span class="timer" id="examTimer">120:00</span>
        <span class="score" id="examScore">0 questions answered</span>
        <span style="flex:1"></span>
        <button class="btn" id="gradeBtn">Grade my paper</button>
        <button class="btn ghost" id="resetExam">Reset</button>
      </div>`;
  }

  function examPageHTML() {
    const ex = window.EXAM;
    const sections = ex.sections
      .map((sec) => {
        const marks = sec.questions.reduce((s, q) => s + (q.marks || 1), 0);
        return `
          <section class="exam-section">
            <div class="exam-section-head">
              <h2>Section ${sec.roman} — ${sec.title}</h2>
              <span>${marks} marks</span>
            </div>
            <p>${sec.blurb || ""}</p>
            <div class="parts">
              ${sec.questions.map((q) => questionHTML(q)).join("")}
            </div>
          </section>`;
      })
      .join("");

    return `
      <div class="view-inner">
        <div id="examTop"></div>
        <div class="paper-head">
          <p class="eyebrow">Practice paper · closed book</p>
          <h1>${ex.title}</h1>
          <p class="lede">${ex.subtitle}</p>
          <div class="chips">
            <span class="chip"><b>${ex.total}</b> marks</span>
            <span class="chip"><b>${ex.durationMin}</b> minutes</span>
            <span class="chip"><b>5</b> sections</span>
            <span class="chip">Week 6 pilot companion</span>
          </div>
          <p>${ex.intro}</p>
        </div>
        <div id="gradeOut"></div>
        ${sections}
      </div>`;
  }

  function startTimer() {
    clearInterval(window.__examTick);
    if (!state.examStart) {
      state.examStart = Date.now();
      save();
    }
    const tick = () => {
      const el = $("#examTimer");
      if (!el) return;
      const left = window.EXAM.durationMin * 60000 - (Date.now() - state.examStart);
      const s = Math.max(0, Math.floor(Math.abs(left) / 1000));
      const mm = String(Math.floor(s / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      el.textContent = left >= 0 ? `${mm}:${ss}` : `+${mm}:${ss}`;
    };
    tick();
    window.__examTick = setInterval(tick, 1000);
  }

  function examStats() {
    const qs = allQuestions("exam");
    const answered = qs.filter(isAnswered);
    const score = answered.reduce((s, q) => s + (getAnswer(q).ok ? q.marks || 1 : 0), 0);
    return { qs, answered, score };
  }

  function updateExamHud() {
    const el = $("#examScore");
    if (!el) return;
    const { answered, score } = examStats();
    el.innerHTML = `${answered.length} answered · <b>${score}</b> / ${window.EXAM.total} marks so far`;
  }

  function gradeExam() {
    const rows = window.EXAM.sections.map((sec) => {
      const max = sec.questions.reduce((s, q) => s + (q.marks || 1), 0);
      const got = sec.questions.reduce(
        (s, q) => s + (isAnswered(q) && getAnswer(q).ok ? q.marks || 1 : 0),
        0
      );
      return { roman: sec.roman, title: sec.title, got, max };
    });
    const total = rows.reduce((s, r) => s + r.got, 0);
    const { answered, qs } = examStats();
    const pct = Math.round((total / window.EXAM.total) * 100);
    const out = $("#gradeOut");
    if (!out) return;
    out.innerHTML = `
      <div class="objectives" style="margin:26px 0 34px">
        <h2>Your mark</h2>
        <p style="font-family:var(--serif);font-size:38px;margin:0 0 4px">${total} <span style="font-size:18px;color:var(--ink-faint)">/ 100</span></p>
        <p style="margin:0 0 14px;color:var(--ink-soft)">${pct}% · ${answered.length} of ${qs.length} parts attempted</p>
        <div class="bar" style="height:7px"><i style="width:${pct}%"></i></div>
        <table style="width:100%;margin-top:16px;border-collapse:collapse;font-size:14px">
          <tbody>
            ${rows
              .map(
                (r) => `<tr>
                  <td style="padding:6px 0;border-bottom:1px solid var(--line-soft)">Section ${r.roman} · ${r.title}</td>
                  <td style="padding:6px 0;border-bottom:1px solid var(--line-soft);text-align:right;font-family:var(--mono)">${r.got} / ${r.max}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
        <p style="margin:14px 0 0;font-size:13.5px;color:var(--ink-soft)">
          Unanswered parts score zero. In the real paper, method marks still apply — here each box is all-or-nothing,
          so use the working under each question to check where you lost the step.
        </p>
      </div>`;
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetExam() {
    allQuestions("exam").forEach((q) => delete state.answers[q.id]);
    state.examStart = null;
    save();
    render("exam");
  }

  /* ---------------- rail ---------------- */

  function railItemHTML(item, active) {
    const dotClass = item.done ? "done" : "";
    return `
      <button class="rail-item ${active ? "active" : ""} ${item.soft ? "soft" : ""}"
        data-page="${item.id}">
        <span class="n">${item.label}</span>
        <span class="t">${item.title}</span>
        <span class="dot ${dotClass}"></span>
      </button>`;
  }

  function buildRail() {
    const nav = $("#railNav");
    const items = WEEKS.map((w) => {
      const qs = allQuestions(w.id);
      const done = qs.length > 0 && qs.every(isAnswered);
      return {
        id: w.id,
        label: "W" + String(w.n).padStart(2, "0"),
        title: w.title,
        done: done,
        soft: !weekData(w.id),
      };
    });
    items.push({
      id: "exam",
      label: "EXAM",
      title: "Sample paper · 100 marks",
      done: allQuestions("exam").every(isAnswered),
      soft: false,
    });
    nav.innerHTML = items.map((i) => railItemHTML(i, i.id === state.page)).join("");
  }

  function updateRailProgress() {
    buildRail();
    const qs = [...WEEKS.flatMap((w) => allQuestions(w.id)), ...allQuestions("exam")];
    const answered = qs.filter(isAnswered);
    const pct = qs.length ? Math.round((answered.length / qs.length) * 100) : 0;
    $("#railPct").textContent = pct + "%";
    $("#railBar").style.width = pct + "%";
    if (state.page === "exam") updateExamHud();
  }

  /* ---------------- routing ---------------- */

  function render(page) {
    clearInterval(window.__examTick);
    state.page = page;
    const week = WEEKS.find((w) => w.id === page);
    const data = weekData(page);

    if (page === "exam") {
      view.innerHTML = examHeaderHTML() + examPageHTML();
      startTimer();
      updateExamHud();
    } else if (week && data) {
      view.innerHTML = weekPageHTML(week, data);
    } else if (week) {
      view.innerHTML = placeholderHTML(week);
    }

    buildRail();
    updateRailProgress();
    window.scrollTo(0, 0);
    document.title = week
      ? `Week ${week.n} · ${week.title} — AI Trainer`
      : "Sample paper — AI Trainer";
    $("#rail").classList.remove("open");
  }

  function go(page) {
    if (pageFromHash() === page && location.hash) {
      render(page);
      return;
    }
    location.hash = "#/" + page;
  }

  function pageFromHash() {
    const id = (location.hash || "").replace(/^#\//, "");
    if (id === "exam") return "exam";
    return WEEKS.some((w) => w.id === id) ? id : "week0";
  }

  /* ---------------- lightbox ---------------- */

  const lb = {
    el: null,
    list: [],
    i: 0,
    open(src, cap, list, index) {
      this.el = this.el || $("#lightbox");
      this.list = list;
      this.i = index;
      $("#lbImg").src = src;
      $("#lbCaption").textContent = cap;
      this.el.hidden = false;
    },
    step(d) {
      if (!this.list.length) return;
      this.i = (this.i + d + this.list.length) % this.list.length;
      const item = this.list[this.i];
      $("#lbImg").src = item.src;
      $("#lbCaption").textContent = item.cap;
    },
    close() {
      (this.el || $("#lightbox")).hidden = true;
    },
  };

  /* ---------------- events ---------------- */

  document.addEventListener("click", (e) => {
    const railItem = e.target.closest("[data-page]");
    if (railItem) {
      go(railItem.dataset.page);
      return;
    }

    const opt = e.target.closest(".opt");
    if (opt && !opt.disabled) {
      const qid = opt.dataset.qid;
      const q = allQuestions(state.page).find((x) => x.id === qid);
      const i = Number(opt.dataset.i);
      if (!q) return;
      const ok = !!q.options[i].correct;
      record(q, i, ok);
      const card = opt.closest(".q");
      card.outerHTML = questionHTML(q);
      updateExamHud();
      return;
    }

    const check = e.target.closest("[data-check]");
    if (check) {
      const qid = check.dataset.check;
      const q = allQuestions(state.page).find((x) => x.id === qid);
      const input = document.querySelector(`[data-num="${qid}"]`);
      if (!q || !input) return;
      const val = parseFloat(String(input.value).replace(",", ".").replace("−", "-"));
      if (Number.isNaN(val)) {
        input.focus();
        return;
      }
      const ok = Math.abs(val - q.answer) <= (q.tol != null ? q.tol : 0.01);
      record(q, val, ok);
      const card = input.closest(".q");
      card.outerHTML = questionHTML(q);
      updateExamHud();
      return;
    }

    const fig = e.target.closest(".slides figure");
    if (fig) {
      const strip = [...fig.parentElement.querySelectorAll("figure")];
      const list = strip.map((f) => ({
        src: f.querySelector("img").src,
        cap: `Slide ${f.dataset.slide} · ${f.dataset.cap}`,
      }));
      lb.open(
        fig.querySelector("img").src,
        `Slide ${fig.dataset.slide} · ${fig.dataset.cap}`,
        list,
        strip.indexOf(fig)
      );
      return;
    }

    if (e.target.id === "lbClose") lb.close();
    if (e.target.id === "lbPrev") lb.step(-1);
    if (e.target.id === "lbNext") lb.step(1);
    if (e.target.classList.contains("lightbox")) lb.close();

    if (e.target.id === "gradeBtn") gradeExam();
    if (e.target.id === "resetExam") resetExam();
    if (e.target.id === "railToggle") $("#rail").classList.toggle("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb.close();
    if (!$("#lightbox").hidden) {
      if (e.key === "ArrowRight") lb.step(1);
      if (e.key === "ArrowLeft") lb.step(-1);
      return;
    }
    if (e.key === "Enter" && e.target.matches("[data-num]")) {
      const btn = document.querySelector(`[data-check="${e.target.dataset.num}"]`);
      if (btn) btn.click();
    }
  });

  window.addEventListener("hashchange", () => render(pageFromHash()));

  /* ---------------- boot ---------------- */

  load();
  render(pageFromHash());
})();

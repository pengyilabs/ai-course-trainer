(function () {
  "use strict";

  /* v2: numeric questions became pick-one, so a stored typed number can no
     longer be read as an option index. Old answers are dropped once. */
  const STORE_KEY = "ai-trainer.v2";

  /* The eight modules come from the Week 1 deck, slide 2 ("Main Course Line").
     Week 0 is optional preparation; Week 9 is the capstone that runs all eight. */
  const WEEKS = [
    { id: "week0", n: 0, optional: true, title: "Python refresher — optional", deck: 50, file: null,
      tagline: "Only what Paper C actually tests: read Python, predict what it prints." },
    { id: "week1", n: 1, module: 1, title: "Agents and Problem Representation", deck: 35, file: "ai_week1_agent_project.py",
      tagline: "Percepts, actions, environments — and why a reflex agent gets stuck." },
    { id: "week2", n: 2, module: 2, title: "Search and Constraint Solving", deck: 34, file: "ai_week2_search_csp_project.py",
      tagline: "BFS, DFS, UCS, A* and backtracking on the campus map." },
    { id: "week3", n: 3, module: 3, title: "Games and Planning", deck: 36, file: "ai_week3_game_planning_project.py",
      tagline: "Minimax, alpha-beta pruning and planning with preconditions." },
    { id: "week4", n: 4, module: 4, title: "Logic and Knowledge Reasoning", deck: 35, file: "ai_week4_logic_reasoning_project.py",
      tagline: "Truth tables, forward and backward chaining, unification." },
    { id: "week5", n: 5, module: 5, title: "Probability and Uncertainty", deck: 34, file: "ai_week5_probability_bayes_project.py",
      tagline: "Bayes' rule, Bayesian networks, belief updates over time." },
    { id: "week6", n: 6, module: 6, title: "Decision Making, MDPs & RL", deck: 35, file: "ai_week6_decision_mdp_rl_project.py",
      tagline: "Utility, MDPs, value iteration and Q-learning.", ready: true },
    { id: "week7", n: 7, module: 7, title: "Machine Learning & Neural Networks", deck: 36, file: "ai_week7_neural_networks.py",
      tagline: "Linear models, logistic regression and a small MLP." },
    { id: "week8", n: 8, module: 8, title: "NLP, Robotics, Multi-Agent Systems & Ethics", deck: 35, file: "ai_week8_integrated_ai_project.py",
      tagline: "NLP, robot selection, multi-agent assignment and ethics." },
    { id: "week9", n: 9, capstone: true, title: "CampusAI V6 prototype", deck: 65, file: "CampusAI_V6/",
      tagline: "The integrated prototype: every week's algorithm in one project." },
  ];

  const state = {
    page: "week1",
    step: 0,
    answers: {},
    examStart: {},
    examIdx: {},
    done: {},
    codeOff: false,
    codeW: 500,
    codeSize: 13,
    wrap: false,
    railOff: false,
    prose: false,
    codeTab: "excerpt",
  };

  const PAPERS = {
    exam: window.EXAM,
    paperc: window.PAPERC,
    revbank: window.REVBANK,
  };

  /* Provenance for paper questions: which module/step teaches the point and
     which excerpt of that week's project implements it. */
  const SOURCES = window.SOURCES || {};
  const CODEREF = window.CODEREF || {};
  const CODEVIEW = window.CODEVIEW || {};
  const FILES = window.FILES || {};
  /* Captured runs: the whole weekly script, and the V6 mission. */
  const FILEOUT = window.FILEOUT || {};
  const V6OUT = window.V6OUT || "";

  (function attachSources() {
    Object.keys(SOURCES).forEach((page) => {
      const paper = PAPERS[page];
      if (!paper) return;
      paper.sections.forEach((sec) =>
        sec.questions.forEach((q) => {
          if (SOURCES[page][q.id]) q.source = SOURCES[page][q.id];
        })
      );
    });
  })();

  /* Which paper questions belong to which step. Every paper question already
     points at the step that teaches it, so the same card can sit in the lesson
     with its paper badge. The copy gets its own id: answering it in the lesson
     does not fill in the paper. */
  const STEP_PAPER = {};
  const STEP_COPIES = {};
  (function buildStepPaper() {
    ["paperc", "exam"].forEach((key) => {
      const paper = PAPERS[key];
      if (!paper) return;
      const flat = allQuestions(key);
      flat.forEach((q) => {
        const src = q.source;
        if (!src || !src.refs || !src.refs.length) return;
        const ref = src.refs[0];
        const sec = paper.sections.find((s) => s.questions.indexOf(q) > -1);
        const stepKey = "week" + ref.m + "." + ref.s;
        const n = sec ? sec.questions.indexOf(q) + 1 : 0;
        const sn = sec ? paper.sections.indexOf(sec) + 1 : 0;
        (STEP_PAPER[stepKey] = STEP_PAPER[stepKey] || []).push({
          paper: key,
          q,
          n: n,
          sn: sn,
          count: sec ? sec.questions.length : 0,
        });
      });
    });
  })();

  const $ = (sel, root) => (root || document).querySelector(sel);
  const view = $("#view");

  /* ---------------- storage ---------------- */

  const CODE_KEY = "ai-trainer.code";
  const WIDTH_KEY = "ai-trainer.codew";
  const SIZE_KEY = "ai-trainer.codesize";
  const WRAP_KEY = "ai-trainer.wrap";
  const RAIL_KEY = "ai-trainer.rail";
  const TAB_KEY = "ai-trainer.codetab";
  const PROSE_KEY = "ai-trainer.prose";
  const CODE_MIN = 300;
  const RAIL_W = 248;
  const RAIL_COLLAPSED_W = 56;
  const LESSON_MIN = 360;
  const SPLIT_W = 6;

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      state.answers = raw.answers || {};
      state.done = raw.done || {};
      state.examStart =
        raw.examStart && typeof raw.examStart === "object"
          ? raw.examStart
          : raw.examStart
          ? { exam: raw.examStart }
          : {};
      state.codeOff = localStorage.getItem(CODE_KEY) === "off";
      const w = parseInt(localStorage.getItem(WIDTH_KEY) || "", 10);
      if (w) state.codeW = w;
      const size = parseFloat(localStorage.getItem(SIZE_KEY) || "");
      if (size) state.codeSize = size;
      state.wrap = localStorage.getItem(WRAP_KEY) === "on";
      state.railOff = localStorage.getItem(RAIL_KEY) === "off";
      state.prose = localStorage.getItem(PROSE_KEY) === "on";
      const tab = localStorage.getItem(TAB_KEY);
      if (tab) state.codeTab = tab;
    } catch (err) {
      state.answers = {};
    }
  }

  function save() {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          answers: state.answers,
          examStart: state.examStart,
          done: state.done,
        })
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
    if (PAPERS[page]) return PAPERS[page].sections.flatMap((s) => s.questions);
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

  /* ---------------- code column ---------------- */

  function editorHTML(src, start, lang, anchored) {
    const lines = String(src).replace(/\s+$/, "").split("\n");
    const nums = lines.map((_, i) => start + i).join("\n");
    const code = lines
      .map((line, i) => {
        const html = highlight(line, lang || "python");
        return anchored ? `<span class="cl" data-n="${start + i}">${html}</span>` : html;
      })
      .join("\n");
    return `
      <div class="editor">
        <pre class="gutter" aria-hidden="true">${nums}</pre>
        <pre class="code"><code>${code}</code></pre>
      </div>`;
  }

  function codeColumnHTML(page) {
    const data = weekData(page);
    if (!data) return "";
    const sec = data.sections[state.step];
    const entry = CODEVIEW[page + "." + sec.id];
    const proto = (window.PROTO || {})[page + "." + sec.id];
    const out = (window.OUTPUT || {})[page + "." + sec.id];
    if (!entry && !proto && !out) {
      return `<div class="codepanel empty"><p>No code is attached to this step.</p></div>`;
    }
    const label =
      entry && entry.kind === "professor"
        ? "Professor's script"
        : entry && entry.kind === "output"
        ? "Program output"
        : "Illustrative example";
    const title =
      entry && entry.kind === "illustrative" ? entry.title : (entry && entry.file) || "terminal";
    const meta =
      entry && entry.kind === "professor"
        ? `lines ${entry.from}–${entry.to}`
        : entry && entry.kind === "output"
        ? "run output"
        : "written for this trainer";
    const body = !entry
      ? ""
      : entry.kind === "output"
      ? editorHTML(entry.src, 1, "text")
      : editorHTML(entry.src, entry.from || 1, "python");

    const file = FILES[page];
    const fileOut = FILEOUT[page];

    /* Each panel carries the run that belongs to it: this step's lines, the
       whole script, or the prototype. They are not interchangeable. */
    const runBlock = (badge, meta, text, note) =>
      text
        ? `
      <div class="codepanel run">
        <div class="codepanel-head">
          <span class="tab">Program output</span>
          <span class="badge output">${badge}</span>
        </div>
        <div class="codepanel-meta">${meta}</div>
        ${editorHTML(text, 1, "text")}
        ${note ? `<p class="codepanel-note">${note}</p>` : ""}
      </div>`
        : "";

    const stepRun =
      out && entry && entry.kind !== "output"
        ? runBlock(
            "This step's run",
            esc(out.cmd || "copied from a real run"),
            out.src,
            out.note
          )
        : "";

    const protoHTML = proto
      ? `
      <div class="codepanel proto">
        <div class="codepanel-head">
          <span class="tab">${esc(proto.file)}</span>
          <span class="badge proto">CampusAI V6</span>
        </div>
        <div class="codepanel-meta">lines ${proto.from}–${proto.to}</div>
        ${editorHTML(proto.src, proto.from, "python")}
        <p class="codepanel-note">${proto.note}</p>
      </div>
      ${runBlock("CampusAI V6 run", "the mission module, run end to end", V6OUT, "")}`
      : "";

    const fileHTML = file
      ? `
      <div class="codepanel file">
        <div class="codepanel-head">
          <span class="tab">${esc(file.file)}</span>
          <span class="badge professor">Whole file</span>
        </div>
        <div class="codepanel-meta">${file.src.replace(/\s+$/, "").split("\n").length} lines · every line reference in the lesson lands here</div>
        ${editorHTML(file.src, 1, "python", true)}
      </div>
      ${runBlock(
        "Whole file run",
        `python3 ${esc(file.file)} · ${String(fileOut || "").trim() ? String(fileOut).trim().split("\n").length + " lines of output" : "not captured"}`,
        fileOut,
        ""
      )}`
      : "";

    const tabs = [];
    if (entry) tabs.push({ id: "excerpt", label: "This step's lines" });
    if (file) tabs.push({ id: "file", label: "Whole file" });
    if (proto) tabs.push({ id: "v6", label: "CampusAI V6" });
    const active = tabs.some((t) => t.id === state.codeTab)
      ? state.codeTab
      : (tabs[0] || {}).id;

    const tabBar =
      tabs.length > 1
        ? `<div class="codetabs" role="tablist">${tabs
            .map(
              (t) =>
                `<button class="codetab${t.id === active ? " active" : ""}" role="tab"
                  aria-selected="${t.id === active}" data-codetab="${t.id}">${esc(t.label)}</button>`
            )
            .join("")}</div>`
        : "";

    const panel = (id, html) =>
      html
        ? `<div class="codetab-panel" data-panel="${id}"${id === active ? "" : " hidden"}>${html}</div>`
        : "";

    const outHTML = !entry && out
      ? runBlock("Run output", esc(out.cmd || "copied from a real run"), out.src, out.note)
      : "";

    const mainHTML = entry
      ? `
      <div class="codepanel ${entry.kind}">
        <div class="codepanel-head">
          <span class="tab">${esc(title)}</span>
          <span class="badge ${entry.kind}">${label}</span>
        </div>
        <div class="codepanel-meta">${esc(meta)}</div>
        ${body}
        <p class="codepanel-note">${entry.note || ""}</p>
      </div>
      ${stepRun}`
      : "";

    return `
      <div class="codebar${tabs.length > 1 ? "" : " solo"}">
        ${tabBar}
        <div class="codetools">
          <button class="ct-btn" data-code-size="-1" title="Smaller code" aria-label="Smaller code">A−</button>
          <button class="ct-btn" data-code-size="1" title="Larger code" aria-label="Larger code">A+</button>
          <button class="ct-btn ct-wrap" data-code-wrap title="Wrap long lines"
            aria-label="Wrap long lines" aria-pressed="${state.wrap ? "true" : "false"}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 6h16"/><path d="M4 12h12a3 3 0 0 1 0 6h-4"/><path d="M9 15l-3 3 3 3"/>
            </svg>
          </button>
        </div>
      </div>
      ${panel("excerpt", mainHTML)}
      ${panel("file", fileHTML)}
      ${panel("v6", protoHTML)}
      ${outHTML}`;
  }

  function setCodeTab(id) {
    state.codeTab = id;
    try {
      localStorage.setItem(TAB_KEY, id);
    } catch (err) {
      /* private mode: the choice simply does not persist */
    }
    document.querySelectorAll(".codetab").forEach((b) => {
      const on = b.dataset.codetab === id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".codetab-panel").forEach((p) => {
      p.hidden = p.dataset.panel !== id;
    });
  }

  /* A sentence that says "line 62" should be able to show line 62. */
  function jumpToLine(line, end) {
    const from = Number(line);
    const to = Number(end || line);
    if (!from) return;
    const col = $("#codecol");
    if (!col || !col.querySelector('[data-panel="file"]')) return;
    setCodeTab("file");
    col.querySelectorAll(".cl.marked").forEach((el) => el.classList.remove("marked"));
    let first = null;
    for (let n = from; n <= to; n++) {
      const el = col.querySelector(`.cl[data-n="${n}"]`);
      if (!el) continue;
      el.classList.add("marked");
      if (!first) first = el;
    }
    if (!first) return;
    first.scrollIntoView({ block: "center", behavior: "smooth" });
    first.classList.add("flash");
    setTimeout(() => first.classList.remove("flash"), 900);
  }

  /* A step whose code is not part of the professor's file still has a panel. */
  function showCodePanel(id) {
    const col = $("#codecol");
    if (!col) return;
    const panelId = id || "excerpt";
    const panel = col.querySelector(`.codetab-panel[data-panel="${panelId}"]`);
    const tab = col.querySelector(`[data-codetab="${panelId}"]`);
    if (panel && tab) setCodeTab(panelId);
    col.scrollTo({ top: 0, behavior: "smooth" });
    if (!panel) return;
    panel.classList.remove("flash-panel");
    void panel.offsetWidth;
    panel.classList.add("flash-panel");
    setTimeout(() => panel.classList.remove("flash-panel"), 900);
  }

  function linkLineRefs(html, page) {
    const file = FILES[page];
    if (!file) return html;
    const total = file.src.split("\n").length;
    return html.replace(/\blines? (\d{1,3})(?:\s*[–-]\s*(\d{1,3}))?/g, (m, a, b) => {
      if (Number(a) > total || (b && Number(b) > total)) return m;
      return `<button class="lineref" data-line="${a}"${b ? ` data-end="${b}"` : ""}>${m}</button>`;
    });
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

  /* A paper question worth several marks is one card with one box per item the
     marking scheme awards. Each box keeps its own answer and verdict; the card
     is answered only when every box is filled, and it is correct only when
     every box is right. */
  function partState(q, i) {
    const a = state.answers[q.id];
    return a && Array.isArray(a.v) ? a.v[i] || null : null;
  }

  function totalMarks(q) {
    const list = q.parts || q.points || [];
    return list.reduce((sum, item) => sum + (item.marks || 0), 0);
  }

  function recordPart(q, i, value, ok) {
    const prev = state.answers[q.id];
    const v = prev && Array.isArray(prev.v) ? prev.v.slice() : q.parts.map(() => null);
    v[i] = { v: value, ok: ok };
    const done = q.parts.every((_, j) => v[j]);
    const earned = q.parts.reduce((sum, p, j) => sum + (v[j] && v[j].ok ? p.marks : 0), 0);
    state.answers[q.id] = { v: v, ok: done && earned === totalMarks(q), marks: earned };
    save();
    updateRailProgress();
  }

  function checklistTicked(q) {
    const a = state.answers[q.id];
    return a && Array.isArray(a.v) ? a.v : [];
  }

  function recordChecklist(q, ticked, revealed) {
    const earned = q.points.reduce((sum, p, i) => sum + (ticked.indexOf(i) > -1 ? p.marks : 0), 0);
    state.answers[q.id] = {
      v: ticked,
      ok: revealed && earned === totalMarks(q),
      marks: earned,
      revealed: revealed,
    };
    save();
    updateRailProgress();
  }

  function isAnswered(q) {
    const ans = state.answers[q.id];
    if (!ans) return false;
    if (q.parts) return q.parts.every((_, i) => ans.v && ans.v[i]);
    if (q.points) return !!ans.revealed;
    return true;
  }

  /* Numeric questions are answered by picking, not typing: the exact value plus
     three plausible near-misses derived from it. Paper C is exempt — its
     calculation questions are the paper's own. */
  const CHOICE_CACHE = {};

  function numericChoices(q) {
    if (CHOICE_CACHE[q.id]) return CHOICE_CACHE[q.id];
    const a = Number(q.answer);
    const decimals = (String(a).split(".")[1] || "").length;
    const fmt = (v) => v.toFixed(decimals);
    const out = [{ text: fmt(a), correct: true }];
    const cands = Number.isInteger(a)
      ? [a + 1, a - 1, a + 2, a * 2, a - 2, a + 3]
      : [a * 1.15, a * 0.85, a * 1.3, a * 0.7, 1 - a, a + 1];
    for (const v of cands) {
      if (out.length === 4) break;
      if (!Number.isFinite(v)) continue;
      if (a >= 0 && v < 0) continue;
      if (Math.abs(v - a) < 1e-9) continue;
      const t = fmt(v);
      if (out.some((o) => o.text === t)) continue;
      out.push({ text: t, correct: false });
    }
    CHOICE_CACHE[q.id] = out;
    return out;
  }

  function choicesFor(q) {
    if (q.options) return q.options;
    if (q.type === "numeric" && state.page !== "paperc") return numericChoices(q);
    return null;
  }

  function optionClass(q, i, ans) {
    const list = choicesFor(q);
    if (!ans || !list) return "";
    if (ans.v !== i) return "";
    return list[i].correct ? "right" : "picked-wrong";
  }

  function workingHTML(q) {
    if (!q.steps || !q.steps.length) return "";
    return `
      <div class="steps">
        <h5>Working</h5>
        <ol>${q.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
      </div>`;
  }

  /* One panel under the options. It explains the option that is currently
     selected, so clicking another option swaps the reasoning. No verdict,
     no marks, no "correct answer" line — the colours do that job. */
  function reasonHTML(q, ans) {
    if (!ans) return "";
    /* Multi-part cards explain themselves box by box; a checklist compares
       itself with the key. Neither needs the single-answer panel. */
    if (q.parts) return sourceHTML(q);
    if (q.points) return sourceHTML(q);
    const opt = q.options ? q.options[ans.v] : null;
    const why = opt && opt.why ? opt.why : q.explain || "";
    const model = q.reason ? q.explain : "";
    const label = q.type === "numeric" ? "How it is worked out" : "Why this answer";
    return `
      <div class="q-reason">
        <div class="reason-label">${label}</div>
        <p>${why}</p>
        ${q.working ? `<div class="q-working">${q.working}</div>` : ""}
        ${model ? `<p class="model"><b>Model reason:</b> ${model}</p>` : ""}
        ${workingHTML(q)}
        ${sourceHTML(q)}
      </div>`;
  }

  function sourceHTML(q) {
    const src = q.source;
    if (!src || !src.refs || !src.refs.length) return "";
    const seen = {};
    const links = src.refs
      .map((r) => {
        const week = WEEKS.find((w) => w.n === r.m);
        const data = week ? weekData(week.id) : null;
        const sec = data && data.sections[r.s];
        const where = week && week.id === "week0" ? "Refresher" : "Module " + r.m;
        const href = "#/" + (week ? week.id : "week" + r.m) + "/" + r.s;
        const title = sec ? " — " + esc(sec.title) : "";
        return `<li><a href="${href}">${where} · Step ${r.s + 1}${title}</a></li>`;
      })
      .join("");
    const cards = src.refs
      .filter((r) => {
        if (!r.code || !CODEREF[r.code] || seen[r.code]) return false;
        seen[r.code] = true;
        return true;
      })
      .map((r) => {
        const code = CODEREF[r.code];
        return codeBlock(code) + (code.note ? `<p class="source-note">${code.note}</p>` : "");
      })
      .join("");
    return `
      <div class="q-source">
        <div class="source-label">Where this comes from</div>
        <ul class="source-list">${links}</ul>
        ${cards}
      </div>`;
  }

  /* The content files list the right answer first, every time, which makes the
     options guessable. Shuffle the display order per question, deterministically
     (same order on every visit), while data-i keeps the original index so saved
     answers and grading are untouched. */
  const OPT_ORDER = {};

  function orderOptions(q, fixed) {
    const key = q.id || "";
    if (fixed) return q.options.map((_, i) => i);
    if (OPT_ORDER[key]) return OPT_ORDER[key];
    const idx = q.options.map((_, i) => i);
    let seed = 2166136261;
    for (let i = 0; i < key.length; i++) {
      seed ^= key.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    seed >>>= 0;
    seed = (seed ^ (seed >>> 16)) >>> 0;
    seed = Math.imul(seed, 2246822507) >>> 0;
    seed = (seed ^ (seed >>> 13)) >>> 0;
    seed = Math.imul(seed, 3266489909) >>> 0;
    seed = (seed ^ (seed >>> 16)) >>> 0;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const t = idx[i];
      idx[i] = idx[j];
      idx[j] = t;
    }
    OPT_ORDER[key] = idx;
    return idx;
  }

  function markText(n) {
    return String(Math.round(n * 100) / 100);
  }

  /* In the papers an answered question says right or wrong in words: the colour
     alone is too quiet when the whole screen is one question. */
  function verdictHTML(q, ans, opts) {
    if (!ans) return "";
    if (q.parts) {
      if (!isAnswered(q)) return "";
      const full = totalMarks(q);
      const earned = ans.marks || 0;
      const line = `${markText(earned)} of ${markText(full)} marks`;
      return earned === full
        ? `<div class="q-verdict right"><b>Correct</b> · ${line}</div>`
        : `<div class="q-verdict wrong"><b>${line}</b><span class="qv-answer">the key for each box is under it</span></div>`;
    }
    if (q.points) {
      if (!ans.revealed) return "";
      const full = totalMarks(q);
      const earned = ans.marks || 0;
      const cls = earned === full ? "right" : "";
      return `<div class="q-verdict ${cls}"><b>You ticked ${markText(earned)} of ${markText(full)} marks</b><span class="qv-answer">compare each row with the key line</span></div>`;
    }
    const marks = q.marks ? ` · ${q.marks} ${q.marks === 1 ? "mark" : "marks"}` : "";
    if (ans.ok) return `<div class="q-verdict right"><b>Correct</b>${marks}</div>`;
    const list = choicesFor(q);
    let right = "";
    if (list) {
      const order = orderOptions({ id: q.id, options: list }, opts && opts.fixed);
      const pos = order.indexOf(list.findIndex((o) => o.correct));
      if (pos > -1) {
        const letter = ["A", "B", "C", "D", "E"][pos];
        right = `<span class="qv-answer">the answer is <b>${letter}</b> — ${list[order[pos]].text}</span>`;
      }
    } else if (q.answer != null) {
      right = `<span class="qv-answer">the answer is <b>${q.answer}${q.unit ? " " + esc(q.unit) : ""}</b></span>`;
    }
    return `<div class="q-verdict wrong"><b>Not quite</b>${marks}${right}</div>`;
  }

  /* Where a card sits in the paper, in the paper's own terms: Section 3,
     Question 4 of 5. */
  function paperPlace(page, q) {
    const paper = PAPERS[page || state.page];
    if (!paper) return null;
    for (let i = 0; i < paper.sections.length; i++) {
      const sec = paper.sections[i];
      const at = sec.questions.indexOf(q);
      if (at > -1) return { sec: sec, sn: i + 1, n: at + 1, count: sec.questions.length };
    }
    return null;
  }

  /* The value the key awards for one box, written the way the key writes it. */
  function partExpected(p) {
    if (p.type === "mcq") {
      const right = (p.options || []).find((o) => o.correct);
      return right ? right.text : "";
    }
    return p.display != null ? p.display : String(p.answer);
  }

  /* The heading of a lettered part, exactly as the paper words it, with the
     marks that part carries. */
  function groupHeadHTML(p) {
    return `<div class="qp-group">
        <div class="qg-main">
          <span class="qg-label">${p.group}</span>
          ${p.groupText ? `<span class="qg-text">${p.groupText}</span>` : ""}
        </div>
        ${p.groupMarks ? `<span class="qg-marks">${markText(p.groupMarks)} marks</span>` : ""}
      </div>
      ${p.groupHTML ? `<div class="q-context">${p.groupHTML}</div>` : ""}`;
  }

  /* One box per item the marking scheme awards. After a box is checked it says
     what the key expects, then the working, then why. */
  function partsHTML(q, opts) {
    let group = null;
    const rows = q.parts
      .map((p, i) => {
        const head = p.group && p.group !== group ? groupHeadHTML(p) : "";
        group = p.group || group;
        const st = partState(q, i);
        const letters = ["A", "B", "C", "D", "E"];
        let body;
        if (p.type === "mcq") {
          const order = orderOptions({ id: q.id + ":p" + i, options: p.options }, opts && opts.fixed);
          body = `<div class="options qp-options">${order
            .map((j, pos) => {
              const o = p.options[j];
              const cls = st && st.v === j ? (o.correct ? "right" : "picked-wrong") : "";
              return `
                <button class="opt ${cls}" data-partqid="${q.id}" data-parti="${i}" data-partopt="${j}">
                  <span class="letter">${letters[pos]}</span>
                  <span class="txt">${o.text}</span>
                </button>`;
            })
            .join("")}</div>`;
        } else {
          body = `
            <div class="numeric-row ${st ? (st.ok ? "ok" : "no") : ""}">
              <input type="text" inputmode="decimal" data-partnum="${q.id}" data-parti="${i}"
                placeholder="your answer" ${st ? `value="${st.v}"` : ""}
                aria-label="${esc(String(p.label || "Answer").replace(/<[^>]+>/g, ""))}" />
              ${p.unit ? `<span class="unit">${esc(p.unit)}</span>` : ""}
              <button class="btn" data-partcheck="${q.id}" data-parti="${i}">${st ? "Check again" : "Check"}</button>
            </div>`;
        }
        const answer = st
          ? `<div class="qp-answer">
               <div class="qa-row">
                 <span class="qa-k">Expected answer</span>
                 <span class="qa-v">${partExpected(p)}</span>
               </div>
               ${p.steps ? `<div class="qa-row"><span class="qa-k">Working</span><span class="qp-calc">${p.steps.join(" ")}</span></div>` : ""}
               ${p.why ? `<div class="qa-row"><span class="qa-k">Why</span><span class="qp-say">${p.why}</span></div>` : ""}
               ${p.working ? `<div class="qp-fig">${p.working}</div>` : ""}
             </div>`
          : "";
        return `${head}
          <div class="q-part ${st ? (st.ok ? "ok" : "no") : ""}">
            <div class="qp-head">
              <span class="qp-label">${p.label || "Answer"}</span>
              <span class="qp-marks">${markText(p.marks || 0)} ${p.marks === 1 ? "mark" : "marks"}</span>
            </div>
            ${p.prompt ? `<p class="qp-prompt">${p.prompt}</p>` : ""}
            ${body}
            ${answer}
          </div>`;
      })
      .join("");
    return `<div class="q-parts">${rows}</div>`;
  }

  /* Section V is prose on the real paper: write the answer, tick the points you
     made, then read the key line under each row. */
  function checklistHTML(q) {
    const ticked = checklistTicked(q);
    const a = state.answers[q.id];
    const revealed = !!(a && a.revealed);
    let group = null;
    const rows = q.points
      .map((p, i) => {
        const head = p.group && p.group !== group ? groupHeadHTML(p) : "";
        group = p.group || group;
        const on = ticked.indexOf(i) > -1;
        return `${head}
          <label class="qc-row ${on ? "on" : ""}">
            <input type="checkbox" data-checkpoint="${i}" ${on ? "checked" : ""} />
            <span class="qc-body">
              ${p.label ? `<span class="qc-label">${p.label}</span>` : ""}
              <span class="qc-text">${p.text}</span>
            </span>
            <span class="qc-marks">${markText(p.marks)}</span>
          </label>
          ${revealed ? `<p class="qc-key"><b>Key:</b> ${p.key || p.text}</p>` : ""}`;
      })
      .join("");
    return `
      <div class="q-check">
        <p class="qc-hint">Write your answer first, then tick every point you made. ${revealed ? "Each row now shows the key." : "The key appears when you compare."}</p>
        ${rows}
        ${revealed ? "" : `<button class="btn" data-checkreveal="${q.id}">Compare with the key</button>`}
      </div>`;
  }

  function questionHTML(q, opts) {
    const ans = getAnswer(q);
    const tag = q.tag || "Check";
    let body = "";

    if (q.code) {
      const snippet = typeof q.code === "string" ? q.code : q.code.src;
      body += `<div class="q-code"><pre><code>${highlight(snippet, "python")}</code></pre></div>`;
    }

    if (q.parts) {
      body += partsHTML(q, opts);
    } else if (q.points) {
      body += checklistHTML(q);
    } else {
      const list = choicesFor(q);
      if (!list) {
        body += `
          <div class="numeric-row ${ans ? (ans.ok ? "ok" : "no") : ""}">
            <input type="text" inputmode="decimal" data-num="${q.id}"
              placeholder="your answer"
              ${ans ? `value="${ans.v}"` : ""}
              aria-label="Your numeric answer" />
            ${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ""}
            <button class="btn" data-check="${q.id}">${ans ? "Check again" : "Check"}</button>
          </div>`;
      } else {
        const letters = ["A", "B", "C", "D", "E"];
        body += `<div class="options">${orderOptions({ id: q.id, options: list }, opts && opts.fixed)
          .map((i, pos) => {
            const o = list[i];
            const cls = optionClass(q, i, ans);
            return `
              <button class="opt ${cls}" data-qid="${q.id}" data-i="${i}">
                <span class="letter">${letters[pos]}</span>
                <span class="txt">${o.text}${q.unit ? ` <span class="unit">${esc(q.unit)}</span>` : ""}</span>
              </button>`;
          })
          .join("")}</div>`;
      }
    }

    const place = q.place || paperPlace(state.page, q);
    const head = q.head || (place ? `Question ${place.n} of ${place.count}` : tag);

    return `
      <article class="q ${isAnswered(q) ? "answered" : ""}" data-qid="${q.id}">
        <div class="q-head">
          <span class="q-tag">${opts && opts.label ? opts.label + " · " : ""}${head}</span>
          ${q.marks ? `<span class="q-marks">${markText(q.marks)} ${q.marks === 1 ? "mark" : "marks"}</span>` : ""}
        </div>
        ${q.title ? `<h3 class="q-title">${q.title}</h3>` : ""}
        ${q.note ? `<p class="q-paper-note">${q.note}</p>` : ""}
        <p class="q-prompt">${q.prompt}</p>
        ${q.context ? `<div class="q-context">${q.context}</div>` : ""}
        ${body}
        ${opts && opts.verdict ? verdictHTML(q, ans, opts) : ""}
        ${reasonHTML(q, ans)}
      </article>`;
  }

  /* Re-render one card in place after a box or a checklist row changed. */
  function repaintCard(node, q) {
    const card = node.closest(".q");
    if (!card) return;
    card.outerHTML = questionHTML(q, answerOpts());
    if (PAPERS[state.page]) updateExamHud(state.page);
    refreshStepHud();
  }

  /* ---------------- page rendering ---------------- */

  function stepQuestions(sec) {
    return sec.questions || [];
  }

  function stepDone(sec, page) {
    const pg = page || state.page;
    if (state.done[pg + "." + sec.id]) return true;
    const qs = stepQuestions(sec);
    return qs.length > 0 && qs.every(isAnswered);
  }

  /* Pressing Next step is the student saying "I am done with this one", so the
     tick is written down instead of waiting for the checks to be answered. */
  function markStepDone(page, stepIdx) {
    const data = weekData(page);
    const sec = data && data.sections[stepIdx];
    if (!sec) return;
    const key = page + "." + sec.id;
    if (state.done[key]) return;
    state.done[key] = true;
    save();
    buildRail();
  }

  function weekStepCount(data) {
    return data.sections.length;
  }

  /* Prose is the part of a step that expands on a slide. Formulas, lists,
     tables and the like stay visible: they are reference, not prose. */
  function proseHTML(block, page) {
    const s = String(block || "").trim();
    if (/^<(p\s+class=|ul|ol|div|table|figure|blockquote)/i.test(s)) {
      return linkLineRefs(s, page);
    }
    const body = s.replace(/^<p>\s*/i, "").replace(/<\/p>$/i, "");
    return linkLineRefs(`<p class="prose">${body}</p>`, page);
  }

  /* The excerpt a step's slides are talking about, if the step has one. */
  function codeTarget(page, sec) {
    const entry = CODEVIEW[page + "." + sec.id];
    if (!entry || entry.kind === "output") return null;
    if (entry.from) return { from: entry.from, to: entry.to || entry.from };
    return { panel: "excerpt" };
  }

  function slideFigureHTML(deckIdx, s, cls, target) {
    const cap = esc(s.cap || "");
    const jump = target
      ? target.panel
        ? ` data-codepanel="${target.panel}"`
        : ` data-codeline="${target.from}"${
            target.to !== target.from ? ` data-codeend="${target.to}"` : ""
          }`
      : "";
    return `
      <figure class="${cls || "blog-figure"}" data-slide="${s.n}" data-cap="${cap}">
        <img src="slides/c${deckIdx}/s${String(s.n).padStart(2, "0")}.jpg"
             alt="${cap || "Lecture image"}" loading="lazy" />
        <figcaption>
          <span class="fc-cap">${cap}</span>
          ${target ? `<button class="slide-code"${jump}>In code →</button>` : ""}
        </figcaption>
      </figure>`;
  }

  function flowHTML(sec, deckIdx, page, target) {
    return sec.flow
      .map((b) => {
        if (b.slide != null) {
          return slideFigureHTML(deckIdx, { n: b.slide, cap: b.cap }, "blog-figure", target);
        }
        return proseHTML(b.p, page);
      })
      .join("");
  }

  function defName(src) {
    const m = String(src || "").match(/^\s*def\s+([A-Za-z_]\w*)/m);
    return m ? m[1] : "";
  }

  /* Which function a line sits in, so a bare "line 201" can say what it is. */
  function funcAt(page, line) {
    const file = FILES[page];
    if (!file) return "";
    const lines = file.src.split("\n");
    const start = Math.min(Number(line) || 0, lines.length) - 1;
    for (let i = start; i >= 0; i--) {
      const m = lines[i].match(/^\s*def\s+([A-Za-z_]\w*)/);
      if (m) return m[1];
    }
    return "";
  }

  function gist(text) {
    const plain = String(text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (plain.length <= 120) return plain;
    return plain.slice(0, 120).replace(/\s+\S*$/, "") + "…";
  }

  /* What the slides of this step are talking about, as a list of code links. */
  function slideCodeHTML(sec, page) {
    const file = FILES[page];
    const entry = CODEVIEW[page + "." + sec.id];
    const proto = (window.PROTO || {})[page + "." + sec.id];
    if (!file && !entry && !proto) return "";
    const rows = [];
    const seen = new Set();
    const add = (from, to, name, meta, why) => {
      const key = from + ":" + to;
      if (seen.has(key) || rows.length >= 5) return;
      seen.add(key);
      rows.push({ from, to, name, meta, why });
    };

    if (entry && entry.kind !== "output") {
      if (entry.from) {
        const fn = defName(entry.src);
        add(
          entry.from,
          entry.to || entry.from,
          fn ? fn + "()" : "This step's code",
          `${file ? file.file : entry.file || "script"} · lines ${entry.from}–${entry.to || entry.from}`,
          gist(entry.note)
        );
      } else {
        rows.push({
          panel: "excerpt",
          name: entry.title || "This step's code",
          meta: "written for this trainer",
          why: gist(entry.note),
        });
      }
    }
    if (proto && proto.from) {
      const fn = defName(proto.src);
      add(
        proto.from,
        proto.to || proto.from,
        fn ? fn + "()" : "CampusAI V6 edition",
        `${proto.file} · lines ${proto.from}–${proto.to || proto.from}`,
        gist(proto.note)
      );
    }

    const text = [
      ...(sec.body || []),
      ...(sec.flow || []).map((b) => b.p || ""),
      ...(sec.keypoints || []),
    ].join(" ");
    const total = file ? file.src.split("\n").length : 0;
    const re = /\blines? (\d{1,3})(?:\s*[–-]\s*(\d{1,3}))?/g;
    let m;
    while (total && (m = re.exec(text)) !== null) {
      const from = Number(m[1]);
      const to = Number(m[2] || m[1]);
      if (from > total || to > total) continue;
      const fn = funcAt(page, from);
      add(
        from,
        to,
        fn ? "inside " + fn + "()" : "Referenced lines",
        `${file.file} · line${to > from ? "s" : ""} ${from}${to > from ? "–" + to : ""}`,
        "named in this step"
      );
    }

    if (!rows.length) return "";
    return `
      <div class="slidecode">
        <div class="slidecode-label">Code behind these slides</div>
        <ul class="slidecode-list">
          ${rows
            .map((r) => {
              const jump = r.panel
                ? ` data-codepanel="${r.panel}"`
                : ` data-codeline="${r.from}"${r.to !== r.from ? ` data-codeend="${r.to}"` : ""}`;
              return `
            <li>
              <button class="slidecode-item"${jump}>
                <span class="sc-name">${esc(r.name)}</span>
                ${r.why ? `<span class="sc-why">${esc(r.why)}</span>` : ""}
                <span class="sc-meta">${esc(r.meta)}</span>
              </button>
            </li>`;
            })
            .join("")}
        </ul>
      </div>`;
  }

  function youtubeId(url) {
    const m = String(url || "").match(
      /(?:youtu\.be\/|v=|shorts\/|embed\/)([A-Za-z0-9_-]{6,})/
    );
    return m ? m[1] : "";
  }

  function videoHTML(sec) {
    const list = sec.videos || (sec.video ? [sec.video] : []);
    return list
      .map((v) => {
        const id = youtubeId(v.url);
        if (!id) return "";
        const vertical = /\/shorts\//.test(v.url) ? "1" : "0";
        const label = v.label || "Video explainer";
        return `
          <button class="video-card" data-video="${id}" data-vertical="${vertical}"
            data-video-title="${esc(label)}">
            <span class="vc-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>
            </span>
            <span class="vc-text">
              <b>${esc(label)}</b>
              <span>External video · opens over the lesson</span>
            </span>
          </button>`;
      })
      .join("");
  }

  function openVideo(id, vertical, label) {
    const box = $("#videoBox");
    const frame = $("#videoFrame");
    if (!box || !frame) return;
    frame.className = "vb-frame " + (vertical ? "vertical" : "horizontal");
    frame.innerHTML = `<iframe
      src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1"
      title="${esc(label || "Video")}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen></iframe>`;
    $("#videoTitle").textContent = label || "";
    box.hidden = false;
    document.body.classList.add("locked");
  }

  function closeVideo() {
    const box = $("#videoBox");
    if (!box || box.hidden) return;
    box.hidden = true;
    $("#videoFrame").innerHTML = "";
    document.body.classList.remove("locked");
  }

  function paperCardHTML(r) {
    const who = r.paper === "paperc" ? "Paper C" : "Sample paper";
    const copy = Object.assign({}, r.q, {
      id: r.q.id + ".step",
      head: `${who} · Section ${r.sn} · Question ${r.n}`,
    });
    STEP_COPIES[copy.id] = copy;
    return questionHTML(copy);
  }

  /* Paper C cards stay open; the practice paper's questions sit behind a
     toggle, so the step reads as the real exam plus an optional extra. */
  function paperCardsHTML(page, stepIdx) {
    const rows = STEP_PAPER[page + "." + stepIdx];
    if (!rows || !rows.length) return "";
    const real = rows.filter((r) => r.paper === "paperc");
    const extra = rows.filter((r) => r.paper !== "paperc");
    const more = extra.length
      ? `<details class="paper-more">
          <summary>${extra.length} question${extra.length > 1 ? "s" : ""} from the sample paper</summary>
          ${extra.map(paperCardHTML).join("")}
        </details>`
      : "";
    return `
      <div class="practice paper-qs">
        <div class="practice-label">Asked in the papers</div>
        ${real.map(paperCardHTML).join("")}
        ${more}
      </div>`;
  }

  /* A card in a lesson can be the step's own check or a copy of a paper
     question, so look in the copies first, then the current page's questions. */
  function findQuestion(id) {
    if (STEP_COPIES[id]) return STEP_COPIES[id];
    return allQuestions(state.page).find((x) => x.id === id);
  }

  function sectionHTML(sec, deckIdx, page) {
    const hasFlow = Array.isArray(sec.flow) && sec.flow.length > 0;
    const target = codeTarget(page, sec);
    const paras = hasFlow
      ? ""
      : (sec.body || []).map((p) => proseHTML(p, page)).join("");

    const slides =
      hasFlow || !(sec.slides || []).length
        ? ""
        : `<div class="slides">${sec.slides
            .map((s) => slideFigureHTML(deckIdx, s, "strip-figure", target))
            .join("")}</div>`;

    const slideCode = slideCodeHTML(sec, page);

    const keypoints = sec.keypoints
      ? `<div class="keypoints"><h4>Keep these</h4><ul>${sec.keypoints
          .map((k) => `<li>${linkLineRefs(k, page)}</li>`)
          .join("")}</ul></div>`
      : "";

    const pointer = sec.pointer
      ? `
        <a class="hw-pointer" href="#/${page}/${sec.pointer.step}">
          <span class="hwp-tag">${esc(sec.pointer.tag || "Homework")}</span>
          <span class="hwp-body">
            <b>${sec.pointer.title || "The professor's homework task"}</b>
            <span>${sec.pointer.text || ""}</span>
          </span>
          <span class="hwp-go" aria-hidden="true">→</span>
        </a>`
      : "";

    const own = sec.questions || [];
    const questions = own.length
      ? `<details class="practice practice-more">
           <summary class="practice-label">Check yourself · ${own.length} question${own.length > 1 ? "s" : ""}</summary>
           ${own.map((q) => questionHTML(q)).join("")}
         </details>`
      : "";

    return `
      <section class="section step-panel" id="${sec.id}">
        <div class="section-head">
          <span class="section-num">${sec.num}</span>
          <div class="section-title">
            <h1>${sec.title}</h1>
            ${sec.exam ? `<span class="exam-ref">${sec.exam}</span>` : ""}
          </div>
        </div>
        ${videoHTML(sec)}
        ${hasFlow ? flowHTML(sec, deckIdx, page, target) : paras + slides}
        ${slideCode}
        ${keypoints}
        ${pointer}
        ${paperCardsHTML(page, state.step)}
        ${questions}
      </section>`;
  }

  function weekCrumb(week) {
    if (week.optional) return "Optional prep";
    if (week.capstone) return "Capstone";
    return "Module " + week.module;
  }

  function weekPageHTML(week, data, stepIdx) {
    const total = weekStepCount(data);
    const sec = data.sections[stepIdx];
    const qs = stepQuestions(sec);
    const answered = qs.filter(isAnswered).length;
    const nextWeek = WEEKS.find((w) => w.n === week.n + 1);
    const isLast = stepIdx === total - 1;
    const crumb = weekCrumb(week);

    const nextLabel = isLast
      ? nextWeek
        ? `${weekCrumb(nextWeek)} — ${nextWeek.title} →`
        : "Sample paper →"
      : "Next step →";

    const reference = data.reference
      ? `
        <details class="week-goals ref-note">
          <summary>${data.reference.summary}</summary>
          <div class="ref-body">${data.reference.body
            .map((p) => (p.trim().startsWith("<") ? p : `<p>${p}</p>`))
            .join("")}</div>
          ${
            data.reference.slides
              ? `<div class="slides">${data.reference.slides
                  .map(
                    (s) => `
                  <figure data-slide="${s.n}" data-cap="${esc(s.cap || "")}">
                    <img src="slides/c${week.n}/s${String(s.n).padStart(2, "0")}.jpg"
                         alt="${esc(s.cap || "Lecture image")}" loading="lazy" />
                    <figcaption>${esc(s.cap || "")}</figcaption>
                  </figure>`
                  )
                  .join("")}</div>`
              : ""
          }
        </details>`
      : "";

    return `
      <div class="view-inner">
        <p class="eyebrow">${crumb} · step ${stepIdx + 1} of ${total}</p>

        ${sectionHTML(sec, week.n, week.id)}

        ${reference}

        <nav class="stepnav" aria-label="Step navigation">
          <div class="stepnav-inner">
            <button class="btn ghost" data-move="-1" ${stepIdx === 0 ? "disabled" : ""}>← Previous</button>
            <span class="stepnav-mid">
              <span>Step ${stepIdx + 1} of ${total}</span>
              ${qs.length ? `<span class="step-checks">${answered} of ${qs.length} checks answered</span>` : ""}
            </span>
            <button class="btn" data-move="1">${nextLabel}</button>
          </div>
        </nav>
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

  /* ---------------- papers ---------------- */

  /* The paper is shown one question at a time: a card, and a bar that never
     moves. state.examIdx may equal the question count, which is the summary. */
  function examIndex(page) {
    const qs = allQuestions(page);
    if (state.examIdx[page] == null) {
      const first = qs.findIndex((q) => !isAnswered(q));
      state.examIdx[page] = first < 0 ? 0 : first;
    }
    return Math.max(0, Math.min(state.examIdx[page], qs.length));
  }

  function examSummaryHTML(page) {
    const ex = PAPERS[page];
    const qs = allQuestions(page);
    const rows = ex.sections.map((sec, si) => {
      const total = sec.questions.length;
      const right = sec.questions.filter((q) => isAnswered(q) && getAnswer(q).ok).length;
      return { sn: si + 1, title: sec.title, right, total };
    });
    const right = rows.reduce((a, r) => a + r.right, 0);
    const total = rows.reduce((a, r) => a + r.total, 0);
    const answered = qs.filter(isAnswered).length;
    const pct = total ? Math.round((right / total) * 100) : 0;
    const missed = qs
      .map((q, i) => ({ q, i, place: paperPlace(page, q) }))
      .filter((x) => !isAnswered(x.q) || !getAnswer(x.q).ok)
      .slice(0, 12);

    return `
      <div class="exam-summary">
        <p class="exam-crumb">${page === "paperc" ? "Real paper" : "Practice paper"} · summary</p>
        <h1 class="exam-big">${right} <span>of ${total} correct</span></h1>
        <p class="exam-sub">${pct}% · ${answered} of ${total} answered</p>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <table class="exam-rows">
          <tbody>
            ${rows
              .map(
                (r) => `<tr>
                  <td>Section ${r.sn} · ${r.title}</td>
                  <td class="num">${r.right} / ${r.total}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
        ${
          missed.length
            ? `<div class="exam-missed">
                 <h4>Still to fix</h4>
                 <ul>
                   ${missed
                     .map(
                       (x) => `<li>
                         <button data-exam-goto="${x.i}">
                           <span class="em-num">${x.place ? x.place.n : x.i + 1}</span>
                           <span class="em-prompt">${
                             x.place ? `<b>Section ${x.place.sn}</b> · ` : ""
                           }${esc(
                             String(x.q.title || x.q.prompt || "").replace(/<[^>]+>/g, "").slice(0, 110)
                           )}</span>
                           <span class="em-state">${isAnswered(x.q) ? "wrong" : "blank"}</span>
                         </button>
                       </li>`
                     )
                     .join("")}
                 </ul>
               </div>`
            : `<p class="exam-clean">Every check is answered and correct.</p>`
        }
        <div class="exam-actions">
          <button class="btn" data-exam-restart>Start again</button>
          <button class="btn ghost" data-exam-goto="${Math.max(0, qs.length - 1)}">Last question</button>
        </div>
        <p class="exam-note">${
          page === "paperc"
            ? "Quoted from the professor's Paper C; every answer comes from the official key."
            : "This practice paper was written for this trainer. It follows Paper C's blueprint, but it is not a paper the professor issued."
        }</p>
      </div>`;
  }

  /* Options for a paper question: no shuffling on Paper C, and a plain
     right/wrong line once it has been answered. */
  function answerOpts(page) {
    const pg = page || state.page;
    if (!PAPERS[pg]) return undefined;
    const opts = { verdict: true };
    if (pg === "paperc") opts.fixed = true;
    return opts;
  }

  function examQuestionHTML(page) {
    const qs = allQuestions(page);
    const idx = examIndex(page);
    if (idx >= qs.length) return examSummaryHTML(page);
    const q = qs[idx];
    const place = paperPlace(page, q);
    return `
      <div class="exam-crumb">Section ${place.sn} · ${esc(place.sec.title)}</div>
      ${questionHTML(q, answerOpts(page))}`;
  }

  function examNavHTML(page) {
    const place = paperPlace(page, allQuestions(page)[examIndex(page)]);
    return `
      <div class="exam-nav" id="examNav">
        <span class="en-left">
          <button class="en-btn en-map" data-exam-map aria-expanded="false">Map</button>
          <button class="en-btn" data-exam-move="-1" aria-label="Previous question">‹ Prev</button>
        </span>
        <span class="en-mid">
          <span class="en-count" id="examCount">${
            place ? `Section ${place.sn} · Question ${place.n} of ${place.count}` : "Summary"
          }</span>
          <span class="en-timer" id="examTimer">--:--</span>
        </span>
        <span class="en-right">
          <button class="en-btn en-primary" data-exam-move="1">Next ›</button>
        </span>
      </div>`;
  }

  /* The whole paper as a grid: one cell per question, numbered inside its own
     section the way the paper numbers it, grouped by section. */
  function examMapHTML(page) {
    const paper = PAPERS[page];
    const flat = allQuestions(page);
    const here = examIndex(page);
    const secs = paper.sections
      .map((sec, si) => {
        const cells = sec.questions
          .map((q, qi) => {
            const i = flat.indexOf(q);
            const cls = [isAnswered(q) ? "answered" : "", i === here ? "current" : ""].join(" ").trim();
            return `<button class="em-cell ${cls}" data-exam-goto="${i}" title="Section ${si + 1} · Question ${qi + 1}">${qi + 1}</button>`;
          })
          .join("");
        return `
          <div class="em-section">
            <div class="em-sec-label">Section ${si + 1} · ${esc(sec.title)}</div>
            <div class="em-grid">${cells}</div>
          </div>`;
      })
      .join("");
    return `
      <div class="exam-map" id="examMap" hidden>
        <div class="em-head">
          <span><b>${flat.length}</b> questions · 5 sections</span>
          <span class="em-legend"><i class="em-dot done"></i>answered<i class="em-dot"></i>open</span>
          <button class="em-close" data-exam-map aria-label="Close the map">✕</button>
        </div>
        <div class="em-body">${secs}</div>
      </div>`;
  }

  function examPageHTML(page) {
    return `
      <div class="view-inner exam-view">
        <div id="examCard">${examQuestionHTML(page)}</div>
      </div>
      ${examMapHTML(page)}
      ${examNavHTML(page)}`;
  }

  function startTimer(page) {
    clearInterval(window.__examTick);
    const paper = PAPERS[page];
    if (!state.examStart[page]) {
      state.examStart[page] = Date.now();
      save();
    }
    const start = state.examStart[page];
    const tick = () => {
      const el = $("#examTimer");
      if (!el) return;
      const left = paper.durationMin * 60000 - (Date.now() - start);
      const s = Math.max(0, Math.floor(Math.abs(left) / 1000));
      const mm = String(Math.floor(s / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      el.textContent = left >= 0 ? `${mm}:${ss}` : `+${mm}:${ss}`;
    };
    tick();
    window.__examTick = setInterval(tick, 1000);
  }

  function examStats(page) {
    const qs = allQuestions(page);
    const answered = qs.filter(isAnswered);
    const right = answered.filter((q) => getAnswer(q).ok).length;
    return { qs, answered, right };
  }

  function updateExamHud(page) {
    const nav = $("#examNav");
    if (!nav) return;
    const qs = allQuestions(page);
    const idx = examIndex(page);
    const count = $("#examCount");
    if (count) {
      const place = idx < qs.length ? paperPlace(page, qs[idx]) : null;
      count.textContent = place
        ? `Section ${place.sn} · Question ${place.n} of ${place.count}`
        : "Summary";
    }
    const prev = nav.querySelector('[data-exam-move="-1"]');
    if (prev) prev.disabled = idx <= 0;
    const next = nav.querySelector('[data-exam-move="1"]');
    if (next) {
      next.disabled = idx >= qs.length;
      next.textContent = idx === qs.length - 1 ? "See result ›" : "Next ›";
    }
  }

  function paintExam(page) {
    const card = $("#examCard");
    if (!card) return;
    card.innerHTML = examQuestionHTML(page);
    updateExamHud(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetExam(page) {
    allQuestions(page).forEach((q) => delete state.answers[q.id]);
    state.examStart[page] = null;
    state.examIdx[page] = 0;
    save();
    render(page);
  }

  /* ---------------- rail ---------------- */

  /* Short labels for the step list only; the page keeps the full teaching title. */
  const STEP_SHORT = {
    "week0.s1": "Data types",
    "week0.s2": "Control flow",
    "week0.s3": "Reading AI code",
    "week1.s1": "What AI means",
    "week1.s2": "Agent loop",
    "week1.s3": "PEAS",
    "week1.s4": "Environment types",
    "week1.s5": "Five agent types",
    "week1.s6": "Problem structure",
    "week1.s7": "Greedy agent limit",
    "week2.s1": "Search problems",
    "week2.s2": "Tree vs graph",
    "week2.s3": "BFS and DFS",
    "week2.s4": "Uniform cost (UCS)",
    "week2.s5": "Heuristics and A*",
    "week2.s6": "Choosing a strategy",
    "week2.s7": "CSPs",
    "week2.s8": "Lab output and exam",
    "week3.s1": "Games as search",
    "week3.s2": "Minimax",
    "week3.s3": "Alpha–beta pruning",
    "week3.s4": "Evaluation limits",
    "week3.s5": "Planning basics",
    "week3.s6": "Forward and backward",
    "week3.s7": "The planner",
    "week4.s1": "Knowledge vs maps",
    "week4.s2": "Propositional logic",
    "week4.s3": "Truth tables",
    "week4.s4": "Inference rules",
    "week4.s5": "Forward chaining",
    "week4.s6": "Backward chaining",
    "week4.s7": "First-order logic",
    "week4.s8": "Limits and exam",
    "week5.s1": "Certainty to odds",
    "week5.s2": "Conditional probability",
    "week5.s3": "Bayes' rule",
    "week5.s4": "Bayesian networks",
    "week5.s5": "Inference by enumeration",
    "week5.s6": "Beliefs over time",
    "week5.s7": "Decisions next",
    "week6.s1": "Probability vs decision",
    "week6.s2": "Expected utility",
    "week6.s3": "Decision networks",
    "week6.s4": "MDPs and reward",
    "week6.s5": "Value iteration",
    "week6.s6": "Reading the policy",
    "week6.s7": "Q-learning",
    "week6.s8": "Exploration vs use",
    "week7.s1": "Learning loop",
    "week7.s2": "Regression and MSE",
    "week7.s3": "Gradient descent",
    "week7.s4": "Logistic regression",
    "week7.s5": "Multilayer network",
    "week7.s6": "Backpropagation",
    "week7.s7": "Overfitting and exam",
    "week8.s1": "NLP pipeline",
    "week8.s2": "Intent and slots",
    "week8.s3": "Robot perception",
    "week8.s4": "Multi-agent",
    "week8.s5": "Ethics",
    "week8.s6": "Integrated system",
    "week8.s7": "Review",
    "week9.s1": "Mission overview",
    "week9.s2": "NLP then CSP",
    "week9.s3": "Planning and zones",
    "week9.s4": "Bayes detour",
    "week9.s5": "Advisory layer",
    "week9.s6": "Control and Kalman",
    "week9.s7": "Running system",
    "week9.s8": "Parameter lab",
  };

  function shortTitle(weekId, sec) {
    return STEP_SHORT[weekId + "." + sec.id] || sec.title;
  }

  /* One line icon per module, so the rail does not need "M1", "M2" labels. */
  const ICON = (d, extra) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${
      extra || ""
    }</svg>`;

  const ICONS = {
    week0: ICON(`<path d="M9 7 4 12l5 5"/><path d="M15 7l5 5-5 5"/>`),
    week1: ICON(`<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/>`),
    week2: ICON(`<circle cx="11" cy="11" r="6"/><path d="M15.6 15.6 20 20"/>`),
    week3: ICON(
      `<circle cx="12" cy="5.5" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M12 7.7 6.8 15.9M12 7.7l5.2 8.2"/>`
    ),
    week4: ICON(`<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>`),
    week5: ICON(`<path d="M3 19c4 0 4.4-13 9-13s5 13 9 13"/>`),
    week6: ICON(`<path d="M6 20V10a6 6 0 0 1 6-6"/><path d="M18 20V10a6 6 0 0 0-6-6"/>`),
    week7: ICON(
      `<circle cx="6" cy="7" r="1.9"/><circle cx="6" cy="17" r="1.9"/><circle cx="18" cy="12" r="1.9"/><path d="M7.7 7.8l8.6 3.4M7.7 16.2l8.6-3.4"/>`
    ),
    week8: ICON(
      `<rect x="4" y="9" width="16" height="9" rx="3"/><path d="M12 9V5.5"/><circle cx="12" cy="4.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="9" cy="13.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="13.5" r="1" fill="currentColor" stroke="none"/>`
    ),
    week9: ICON(`<path d="M12 4 4 8l8 4 8-4-8-4z"/><path d="M4 12l8 4 8-4"/><path d="M4 16l8 4 8-4"/>`),
    exam: ICON(`<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h6M10 16h6"/>`),
    paperc: ICON(`<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 15l2 2 3-3"/>`),
    revbank: ICON(`<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 8h7M8 12h7M8 16h4"/>`),
  };

  const CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7"/></svg>`;

  function railItemHTML(item, active, children) {
    return `
      <li class="rail-week">
        <button class="rail-item ${active ? "active" : ""} ${item.optional ? "optional" : ""} ${
      item.soft ? "soft" : ""
    } ${item.done ? "done" : ""}" data-page="${item.id}" title="${item.title}">
          <span class="ic">${ICONS[item.id] || ""}</span>
          <span class="t">${item.title}</span>
          <span class="chk">${CHECK}</span>
        </button>
        ${children || ""}
      </li>`;
  }

  function railStepsHTML(data) {
    const items = data.sections
      .map(
        (sec, i) => `
        <li>
          <button class="rail-step ${i === state.step ? "current" : ""} ${stepDone(sec, data.id) ? "done" : ""}"
            data-step="${i}" title="${sec.title}"
            ${i === state.step ? 'aria-current="step"' : ""}>
            <span class="rt">${shortTitle(data.id, sec)}</span>
            <span class="chk">${CHECK}</span>
          </button>
        </li>`
      )
      .join("");
    return `<ol class="rail-steps">${items}</ol>`;
  }

  function buildRail() {
    const nav = $("#railNav");
    const items = WEEKS.map((w) => {
      const qs = allQuestions(w.id);
      const data = weekData(w.id);
      const done = data
        ? data.sections.every((sec) => stepDone(sec, w.id))
        : qs.length > 0 && qs.every(isAnswered);
      return {
        id: w.id,
        title: w.title,
        done: done,
        optional: !!w.optional,
        soft: !weekData(w.id),
      };
    });
    items.push({
      id: "exam",
      title: "Sample paper · full mock",
      done: allQuestions("exam").every(isAnswered),
      soft: false,
      group: "Assessment",
    });
    items.push({
      id: "paperc",
      title: "Paper C · the real exam",
      done: allQuestions("paperc").every(isAnswered),
      soft: false,
      group: "Assessment",
    });
    items.push({
      id: "revbank",
      title: "Revision bank · 227 questions",
      done: allQuestions("revbank").every(isAnswered),
      soft: false,
      group: "Assessment",
    });
    let lastGroup = null;
    nav.innerHTML = `<ul class="rail-list">${items
      .map((i) => {
        const group =
          i.group ||
          (i.optional ? "Refresher" : i.id === "week9" ? "Prototype" : "Core modules");
        const head =
          group !== lastGroup ? `<li class="rail-group">${group}</li>` : "";
        lastGroup = group;
        return (
          head +
          railItemHTML(
            i,
            i.id === state.page,
            i.id === state.page && weekData(i.id) ? railStepsHTML(weekData(i.id)) : ""
          )
        );
      })
      .join("")}</ul>`;
  }

  function updateRailProgress() {
    buildRail();
    if (PAPERS[state.page]) updateExamHud(state.page);
  }

  function refreshStepHud() {
    const data = weekData(state.page);
    if (!data) return;
    const sec = data.sections[state.step];
    if (!sec) return;
    const qs = stepQuestions(sec);
    const answered = qs.filter(isAnswered).length;
    const meta = $(".step-checks");
    if (meta) meta.textContent = `${answered} of ${qs.length} checks answered`;
    buildRail();
  }

  /* ---------------- routing ---------------- */

  function render(page, step) {
    clearInterval(window.__examTick);
    closeVideo();
    state.page = page;
    const week = WEEKS.find((w) => w.id === page);
    const data = weekData(page);
    const maxStep = data ? data.sections.length - 1 : 0;
    const stepIdx = Math.max(0, Math.min(step || 0, maxStep));
    state.step = stepIdx;

    if (PAPERS[page]) {
      view.innerHTML = examPageHTML(page);
      startTimer(page);
      updateExamHud(page);
    } else if (week && data) {
      view.innerHTML = weekPageHTML(week, data, stepIdx);
    } else if (week) {
      view.innerHTML = placeholderHTML(week);
    }

    applyCodeVisibility();

    buildRail();
    updateRailProgress();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.title = week
      ? data
        ? `${weekCrumb(week)} · ${week.title} · Step ${stepIdx + 1}/${data.sections.length} — AI Trainer`
        : `${weekCrumb(week)} · ${week.title} — AI Trainer`
      : `${PAPERS[page].title} — AI Trainer`;
    $("#rail").classList.remove("open");
  }

  function go(page, step) {
    const hash = step ? `#/${page}/${step}` : `#/${page}`;
    if ((location.hash || "") === hash) {
      render(page, step);
      return;
    }
    location.hash = hash;
  }

  function routeFromHash() {
    const raw = (location.hash || "").replace(/^#\//, "");
    const parts = raw.split("/");
    const id = parts[0];
    if (PAPERS[id]) return { page: id, step: 0 };
    if (!WEEKS.some((w) => w.id === id)) return { page: "week1", step: 0 };
    const data = weekData(id);
    const max = data ? data.sections.length - 1 : 0;
    const step = Math.max(0, Math.min(parseInt(parts[1], 10) || 0, max));
    return { page: id, step: step };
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

  /* ---------------- code column visibility ---------------- */

  function syncCodeButton() {
    const btn = $("#codeToggle");
    if (!btn) return;
    btn.setAttribute("aria-pressed", state.codeOff ? "false" : "true");
    btn.setAttribute("title", state.codeOff ? "Show the code column" : "Hide the code column");
    btn.setAttribute(
      "aria-label",
      state.codeOff ? "Show the code column" : "Hide the code column"
    );
  }

  function applyRail() {
    const app = document.querySelector(".app");
    if (!app) return;
    app.classList.toggle("rail-collapsed", state.railOff);
    const collapse = $("#railCollapse");
    if (collapse) {
      collapse.setAttribute("aria-expanded", state.railOff ? "false" : "true");
      const label = state.railOff ? "Expand the sidebar" : "Collapse the sidebar";
      collapse.setAttribute("aria-label", label);
      collapse.setAttribute("title", label);
    }
    const tools = $("#mainTools");
    const week = WEEKS.find((w) => w.id === state.page);
    const isWeek = !!(week && weekData(state.page));
    if (tools) tools.hidden = !isWeek;
  }

  function setRail(off) {
    state.railOff = off;
    try {
      localStorage.setItem(RAIL_KEY, off ? "off" : "on");
    } catch (err) {
      /* private mode: the choice simply does not persist */
    }
    applyRail();
  }

  /* ---------------- written explanations on/off ---------------- */

  function applyProse() {
    document.documentElement.dataset.prose = state.prose ? "on" : "off";
    const btn = $("#proseToggle");
    if (!btn) return;
    const label = state.prose ? "Hide explanations" : "Show explanations";
    btn.setAttribute("aria-pressed", state.prose ? "true" : "false");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", state.prose ? "Hide the written explanations" : "Show the written explanations");
    const span = btn.querySelector(".pt-label");
    if (span) span.textContent = label;
  }

  function setProse(on) {
    state.prose = on;
    try {
      localStorage.setItem(PROSE_KEY, on ? "on" : "off");
    } catch (err) {
      /* private mode: the choice simply does not persist */
    }
    applyProse();
  }

  function applyCodeVisibility() {
    const codeCol = $("#codecol");
    if (!codeCol) return;
    const week = WEEKS.find((w) => w.id === state.page);
    const isWeek = !!(week && weekData(state.page));
    const show = isWeek && !state.codeOff;
    codeCol.hidden = !show;
    codeCol.innerHTML = show ? codeColumnHTML(state.page) : "";
    document.querySelector(".app").classList.toggle("no-code", !show);
    const codeBtn = $("#codeToggle");
    if (codeBtn) codeBtn.hidden = !isWeek;
    applyRail();
    syncCodeButton();
  }

  function clampWidth(w) {
    const railW = state.railOff ? RAIL_COLLAPSED_W : RAIL_W;
    const maxByWindow = window.innerWidth - railW - LESSON_MIN - SPLIT_W;
    return Math.max(CODE_MIN, Math.min(w, Math.min(900, maxByWindow)));
  }

  function applyCodeWidth(w) {
    document.documentElement.style.setProperty("--codew", w + "px");
  }

  function applyCodePrefs() {
    document.documentElement.style.setProperty("--code-size", state.codeSize + "px");
    document.documentElement.dataset.wrap = state.wrap ? "on" : "off";
    document.querySelectorAll("[data-code-wrap]").forEach((btn) => {
      btn.setAttribute("aria-pressed", state.wrap ? "true" : "false");
    });
  }

  function adjustCodeSize(dir) {
    const next = Math.round(state.codeSize + dir);
    state.codeSize = Math.min(20, Math.max(10, next));
    applyCodePrefs();
    try {
      localStorage.setItem(SIZE_KEY, String(state.codeSize));
    } catch (err) {
      /* private mode: the size simply does not persist */
    }
  }

  function toggleWrap() {
    state.wrap = !state.wrap;
    applyCodePrefs();
    try {
      localStorage.setItem(WRAP_KEY, state.wrap ? "on" : "off");
    } catch (err) {
      /* private mode: the choice simply does not persist */
    }
  }

  /* ---------------- theme ---------------- */

  function syncThemeButton() {
    const btn = $("#themeToggle");
    if (!btn) return;
    const dark = document.documentElement.dataset.theme === "dark";
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("title", dark ? "Light mode" : "Dark mode");
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("ai-trainer.theme.v2", theme);
    } catch (err) {
      /* private mode: the theme simply does not persist */
    }
    syncThemeButton();
  }

  /* ---------------- column splitter ---------------- */

  function saveWidth(w) {
    state.codeW = w;
    applyCodeWidth(w);
    try {
      localStorage.setItem(WIDTH_KEY, String(w));
    } catch (err) {
      /* private mode: the width simply does not persist */
    }
  }

  function startSplit(e) {
    if (window.innerWidth < 1280 || state.codeOff) return;
    e.preventDefault();
    document.body.classList.add("resizing");
    const move = (ev) => {
      const w = clampWidth(window.innerWidth - ev.clientX - SPLIT_W);
      state.codeW = w;
      applyCodeWidth(w);
    };
    const up = () => {
      document.removeEventListener("pointermove", move);
      document.body.classList.remove("resizing");
      saveWidth(state.codeW);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up, { once: true });
  }

  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("#splitter")) startSplit(e);
  });

  document.addEventListener("dblclick", (e) => {
    if (e.target.closest("#splitter")) saveWidth(500);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeVideo();
  });

  document.addEventListener("keydown", (e) => {
    if (!e.target.closest("#splitter")) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const step = e.shiftKey ? 60 : 20;
    const next = e.key === "ArrowLeft" ? state.codeW + step : state.codeW - step;
    saveWidth(clampWidth(next));
  });

  /* ---------------- events ---------------- */

  document.addEventListener("click", (e) => {
    const codeJump = e.target.closest("[data-codeline], [data-codepanel]");
    if (codeJump) {
      if (codeJump.dataset.codeline) {
        jumpToLine(codeJump.dataset.codeline, codeJump.dataset.codeend);
      } else {
        showCodePanel(codeJump.dataset.codepanel);
      }
      return;
    }

    const lineRef = e.target.closest(".lineref");
    if (lineRef) {
      jumpToLine(lineRef.dataset.line, lineRef.dataset.end);
      return;
    }

    const codeTab = e.target.closest("[data-codetab]");
    if (codeTab) {
      setCodeTab(codeTab.dataset.codetab);
      return;
    }

    const videoBtn = e.target.closest("[data-video]");
    if (videoBtn) {
      openVideo(
        videoBtn.dataset.video,
        videoBtn.dataset.vertical === "1",
        videoBtn.dataset.videoTitle
      );
      return;
    }

    if (e.target.closest("#videoClose") || e.target.id === "videoBox") {
      closeVideo();
      return;
    }

    if (e.target.closest("#proseToggle")) {
      setProse(!state.prose);
      return;
    }

    if (e.target.closest("#themeToggle")) {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
      return;
    }

    if (e.target.closest("#codeToggle")) {
      state.codeOff = !state.codeOff;
      try {
        localStorage.setItem(CODE_KEY, state.codeOff ? "off" : "on");
      } catch (err) {
        /* private mode: the choice simply does not persist */
      }
      applyCodeVisibility();
      return;
    }

    if (e.target.closest("#railCollapse")) {
      setRail(!state.railOff);
      return;
    }

    const sizeBtn = e.target.closest("[data-code-size]");
    if (sizeBtn) {
      adjustCodeSize(Number(sizeBtn.dataset.codeSize));
      return;
    }

    if (e.target.closest("[data-code-wrap]")) {
      toggleWrap();
      return;
    }

    const stepBtn = e.target.closest("[data-step]");
    if (stepBtn && !stepBtn.disabled) {
      go(state.page, Number(stepBtn.dataset.step));
      return;
    }

    const move = e.target.closest("[data-move]");
    if (move && !move.disabled) {
      const data = weekData(state.page);
      const week = WEEKS.find((w) => w.id === state.page);
      if (!data || !week) return;
      if (Number(move.dataset.move) > 0) markStepDone(state.page, state.step);
      const target = state.step + Number(move.dataset.move);
      if (target < 0) return;
      if (target >= data.sections.length) {
        const next = WEEKS.find((w) => w.n === week.n + 1);
        if (next) go(next.id, 0);
        else go("exam");
      } else {
        go(state.page, target);
      }
      return;
    }

    const railItem = e.target.closest("[data-page]");
    if (railItem) {
      if (railItem.dataset.page === state.page) {
        $("#rail").classList.remove("open");
        return;
      }
      go(railItem.dataset.page);
      return;
    }

    const examMove = e.target.closest("[data-exam-move]");
    if (examMove && PAPERS[state.page] && !examMove.disabled) {
      const qs = allQuestions(state.page);
      const next = examIndex(state.page) + Number(examMove.dataset.examMove);
      if (next >= 0 && next <= qs.length) {
        state.examIdx[state.page] = next;
        paintExam(state.page);
      }
      return;
    }

    if (e.target.closest("[data-exam-restart]") && PAPERS[state.page]) {
      resetExam(state.page);
      return;
    }

    const mapBtn = e.target.closest("[data-exam-map]");
    if (mapBtn && PAPERS[state.page]) {
      const old = $("#examMap");
      if (!old) return;
      const wasOpen = !old.hidden;
      old.outerHTML = examMapHTML(state.page);
      const fresh = $("#examMap");
      fresh.hidden = wasOpen;
      document
        .querySelectorAll("[data-exam-map][aria-expanded]")
        .forEach((b) => b.setAttribute("aria-expanded", String(!wasOpen)));
      if (!wasOpen) fresh.querySelector(".em-body").scrollTop = 0;
      return;
    }

    const examGoto = e.target.closest("[data-exam-goto]");
    if (examGoto && PAPERS[state.page]) {
      state.examIdx[state.page] = Number(examGoto.dataset.examGoto);
      paintExam(state.page);
      const map = $("#examMap");
      if (map) {
        map.hidden = true;
        document
          .querySelectorAll("[data-exam-map][aria-expanded]")
          .forEach((b) => b.setAttribute("aria-expanded", "false"));
      }
      return;
    }

    /* A multi-part card: the option belongs to one box, not to the card. */
    const partOpt = e.target.closest("[data-partopt]");
    if (partOpt && !partOpt.disabled) {
      const q = findQuestion(partOpt.dataset.partqid);
      const i = Number(partOpt.dataset.parti);
      const j = Number(partOpt.dataset.partopt);
      if (!q || !q.parts || !q.parts[i]) return;
      recordPart(q, i, j, !!q.parts[i].options[j].correct);
      repaintCard(partOpt, q);
      return;
    }

    const partCheck = e.target.closest("[data-partcheck]");
    if (partCheck) {
      const qid = partCheck.dataset.partcheck;
      const q = findQuestion(qid);
      const i = Number(partCheck.dataset.parti);
      if (!q || !q.parts || !q.parts[i]) return;
      const input = document.querySelector(`[data-partnum="${qid}"][data-parti="${i}"]`);
      if (!input) return;
      const val = parseFloat(String(input.value).replace(",", ".").replace("−", "-"));
      if (Number.isNaN(val)) {
        input.focus();
        return;
      }
      const p = q.parts[i];
      const ok = Math.abs(val - p.answer) <= (p.tol != null ? p.tol : 0.01);
      recordPart(q, i, val, ok);
      repaintCard(partCheck, q);
      return;
    }

    const point = e.target.closest("[data-checkpoint], .qc-row");
    if (point) {
      e.preventDefault();
      const card = point.closest(".q");
      const q = card && findQuestion(card.dataset.qid);
      if (!q || !q.points) return;
      const box = point.matches("[data-checkpoint]")
        ? point
        : point.querySelector("[data-checkpoint]");
      const i = Number(box.dataset.checkpoint);
      const ticked = checklistTicked(q).slice();
      const pos = ticked.indexOf(i);
      if (pos > -1) ticked.splice(pos, 1);
      else ticked.push(i);
      const prev = state.answers[q.id];
      recordChecklist(q, ticked, !!(prev && prev.revealed));
      repaintCard(point, q);
      return;
    }

    const reveal = e.target.closest("[data-checkreveal]");
    if (reveal) {
      const q = findQuestion(reveal.dataset.checkreveal);
      if (!q || !q.points) return;
      recordChecklist(q, checklistTicked(q), true);
      repaintCard(reveal, q);
      return;
    }

    const opt = e.target.closest(".opt");
    if (opt && !opt.disabled) {
      const qid = opt.dataset.qid;
      const q = findQuestion(qid);
      const i = Number(opt.dataset.i);
      if (!q) return;
      const ok = !!choicesFor(q)[i].correct;
      record(q, i, ok);
      const card = opt.closest(".q");
      card.outerHTML = questionHTML(q, answerOpts());
      if (PAPERS[state.page]) updateExamHud(state.page);
      refreshStepHud();
      return;
    }

    const check = e.target.closest("[data-check]");
    if (check) {
      const qid = check.dataset.check;
      const q = findQuestion(qid);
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
      card.outerHTML = questionHTML(q, answerOpts());
      if (PAPERS[state.page]) updateExamHud(state.page);
      refreshStepHud();
      return;
    }

    const fig = e.target.closest("figure[data-slide]");
    if (fig) {
      const scope = fig.closest(".step-panel") || fig.parentElement;
      const strip = [...scope.querySelectorAll("figure[data-slide]")];
      const list = strip.map((f) => ({
        src: f.querySelector("img").src,
        cap: f.dataset.cap || "",
      }));
      lb.open(
        fig.querySelector("img").src,
        fig.dataset.cap || "",
        list,
        strip.indexOf(fig)
      );
      return;
    }

    if (e.target.id === "lbClose") lb.close();
    if (e.target.id === "lbPrev") lb.step(-1);
    if (e.target.id === "lbNext") lb.step(1);
    if (e.target.classList.contains("lightbox")) lb.close();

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
    if (e.key === "Enter" && e.target.matches("[data-partnum]")) {
      const btn = document.querySelector(
        `[data-partcheck="${e.target.dataset.partnum}"][data-parti="${e.target.dataset.parti}"]`
      );
      if (btn) btn.click();
    }
  });

  window.addEventListener("hashchange", () => {
    const r = routeFromHash();
    render(r.page, r.step);
  });

  /* ---------------- boot ---------------- */

  load();
  syncThemeButton();
  applyCodeWidth(state.codeW);
  applyCodePrefs();
  applyProse();
  const boot = routeFromHash();
  render(boot.page, boot.step);
})();

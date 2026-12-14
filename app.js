/* =====================================================================
   PRACTICEPATH - APP LOGIC
   Reads SECTIONS from data.js. You normally don't need to edit this file.
   ===================================================================== */

/* Storage keys keep their original names (and ticks use "Topic::Problem name"),
   so progress saved before the rename still shows up. */
const KEYS = {
  done: "dsa-practice-tracker-v1",
  notes: "coding-tracker-notes-v1",
  revise: "coding-tracker-revise-v1",
  open: "coding-tracker-open-v1",
};

/* ---------- Storage (never throws) ---------- */
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
}

let completed = load(KEYS.done, {});
let notes = load(KEYS.notes, {});
let revise = load(KEYS.revise, {});
let openTopics = new Set(load(KEYS.open, ["t0-0"]));
const openNotes = new Set();
let openingTopic = null;

/* ---------- Flatten the data once ---------- */
const ALL = [];
SECTIONS.forEach((section, s) => {
  section.topics.forEach((topic, t) => {
    topic.problems.forEach((problem) => {
      ALL.push({
        s, t, section, topic, problem,
        i: ALL.length,
        tid: `t${s}-${t}`,
        key: topic.title + "::" + problem.name,
      });
    });
  });
});

/* Warn (in the console) about data mistakes that would break progress tracking */
(function checkData() {
  const seen = new Set();
  ALL.forEach((e) => {
    if (seen.has(e.key)) console.warn("PracticePath: duplicate problem key, ticks will clash:", e.key);
    seen.add(e.key);
    if (!["Easy", "Medium", "Hard"].includes(e.problem.level)) console.warn("PracticePath: unknown level:", e.key, e.problem.level);
  });
})();

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);

function esc(text) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, (c) => map[c]);
}
function fmt(text) { return esc(text).replace(/`([^`]+)`/g, "<code>$1</code>"); }
function safeUrl(url) { return /^https?:\/\//i.test(url) ? esc(url) : "#"; }
function platform(source) {
  if (/leetcode/i.test(source)) return "leetcode";
  if (/gfg|geeks/i.test(source)) return "gfg";
  return "other";
}
function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}
const isDone = (e) => Boolean(completed[e.key]);
const isRevise = (e) => Boolean(revise[e.key]);
const inTopic = (tid) => ALL.filter((e) => e.tid === tid);
const doneIn = (list) => list.filter(isDone).length;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

/* ---------- Filters ---------- */
function filtersActive() {
  return Boolean($("searchInput").value.trim()) ||
    $("levelFilter").value !== "All" || $("statusFilter").value !== "All";
}

function matches(e) {
  const q = $("searchInput").value.trim().toLowerCase();
  const level = $("levelFilter").value;
  const status = $("statusFilter").value;
  if (q) {
    const hay = [e.problem.name, e.problem.pattern, e.problem.level, e.problem.source, e.topic.title, e.section.title]
      .join(" ").toLowerCase();
    if (!hay.includes(q)) return false;
  }
  if (level !== "All" && e.problem.level !== level) return false;
  if (status === "Done" && !isDone(e)) return false;
  if (status === "Todo" && isDone(e)) return false;
  if (status === "Revise" && !isRevise(e)) return false;
  return true;
}

/* ---------- Rendering: hero ---------- */
let firstPaint = true;

function nextUp() { return ALL.find((e) => !isDone(e)); }

function renderHero() {
  const total = ALL.length;
  const done = doneIn(ALL);
  const marked = ALL.filter(isRevise).length;
  const next = nextUp();

  $("resumeBtn").textContent = !next ? "All problems solved"
    : done === 0 ? `Start with ${next.problem.name}`
    : `Continue with ${next.problem.name}`;
  $("resumeBtn").disabled = !next;

  $("lede").textContent = `${total} problems, in order. One step at a time.`;
  $("levelText").innerHTML = ["Easy", "Medium", "Hard"].map((lv) => {
    const list = ALL.filter((e) => e.problem.level === lv);
    return list.length ? `<span class="lv-chip ${lv}">${lv} <b>${doneIn(list)}/${list.length}</b></span>` : "";
  }).join("");

  $("summaryText").innerHTML =
    `<strong>${done}</strong> of ${total} solved` +
    (total - done ? `, ${total - done} to go` : "") +
    (marked ? `, ${marked} marked to revise` : "");

  /* one tick per problem, in order, with a gap between the two parts */
  let strip = "";
  let lastSection = 0;
  ALL.forEach((e) => {
    if (e.s !== lastSection) { strip += `<span class="strip-gap"></span>`; lastSection = e.s; }
    const cls = ["tick-cell", isDone(e) ? "done" : "", isRevise(e) ? "revise" : ""].join(" ");
    strip += `<button type="button" tabindex="-1" class="${cls}" data-part="${e.section.id}" data-go="${e.i}" style="--i:${e.i}" title="${esc(e.problem.name)}"></button>`;
  });
  const stripEl = $("strip");
  stripEl.innerHTML = strip;
  stripEl.classList.toggle("intro", firstPaint);

  $("partCards").innerHTML = SECTIONS.map((section, s) => {
    const list = ALL.filter((e) => e.s === s);
    const d = doneIn(list);
    return `
      <button type="button" class="part-card" data-part="${section.id}" data-gopart="${s}">
        <div class="pc-top">
          <span class="pc-title">${esc(section.title)}</span>
          <span class="pc-num">${d}<small> / ${list.length}</small></span>
        </div>
        <p class="pc-sub">${section.topics.length} topics</p>
        <span class="bar"><i style="width:${pct(d, list.length)}%"></i></span>
      </button>`;
  }).join("");
}

/* ---------- Rendering: rail + jump menu ---------- */
let activeTopic = null;

function renderRail() {
  $("railNav").innerHTML = SECTIONS.map((section, s) => {
    const list = ALL.filter((e) => e.s === s);
    const nodes = section.topics.map((topic, t) => {
      const tid = `t${s}-${t}`;
      const items = inTopic(tid);
      const d = doneIn(items);
      const cls = ["node", d === items.length ? "complete" : "", tid === activeTopic ? "active" : ""].join(" ");
      return `
        <li>
          <button type="button" class="${cls}" data-goto="${tid}">
            <span class="dot" style="--pct:${pct(d, items.length)}"></span>
            <span class="node-title">${esc(topic.title)}</span>
            <span class="node-count">${d}/${items.length}</span>
          </button>
        </li>`;
    }).join("");
    return `
      <section class="rail-part" data-part="${section.id}">
        <h2 class="rail-head"><span>${esc(section.label)}: ${esc(section.title)}</span><span>${doneIn(list)}/${list.length}</span></h2>
        <ul class="rail-list">${nodes}</ul>
      </section>`;
  }).join("");
}

function renderJump() {
  $("jumpSelect").innerHTML = `<option value="">Jump to topic</option>` + SECTIONS.map((section, s) =>
    `<optgroup label="${esc(section.label)}: ${esc(section.title)}">` +
    section.topics.map((topic, t) => `<option value="t${s}-${t}">${esc(topic.title)}</option>`).join("") +
    `</optgroup>`).join("");
}

/* ---------- Rendering: content ---------- */
const CHEV = `<svg class="chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const NOTE_ICON = `<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M5 4h14v12l-5 5H5z M14 21v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
const STAR_ICON = `<svg class="fillable" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;

function rowHtml(e) {
  const p = e.problem;
  const done = isDone(e);
  const hasNote = Boolean(notes[e.key]);
  const noteOpen = openNotes.has(e.key);
  return `
    <li class="prob ${done ? "done" : ""}" id="p-${e.i}" data-i="${e.i}">
      <label class="tick">
        <input type="checkbox" data-check="${e.i}" ${done ? "checked" : ""} aria-label="Mark ${esc(p.name)} as solved">
      </label>
      <div>
        <a class="prob-name" href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a>
        <div class="prob-concept">${fmt(p.pattern)}</div>
      </div>
      <div class="prob-meta">
        <span class="level ${esc(p.level)}">${esc(p.level)}</span>
        <a class="plat" data-plat="${platform(p.source)}" href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.source)}</a>
      </div>
      <div class="prob-actions">
        <button type="button" class="icon note-btn ${hasNote ? "has-note" : ""}" data-note="${e.i}" aria-pressed="${noteOpen}" aria-label="${hasNote ? "Edit" : "Add"} note for ${esc(p.name)}" title="Note">${NOTE_ICON}</button>
        <button type="button" class="icon" data-star="${e.i}" aria-pressed="${isRevise(e)}" aria-label="Mark ${esc(p.name)} to revise" title="Revise later">${STAR_ICON}</button>
      </div>
      ${noteOpen ? `<div class="note-row"><textarea data-notetext="${e.i}" placeholder="Your approach, the trick, where you got stuck" aria-label="Note for ${esc(p.name)}">${esc(notes[e.key] || "")}</textarea></div>` : ""}
    </li>`;
}

function renderContent() {
  const active = filtersActive();
  let shown = 0;

  const html = SECTIONS.map((section, s) => {
    const topicsHtml = section.topics.map((topic, t) => {
      const tid = `t${s}-${t}`;
      const items = inTopic(tid);
      const visible = items.filter(matches);
      if (active && !visible.length) return "";
      shown += visible.length;
      const d = doneIn(items);
      const open = active || openTopics.has(tid);
      const theory = topic.theory && topic.theory.length
        ? `<div class="theory"><span>Read first:</span>${topic.theory.map((x) =>
            `<a href="${safeUrl(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>`).join("")}</div>`
        : "";
      return `
        <section class="topic ${open ? "open" : ""} ${d === items.length ? "complete" : ""}" id="${tid}" data-tid="${tid}">
          <button type="button" class="topic-head" data-toggle="${tid}" aria-expanded="${open}">
            ${CHEV}
            <span class="topic-name">${esc(topic.title)}</span>
            <span class="topic-meta">
              <span class="bar"><i style="width:${pct(d, items.length)}%"></i></span>
              <span class="topic-count">${d}/${items.length}</span>
            </span>
          </button>
          ${open ? `<div class="topic-body ${openingTopic === tid ? "entering" : ""}">${theory}<ul class="probs">${visible.map(rowHtml).join("")}</ul></div>` : ""}
        </section>`;
    }).join("");

    if (!topicsHtml) return "";
    return `
      <section class="part" id="part-${section.id}" data-part="${section.id}">
        <div class="part-head">
          <span class="part-badge">${s + 1}</span>
          <div>
            <h2>${esc(section.title)}</h2>
            <p>${esc(section.blurb)}</p>
          </div>
        </div>
        ${topicsHtml}
      </section>`;
  }).join("");

  $("content").innerHTML = html || `
    <div class="empty">
      <p>No problems match these filters.</p>
      <button type="button" class="btn" id="clearFilters">Clear filters</button>
    </div>`;

  $("visibleCount").textContent = `Showing ${shown} of ${ALL.length} problems`;
  observeTopics();
}

/* ---------- Light-weight refresh after a tick (keeps scroll and layout still) ---------- */
function refreshProgress() {
  renderHero();
  renderRail();
  document.querySelectorAll(".topic").forEach((el) => {
    const items = inTopic(el.dataset.tid);
    const d = doneIn(items);
    el.classList.toggle("complete", d === items.length);
    el.querySelector(".topic-count").textContent = `${d}/${items.length}`;
    el.querySelector(".bar > i").style.width = pct(d, items.length) + "%";
  });
}

function renderAll() {
  renderHero();
  renderRail();
  renderContent();
  firstPaint = false;
}

/* ---------- Navigation ---------- */
function openTopic(tid) {
  if (filtersActive()) {
    clearFilters();
  }
  openTopics.add(tid);
  save(KEYS.open, [...openTopics]);
}

function clearFilters() {
  $("searchInput").value = "";
  $("levelFilter").value = "All";
  $("statusFilter").value = "All";
}

function goToTopic(tid) {
  openTopic(tid);
  renderContent();
  $(tid).scrollIntoView({ block: "start" });
}

function goToProblem(i) {
  const e = ALL[i];
  openTopic(e.tid);
  renderContent();
  const row = $("p-" + i);
  if (!row) return;
  row.scrollIntoView({ block: "center" });
  row.classList.remove("flash");
  void row.offsetWidth;
  row.classList.add("flash");
}

/* scrollspy: highlight the topic you're reading in the rail */
let observer = null;
function observeTopics() {
  if (observer) observer.disconnect();
  if (!("IntersectionObserver" in window)) return;
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.dataset.tid !== activeTopic) {
        activeTopic = entry.target.dataset.tid;
        document.querySelectorAll(".node").forEach((n) => n.classList.toggle("active", n.dataset.goto === activeTopic));
      }
    });
  }, { rootMargin: "-15% 0px -75% 0px" });
  document.querySelectorAll(".topic").forEach((el) => observer.observe(el));
}

/* ---------- Events ---------- */
document.addEventListener("click", (event) => {
  const t = event.target.closest("[data-toggle],[data-star],[data-note],[data-goto],[data-go],[data-gopart],#clearFilters");
  if (!t) return;

  if (t.dataset.toggle) {
    const tid = t.dataset.toggle;
    if (openTopics.has(tid)) {
      openTopics.delete(tid);
      openingTopic = null;
    } else {
      openTopics.add(tid);
      openingTopic = tid;
    }
    save(KEYS.open, [...openTopics]);
    renderContent();
    openingTopic = null;
  } else if (t.dataset.star) {
    const e = ALL[Number(t.dataset.star)];
    if (revise[e.key]) delete revise[e.key]; else revise[e.key] = true;
    save(KEYS.revise, revise);
    t.setAttribute("aria-pressed", String(isRevise(e)));
    renderHero();
    /* with the "To revise" filter on, un-starring should remove the row */
    if ($("statusFilter").value === "Revise") renderContent();
  } else if (t.dataset.note) {
    const e = ALL[Number(t.dataset.note)];
    if (openNotes.has(e.key)) openNotes.delete(e.key); else openNotes.add(e.key);
    const row = $("p-" + e.i);
    const scrollY = window.scrollY;
    row.outerHTML = rowHtml(e);
    window.scrollTo(0, scrollY);
    const area = document.querySelector(`[data-notetext="${e.i}"]`);
    if (area) area.focus();
  } else if (t.dataset.goto) {
    goToTopic(t.dataset.goto);
  } else if (t.dataset.go) {
    goToProblem(Number(t.dataset.go));
  } else if (t.dataset.gopart !== undefined) {
    goToTopic(`t${t.dataset.gopart}-0`);
  } else if (t.id === "clearFilters") {
    clearFilters();
    renderContent();
  }
});

document.addEventListener("change", (event) => {
  const box = event.target.closest("[data-check]");
  if (!box) return;
  const e = ALL[Number(box.dataset.check)];
  if (box.checked) completed[e.key] = true; else delete completed[e.key];
  save(KEYS.done, completed);
  box.closest(".prob").classList.toggle("done", box.checked);
  refreshProgress();
});

document.addEventListener("input", (event) => {
  const area = event.target.closest("[data-notetext]");
  if (!area) return;
  const e = ALL[Number(area.dataset.notetext)];
  const value = area.value.trim();
  if (value) notes[e.key] = area.value; else delete notes[e.key];
  save(KEYS.notes, notes);
  const btn = document.querySelector(`[data-note="${e.i}"]`);
  if (btn) btn.classList.toggle("has-note", Boolean(value));
});

$("resumeBtn").addEventListener("click", () => {
  const next = nextUp();
  if (next) goToProblem(next.i);
});

["input", "change"].forEach((type) => {
  $("searchInput").addEventListener(type, renderContent);
});
$("levelFilter").addEventListener("change", renderContent);
$("statusFilter").addEventListener("change", renderContent);

$("jumpSelect").addEventListener("change", (event) => {
  if (event.target.value) goToTopic(event.target.value);
  event.target.value = "";
});

$("expandBtn").addEventListener("click", () => {
  clearFilters();
  SECTIONS.forEach((s, i) => s.topics.forEach((_, t) => openTopics.add(`t${i}-${t}`)));
  save(KEYS.open, [...openTopics]);
  renderContent();
});
$("collapseBtn").addEventListener("click", () => {
  clearFilters();
  openTopics.clear();
  save(KEYS.open, []);
  renderContent();
});

document.addEventListener("keydown", (event) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  if (event.key === "/" && !typing) {
    event.preventDefault();
    $("searchInput").focus();
  } else if (event.key === "Escape" && document.activeElement === $("searchInput")) {
    $("searchInput").value = "";
    $("searchInput").blur();
    renderContent();
  }
});

/* close the Backup menu when you click elsewhere */
document.addEventListener("click", (event) => {
  const menu = document.querySelector(".menu");
  if (menu && menu.open && !menu.contains(event.target)) menu.open = false;
  if (event.target.closest(".menu-pop button")) menu.open = false;
});

/* ---------- Export / import / reset ---------- */
$("exportBtn").addEventListener("click", () => {
  const json = JSON.stringify({ version: 2, completed, notes, revise }, null, 2);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  link.download = "practicepath-progress.json";
  link.click();
  URL.revokeObjectURL(link.href);
  toast("Progress exported");
});

$("importBtn").addEventListener("click", () => $("importFile").click());

$("importFile").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || !data.completed || typeof data.completed !== "object" || Array.isArray(data.completed)) throw new Error("Bad format");
    completed = { ...completed, ...data.completed };
    if (data.notes && typeof data.notes === "object") notes = { ...notes, ...data.notes };
    if (data.revise && typeof data.revise === "object") revise = { ...revise, ...data.revise };
    save(KEYS.done, completed); save(KEYS.notes, notes); save(KEYS.revise, revise);
    renderAll();
    toast("Progress imported");
  } catch {
    alert("That file isn't a progress export from PracticePath. Choose a .json file made with Export progress.");
  }
  event.target.value = "";
});

$("resetBtn").addEventListener("click", () => {
  if (!confirm("Reset every tick? Notes and revision stars are kept. Export first if you want a backup.")) return;
  completed = {};
  save(KEYS.done, completed);
  renderAll();
  toast("All ticks reset");
});

/* ---------- Start ---------- */
renderJump();
renderAll();

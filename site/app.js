// Function: picks a three-part plan (do, eat, end) from ideas.js to match the chosen
// group size, vibe, budget and company. Everything runs in the browser; saved and hidden
// ideas live in this device's localStorage.
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const SLOTS = [
    { key: "do", list: "DO", label: "First" },
    { key: "eat", list: "EAT", label: "Food" },
    { key: "end", list: "END", label: "Finish" },
  ];
  const COST = ["Free", "Cheap", "Bougie"];

  const store = {
    get(k, d) { try { const v = localStorage.getItem("fx." + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("fx." + k, JSON.stringify(v)); } catch {} },
  };

  // ---- ideas -------------------------------------------------------------------------
  const month = new Date().getMonth() + 1;
  const season = month >= 11 || month <= 2 ? "W" : month >= 6 && month <= 9 ? "S" : "";
  const byId = new Map();
  const ideas = { do: [], eat: [], end: [] };
  for (const slot of SLOTS) {
    for (const [id, title, desc, n, vibe, cost, flags, tip] of window.FX[slot.list]) {
      const idea = {
        id, title, desc, slot: slot.key, min: +n[0], max: +n[1], vibe, cost, tip,
        date: flags.includes("D"), boys: flags.includes("B"), mixed: flags.includes("M"),
        local: flags.includes("L"), season: flags.includes("W") ? "W" : flags.includes("S") ? "S" : "",
      };
      ideas[slot.key].push(idea);
      byId.set(id, idea);
    }
  }

  // ---- state -------------------------------------------------------------------------
  const settings = Object.assign({ mode: "hang", people: 4, vibe: "chill", budget: 1, huzz: false }, store.get("settings", {}));
  const saved = new Set(store.get("saved", []).filter((id) => byId.has(id)));
  const hidden = new Set(store.get("hidden", []).filter((id) => byId.has(id)));
  const recent = [];           // ids shown lately, so rerolls feel fresh
  let plan = [null, null, null]; // one { idea, tip } per slot
  let rolling = false;
  let fromLink = false;          // plan on screen came from someone else's link

  // ---- picking -----------------------------------------------------------------------
  function costOk(idea, s) {
    if (s.budget === 0) return idea.cost === 0;
    if (s.budget === 1) return idea.cost <= 1;
    return idea.slot === "end" || idea.cost >= 1; // bougie: nothing free, except how the night ends
  }
  // relax 0 = everything must match, 1 = ignore vibe, 2 = ignore vibe and budget
  function fits(idea, s, relax) {
    if (hidden.has(idea.id)) return false;
    if (idea.season && idea.season !== season) return false;
    const n = s.mode === "date" ? 4 : s.people;
    if (n < idea.min || n > idea.max) return false;
    if (s.mode === "date") { if (!idea.date || idea.boys) return false; }
    else if (s.huzz ? idea.boys : idea.mixed) return false;
    if (relax < 1 && idea.vibe !== "b" && idea.vibe !== (s.vibe === "chill" ? "c" : "h")) return false;
    if (relax < 2 && !costOk(idea, s)) return false;
    return true;
  }
  function pool(slot, s) {
    for (let relax = 0; relax <= 2; relax++) {
      const p = ideas[slot].filter((i) => fits(i, s, relax));
      if (p.length) return p;
    }
    return [];
  }
  function pick(slot, s, avoid) {
    const p = pool(slot, s);
    if (!p.length) return null;
    const weights = p.map((i) => {
      let w = i.cost === s.budget ? 3 : 1;
      if (i.local) w *= 1.3;
      if (recent.includes(i.id)) w *= 0.12;
      if (avoid && i.id === avoid && p.length > 1) w = 0;
      return w;
    });
    let r = Math.random() * weights.reduce((a, b) => a + b, 0);
    let idea = p[p.length - 1];
    for (let k = 0; k < p.length; k++) { r -= weights[k]; if (r <= 0) { idea = p[k]; break; } }
    recent.push(idea.id);
    if (recent.length > 24) recent.shift();
    return { idea, tip: tipFor(idea, s) };
  }
  function tipFor(idea, s) {
    const date = s.mode === "date";
    if (!date && !s.huzz) return "";
    if (idea.tip) return idea.tip;
    const tips = (date ? window.FX.DATE_TIPS : window.FX.HUZZ_TIPS)[idea.slot];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  // ---- rendering ---------------------------------------------------------------------
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const cards = $("#cards");

  function buildCards() {
    cards.textContent = "";
    SLOTS.forEach((slot, i) => {
      const li = el("li", "card");
      const top = el("div", "card-top");
      top.append(el("span", "step", `${i + 1} · ${slot.label}`), el("span", "badge cost"), el("span", "badge boise", "Boise"));
      const tip = el("p", "tip");
      tip.append(el("b", "", ""), el("span"));
      const actions = el("div", "card-actions");
      const again = el("button", "", "Swap");
      const heart = el("button", "", "Save");
      const hide = el("button", "", "Never again");
      [again, heart, hide].forEach((b) => (b.type = "button"));
      again.addEventListener("click", () => rerollOne(i));
      heart.addEventListener("click", () => toggleSave(i));
      hide.addEventListener("click", () => hideIdea(i));
      actions.append(again, heart, hide);
      li.append(top, el("h3"), el("p", "desc"), tip, actions);
      cards.append(li);
    });
  }

  function renderCard(i) {
    const li = cards.children[i];
    const entry = plan[i];
    const q = (s) => li.querySelector(s);
    li.classList.remove("spin");
    if (!entry) {
      q("h3").textContent = "Nothing left here";
      q(".desc").textContent = "You've hidden every idea that fits. Open Saved to bring them back.";
      q(".cost").hidden = q(".boise").hidden = q(".tip").hidden = q(".card-actions").hidden = true;
      return;
    }
    const { idea, tip } = entry;
    q("h3").textContent = idea.title;
    q(".desc").textContent = idea.desc;
    q(".cost").hidden = false;
    q(".cost").textContent = COST[idea.cost];
    q(".boise").hidden = !idea.local;
    q(".tip").hidden = !tip;
    q(".tip b").textContent = settings.mode === "date" ? "Date tip" : "Huzz tip";
    q(".tip span").textContent = tip;
    q(".card-actions").hidden = false;
    const heart = q(".card-actions").children[1];
    const on = saved.has(idea.id);
    heart.textContent = on ? "Saved" : "Save";
    heart.setAttribute("aria-pressed", String(on));
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Slot-machine reveal: titles flicker, then each card lands in turn.
  function reveal(indexes) {
    return Promise.all(indexes.map((i, order) => new Promise((done) => {
      const li = cards.children[i];
      if (still || !plan[i]) { renderCard(i); return done(); }
      const titles = ideas[SLOTS[i].key].map((x) => x.title);
      const h3 = li.querySelector("h3");
      li.classList.add("spin");
      li.querySelector(".desc").textContent = " ";
      li.querySelector(".tip").hidden = true;
      const timer = setInterval(() => { h3.textContent = titles[Math.floor(Math.random() * titles.length)]; }, 70);
      setTimeout(() => {
        clearInterval(timer);
        renderCard(i);
        li.classList.remove("land"); void li.offsetWidth; li.classList.add("land");
        if (navigator.vibrate) navigator.vibrate(12);
        done();
      }, 520 + order * 320);
    })));
  }

  // While a plan rolls, both roll buttons spin and say why they can't be tapped.
  function setBusy(on) {
    for (const b of [$("#go"), $("#again")]) {
      b.disabled = on;
      b.classList.toggle("busy", on);
    }
    $("#go .go-label").textContent = on ? "Finding it" : plan.some(Boolean) ? "Run it back" : "Find the function";
    $("#again .again-label").textContent = on ? "Rolling" : "Run it back";
  }
  // The plan screen: settings fold into one summary line, so the plan is all you see.
  function showPlan(enter) {
    const section = $("#plan");
    const wasHidden = section.hidden;
    section.hidden = false;
    setCollapsed(true);
    if (enter && wasHidden && !still) {
      section.classList.remove("enter"); void section.offsetWidth; section.classList.add("enter");
    }
  }
  function setLocked(on) {
    $("#plan").classList.toggle("locked", on);
    $("#planTitleText").textContent = on ? "The function is set" : "Finding the function";
  }

  async function rollAll() {
    if (rolling) return;
    rolling = true;
    $("#notice").hidden = true;
    plan = SLOTS.map((s) => pick(s.key, settings));
    setHash();
    setBusy(true);
    setLocked(false);
    showPlan(true);
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
    await reveal([0, 1, 2]);
    setBusy(false);
    rolling = false;
    win();
  }
  // Peak-end: the last card landing is the jackpot, so it gets its own beat.
  function win() {
    setLocked(true);
    if (navigator.vibrate) navigator.vibrate([14, 60, 28]);
  }
  async function rerollOne(i) {
    if (rolling) return;
    const before = plan[i] && plan[i].idea.id;
    const next = pick(SLOTS[i].key, settings, before);
    if (before && next && next.idea.id === before) { nope(cards.children[i], "That's the only one that fits"); return; }
    rolling = true;
    plan[i] = next;
    setHash();
    await reveal([i]);
    rolling = false;
  }
  // Shake for "can't do that", with the reason in a toast.
  function nope(node, msg) {
    toast(msg);
    if (still || !node) return;
    node.classList.remove("shake"); void node.offsetWidth; node.classList.add("shake");
  }

  // ---- saved and hidden --------------------------------------------------------------
  function toggleSave(i) {
    const id = plan[i] && plan[i].idea.id;
    if (!id) return;
    if (saved.has(id)) saved.delete(id); else { saved.add(id); toast("Saved"); }
    store.set("saved", [...saved]);
    renderCard(i);
    renderSavedCount();
  }
  function hideIdea(i) {
    const id = plan[i] && plan[i].idea.id;
    if (!id || rolling) return;
    hidden.add(id);
    saved.delete(id);
    store.set("hidden", [...hidden]);
    store.set("saved", [...saved]);
    renderSavedCount();
    toast("Won't show that one again");
    rolling = true;
    plan[i] = pick(SLOTS[i].key, settings);
    setHash();
    if (!plan[i]) nope(cards.children[i], "Nothing else fits these settings");
    reveal([i]).then(() => { rolling = false; });
  }
  function renderSavedCount() { $("#savedCount").textContent = saved.size; }
  function renderSaved() {
    const list = $("#savedList");
    list.textContent = "";
    for (const id of saved) {
      const idea = byId.get(id);
      const li = el("li");
      const txt = el("div", "txt");
      const slot = SLOTS.find((s) => s.key === idea.slot);
      txt.append(el("b", "", idea.title), el("small", "", `${slot.label} · ${COST[idea.cost]}${idea.local ? " · Boise" : ""}`));
      const rm = el("button", "ghost small", "Remove");
      rm.type = "button";
      rm.addEventListener("click", () => {
        saved.delete(id);
        store.set("saved", [...saved]);
        renderSaved(); renderSavedCount();
        plan.forEach((p, i) => { if (p && p.idea.id === id) renderCard(i); });
      });
      li.append(txt, rm);
      list.append(li);
    }
    $("#savedEmpty").hidden = saved.size > 0;
    $("#hiddenRow").hidden = hidden.size === 0;
    $("#hiddenText").textContent = `${hidden.size} hidden ${hidden.size === 1 ? "idea" : "ideas"}`;
  }

  // ---- sharing -----------------------------------------------------------------------
  // The plan rides in the link itself (#d12.e10.n20), so the group sees the same three.
  function setHash() {
    const ids = plan.map((p) => (p ? p.idea.id : "x")).join(".");
    try { history.replaceState(null, "", "#" + ids); } catch {}
    store.set("last", { ids, at: Date.now() }); // so closing the app mid-night keeps the plan
  }
  function loadHash() {
    const last = store.get("last", null);
    let hash = location.hash.slice(1);
    // Opened from the home screen with no link: bring back tonight's plan (12 hours).
    if (!hash && last && Date.now() - last.at < 12 * 3600e3) {
      hash = last.ids;
      try { history.replaceState(null, "", "#" + hash); } catch {}
    }
    fromLink = !!hash && !(last && last.ids === hash);
    const ids = hash.split(".");
    if (ids.length !== 3) return false;
    const found = ids.map((id, i) => { const idea = byId.get(id); return idea && idea.slot === SLOTS[i].key ? idea : null; });
    if (!found.some(Boolean)) return false;
    plan = found.map((idea) => (idea ? { idea, tip: tipFor(idea, settings) } : null));
    return true;
  }
  let shareTimer;
  function shareDone(label) {
    const b = $("#share");
    $("#shareLabel").textContent = label;
    b.classList.add("done");
    clearTimeout(shareTimer);
    shareTimer = setTimeout(() => { b.classList.remove("done"); $("#shareLabel").textContent = "Send to the group chat"; }, 2200);
  }
  async function share() {
    const lines = plan.map((p, i) => (p ? `${i + 1}. ${p.idea.title}` : null)).filter(Boolean);
    if (!lines.length) return;
    const text = `Tonight's function:\n${lines.join("\n")}`;
    const url = location.href;
    if (navigator.share) {
      try { await navigator.share({ title: "Function", text, url }); shareDone("Sent"); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(`${text}\n${url}`); shareDone("Copied"); }
    catch { toast("Copy the link from the address bar"); }
  }

  // Toasts wait while you hover them or while the app is in the background.
  const toastEl = $("#toast");
  let toastTimer, toastLeft = 0, toastStart = 0;
  function toastRun() {
    clearTimeout(toastTimer);
    toastStart = Date.now();
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), toastLeft);
  }
  function toastPause() {
    if (!toastEl.classList.contains("show")) return;
    clearTimeout(toastTimer);
    toastLeft = Math.max(600, toastLeft - (Date.now() - toastStart));
  }
  function toastResume() { if (toastEl.classList.contains("show")) toastRun(); }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    toastLeft = 2200;
    toastRun();
  }
  toastEl.addEventListener("pointerenter", toastPause);
  toastEl.addEventListener("pointerleave", toastResume);
  document.addEventListener("visibilitychange", () => (document.hidden ? toastPause() : toastResume()));

  // ---- controls ----------------------------------------------------------------------
  const form = $("#controls");
  function applySettings() {
    form.mode.value = settings.mode;
    form.people.value = String(settings.people);
    form.vibe.value = settings.vibe;
    form.budget.value = String(settings.budget);
    form.huzz.checked = settings.huzz;
    syncUi();
  }
  const BUDGET = ["Free", "Cheap", "Bougie"];
  function summaryText() {
    const date = settings.mode === "date";
    const who = date ? "Double date" : `${settings.people === 5 ? "5+" : settings.people} people`;
    return [who, settings.vibe === "hype" ? "Hype" : "Chill", BUDGET[settings.budget], !date && settings.huzz ? "Huzz" : ""].filter(Boolean).join(" · ");
  }
  function setCollapsed(on) {
    document.body.classList.toggle("collapsed", on);
    $("#summary").hidden = !on;
    $("#summary").setAttribute("aria-expanded", String(!on));
    $("#summaryText").textContent = summaryText();
  }
  function syncUi() {
    const date = settings.mode === "date";
    if ($("#summaryText")) $("#summaryText").textContent = summaryText();
    $("#peopleSet").hidden = date;   // a double date is always four
    $("#huzzRow").hidden = date;     // and the answer to "are girls coming" is yes
    document.documentElement.dataset.vibe = settings.vibe;
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.content = settings.vibe === "hype" ? "#17040f" : "#0b1026";
  }
  form.addEventListener("change", () => {
    settings.mode = form.mode.value;
    settings.people = +form.people.value;
    settings.vibe = form.vibe.value;
    settings.budget = +form.budget.value;
    settings.huzz = form.huzz.checked;
    store.set("settings", settings);
    syncUi();
    // Tips depend on who's coming, so refresh them on the plan already showing.
    plan.forEach((p, i) => { if (p) { p.tip = tipFor(p.idea, settings); renderCard(i); } });
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); rollAll(); });

  $("#share").addEventListener("click", share);
  $("#again").addEventListener("click", rollAll);
  $("#summary").addEventListener("click", () => {
    setCollapsed(false);
    const first = form.querySelector("input:checked");
    if (first) first.focus({ preventScroll: true });
  });
  const sheet = $("#savedSheet");
  $("#savedBtn").addEventListener("click", () => { renderSaved(); sheet.showModal(); });
  $("#savedClose").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  $("#hiddenReset").addEventListener("click", () => {
    hidden.clear();
    store.set("hidden", []);
    renderSaved();
    toast("They're back");
  });

  // ---- start -------------------------------------------------------------------------
  buildCards();
  applySettings();
  renderSavedCount();
  if (loadHash()) {
    showPlan(false);
    setLocked(true);
    setBusy(false);
    if (fromLink) {
      $("#notice").hidden = false;
      $("#notice").textContent = "This plan came from a link. Run it back to roll your own.";
    }
    [0, 1, 2].forEach(renderCard);
  }
  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();

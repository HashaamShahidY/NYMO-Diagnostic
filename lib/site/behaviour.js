/* NYMO Diagnostics: interactive product screens (made-up patients only).
   Called by <NymoBehaviour/> after initCore, once per page view. Every listener is tied to `signal`,
   so nothing runs on after the visitor leaves the page.
   Each block is driven by a data-attribute and works without the others. */
export function initSite(signal) {
  "use strict";
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  function flash(el) { if (reduce || !el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function nowTime() { var t = new Date(); return ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); }
  function press(group, btn) { group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); }); }
  function pressed(b) { return b.getAttribute("aria-pressed") === "true"; }
  function say(p, text) { $("span", p).textContent = text; p.hidden = false; flash(p); }

  /* ---------- tabs: arrows, Home and End move between tabs, select follows focus ---------- */
  $$("[data-tabset]").forEach(function (s) {
    var tabs = $$('[role="tab"]', s), panels = $$('[role="tabpanel"]', s);
    function select(i) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    }
    tabs.forEach(function (t, i) {
      on(t, "click", function () { select(i); });
      on(t, "keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + tabs.length) % tabs.length; select(n); tabs[n].focus();
      });
    });
  });

  /* ---------- lines that tick, with a count; "gate" also opens or holds the next step ---------- */
  $$("[data-tick]").forEach(function (t) {
    on(t, "click", function () {
      t.setAttribute("aria-pressed", pressed(t) ? "false" : "true");
      var c = t.closest("[data-checks]"); if (!c) return;
      var all = $$("[data-tick]", c), n = all.filter(pressed).length, out = $("[data-count]", c), full = n === all.length;
      out.textContent = n + " of " + all.length + " done"; out.className = "pill " + (full ? "pill-ok" : "pill-info");
      var g = c.dataset.checks === "gate" ? c.nextElementSibling : null;
      if (g) { $("span", g).textContent = full ? g.dataset.open : g.dataset.shut.replace("One check is", all.length - n > 1 ? all.length - n + " checks are" : "One check is").replace("wait for it", all.length - n > 1 ? "wait for them" : "wait for it"); g.classList.toggle("clear", full); }
    });
  });

  /* ---------- one-off actions: the button's message appears beside it ---------- */
  $$("[data-do]").forEach(function (b) {
    on(b, "click", function () { say(b.parentNode.querySelector(".done-msg"), b.dataset.do); b.disabled = true; });
  });

  /* ---------- filters ---------- */
  $$("[data-filter]").forEach(function (s) {
    var btns = $$("[data-f]", s), rows = $$("[data-s]", s);
    btns.forEach(function (b) {
      on(b, "click", function () { press(btns, b); rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.s !== b.dataset.f; }); });
    });
  });

  /* ---------- test tracker (signature) ---------- */
  var STAGE = ["Referred", "Booked", "Sample or scan taken", "Report", "Signed off", "Shared"];
  var MOVE = ["Book the test", "Record the test", "Add the report", "Sign off the report", "Share with patient and referrer", "Start again"];
  var AFTER = ["Waiting to be booked", "Reminder goes to the patient before the day", "Waiting for the report or result", "Waiting for a clinician to sign off", "Ready to share with the patient and referrer", "Patient and referrer can read the report"];
  var WITH = ["Reception", "Reception", "Reporting team", "Dr R. Haslam", "Reception", "Dr R. Haslam"];
  $$("[data-tracker]").forEach(function (s) {
    var rows = $$("[data-req]", s).map(function (el) { var x = JSON.parse(el.dataset.req); x.el = el; x.start = { at: x.at, who: x.who, next: x.next, s: $("[data-tk-st]", el).textContent, tone: $("[data-tk-s]", el).className }; return x; });
    var btns = rows.map(function (r) { return r.el; }), cur = 0, move = $("[data-tk-move]", s), pins = s.closest(".hero") ? $$("[data-pin]", s.closest(".hero")) : [];
    function detail() {
      var r = rows[cur], box = $(".tk-d", s);
      $("[data-tk-stage]", s).textContent = "Step " + (r.at + 1) + " of 6: " + STAGE[r.at];
      $("[data-tk-next]", s).textContent = r.next; $("[data-tk-who]", s).textContent = r.who;
      if (move) $("span", move).textContent = MOVE[r.at];
      pins.forEach(function (p, k) { p.textContent = r.pin[k]; flash(p.parentNode); });
      flash(box);
    }
    function draw(r, text, tone) {
      $(".tk-line", r.el).style.setProperty("--p", r.at / 5);
      $$(".tk-line i", r.el).forEach(function (dot, k) { dot.className = k < r.at || r.at === 5 ? "on" : k === r.at ? "now" : ""; });
      $("[data-tk-st]", r.el).textContent = text; $("[data-tk-s]", r.el).className = tone;
    }
    rows.forEach(function (r, i) { on(r.el, "click", function () { press(btns, r.el); cur = i; detail(); track("demo_tracker_select", { stage: STAGE[r.at] }); }); });
    on(move, "click", function () {
      var r = rows[cur];
      if (r.at === 5) { r.at = r.start.at === 5 ? 0 : r.start.at; if (r.start.at === 5) { r.who = WITH[0]; r.next = AFTER[0]; draw(r, r.steps[0], "tk-s info"); } else { r.who = r.start.who; r.next = r.start.next; draw(r, r.start.s, r.start.tone); } }
      else { r.at++; r.who = WITH[r.at]; r.next = AFTER[r.at]; draw(r, r.steps[r.at], "tk-s " + (r.at === 5 ? "ok" : "info")); }
      detail(); track("demo_tracker_move", { stage: STAGE[r.at] });
    });
    if (move) $("span", move).textContent = MOVE[rows[cur].at];
  });

  /* ---------- connected platform diagram ---------- */
  $$("[data-hub]").forEach(function (s) {
    var nodes = $$("[data-node]", s), wires = $$("[data-wire]", s), line = $("[data-hub-line]", s);
    nodes.forEach(function (n, i) {
      on(n, "click", function () { press(nodes, n); wires.forEach(function (w, k) { w.classList.toggle("on", k === i); }); line.textContent = n.dataset.line; flash(line); });
    });
  });

  /* ---------- status trails: one sample, a round of visits ---------- */
  $$("[data-trail]").forEach(function (s) {
    var li = $$("li", s), b = $("[data-trail-next]", s), live = $("[data-trail-live]", s), label = $("span", b), idle = label.textContent;
    var start = li.findIndex(function (l) { return l.className === "now"; }), at = start;
    on(b, "click", function () {
      at = at >= li.length - 1 ? start : at + 1;
      li.forEach(function (l, i) { l.className = i < at ? "done" : i === at ? "now" : ""; });
      label.textContent = at === li.length - 1 ? "Start again" : idle;
      live.textContent = "Step " + (at + 1) + " of " + li.length;
    });
  });

  /* ---------- online booking: some tests need a referral first ---------- */
  $$("[data-booking]").forEach(function (s) {
    var tests = $$("[data-test]", s), times = $$("[data-time]", s), out = $("[data-bk-out]", s), go = $("[data-do]", s), msg = $(".done-msg", s);
    function show() {
      var t = tests.filter(pressed)[0], h = times.filter(pressed)[0], ref = !!t.dataset.ref;
      out.textContent = ref ? t.dataset.test + " needs a referral first. Ask your GP or clinician to send us a request." : t.dataset.test + ", Thursday at " + h.dataset.time + ". Pay online when you confirm.";
      go.disabled = ref; msg.hidden = true;
      times.forEach(function (b) { b.disabled = ref; });
    }
    tests.forEach(function (b) { on(b, "click", function () { press(tests, b); show(); }); });
    times.forEach(function (b) { on(b, "click", function () { press(times, b); show(); }); });
  });

  /* ---------- AI reporting: the same finding lights up on both sides; the clinician signs off ---------- */
  $$("[data-ai]").forEach(function (a) {
    var state = $("[data-ai-state]", a), stamp = $("[data-approved]", a), wait = $("[data-ai-wait]", a), appr = $("[data-approve]", a), reset = $("[data-ai-reset]", a), lines = $$("[data-line]", a);
    lines.forEach(function (p) {
      on(p, "pointerenter", function () { lines.forEach(function (q) { q.classList.toggle("lit", q.dataset.line === p.dataset.line); }); });
      on(p, "pointerleave", function () { lines.forEach(function (q) { q.classList.remove("lit"); }); });
    });
    on(reset, "click", function () { stamp.hidden = true; wait.hidden = false; state.textContent = "Draft, waiting for sign-off"; state.className = "pill pill-warn"; a.classList.add("is-waiting"); appr.focus(); });
    on(appr, "click", function () {
      $("[data-approved-time]", a).textContent = "Today, " + nowTime();
      state.textContent = "Signed off"; state.className = "pill pill-ok"; stamp.hidden = false; wait.hidden = true; a.classList.remove("is-waiting");
      flash(stamp); reset.focus(); track("demo_ai_approved", {});
    });
  });

  /* ---------- pricing quote builder ---------- */
  $$("[data-quote]").forEach(function (q) {
    var out = $("[data-q-summary]", q), link = $("[data-q-link]", q), size = $("[data-q-size]", q), sizeOut = $("[data-q-size-out]", q);
    on(q, "submit", function (e) { e.preventDefault(); }); // builder only, nothing to send
    function upd() {
      var svc = ($('input[name="svc"]:checked', q) || {}).value || "";
      $$("[data-svc-card]", q).forEach(function (c) { c.classList.toggle("on", $("input", c).checked); });
      var n = +size.value, team = n + (n === 1 ? " person" : " people");
      sizeOut.textContent = team;
      var mods = $$('input[name="mod"]:checked', q).map(function (m) { return m.value; });
      out.innerHTML = '<div class="q-line"><span>Set-up</span><b>' + svc + '</b></div><div class="q-line"><span>Team size</span><b>' + team + '</b></div><div class="q-line"><span>Tests and products</span><b>' + (mods.length ? mods.join(", ") : "None yet") + "</b></div>";
      link.href = "/book-a-demo/?intent=quote&package=" + encodeURIComponent(svc + ", " + team + (mods.length ? ", " + mods.join(", ") : ""));
    }
    on(q, "input", upd); on(q, "change", upd); upd();
  });
}

const KEY = "placement-v1", $ = (s) => document.querySelector(s), app = $("#app");
let S = null, audio = null, saveT = 0, tick = 0, saveMsg = "", busy = false;

/* ---------- État : gardé sur l'appareil, puis copié sur le serveur ---------- */
try { S = JSON.parse(localStorage.getItem(KEY)); } catch { /* stockage indisponible */ }
if (S && (!S.id || !S.exam?.modules)) S = null;
const keep = () => { try { S ? localStorage.setItem(KEY, JSON.stringify(S)) : localStorage.removeItem(KEY); } catch { /* idem */ } };

async function post(path, data, opt = {}) {
  const r = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(20000), ...opt });
  const j = await r.json().catch(() => ({ error: "server" }));
  if (!r.ok) throw Object.assign(new Error(j.error), { code: j.error, status: r.status });
  return j;
}
function setSave(t) { saveMsg = t; const e = $(".save"); if (e) e.textContent = t; }
function changed() {
  keep(); setSave("Enregistrement…");
  clearTimeout(saveT); saveT = setTimeout(pushSave, 1500);
}
async function pushSave() {
  if (!S || S.stage === "done" || S.stage === "send") return;
  try {
    const r = await post("/api/save", { id: S.id, answers: S.answers });
    if (r.closed && S) { S.stage = "done"; S.closed = true; keep(); return render(); }
    setSave("Réponses enregistrées");
  } catch { setSave("Hors ligne : réponses gardées sur cet appareil"); clearTimeout(saveT); saveT = setTimeout(pushSave, 15000); }
}
addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && S && (S.stage === "test" || S.stage === "intro"))
    fetch("/api/save", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ id: S.id, answers: S.answers }) }).catch(() => {});
});
addEventListener("online", () => { if (S?.stage === "send") send(); else pushSave(); });

/* ---------- Petits outils ---------- */
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === false || v == null) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "class") e.className = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  e.append(...kids.flat(Infinity).filter((x) => x != null && x !== false));
  return e;
}
const say = (t) => { $("#live").textContent = t; };
const mod = () => S.exam.modules[S.m];
const words = (t) => (String(t || "").match(/[\p{L}\p{N}]+(?:[-'’.][\p{L}\p{N}]+)*/gu) || []).length;
const units = (p) => p.writing ? [p] : p.items;
const answered = (p) => units(p).filter((i) => (S.answers[i.id] || "").trim()).length;
const deadline = () => S.begun + mod().minutes * 60000;

function dialog(title, body, actions) {
  const d = $("#dlg"); if (d.open) d.close();
  d.replaceChildren(h("h2", {}, title), h("p", {}, body), h("div", { class: "row" }, actions.map(([t, fn, sec]) =>
    h("button", { class: "btn" + (sec ? " sec" : ""), type: "button", onclick: () => { d.close(); fn?.(); } }, t))));
  d.showModal();
}

/* ---------- Audio : écoutes comptées, reprise au même endroit après une coupure ---------- */
const track = (id) => (S.tracks[id] ||= { done: 0, pos: 0 });
async function play(t) {
  if (audio) return;
  const st = track(t.id); if (st.done >= t.plays) return;
  const mine = audio = { id: t.id, el: null, state: "load" }; paintPlayers();
  try {
    const r = await fetch(`/audio/${t.id}.mp3`); if (!r.ok) throw 0;
    const url = URL.createObjectURL(await r.blob());
    if (audio !== mine) return URL.revokeObjectURL(url);
    const el = mine.el = new Audio(url); let last = 0;
    el.addEventListener("loadedmetadata", () => { if (st.pos && st.pos < el.duration - 1) el.currentTime = st.pos; });
    el.addEventListener("timeupdate", () => { if (audio !== mine) return; st.pos = el.currentTime; if (Math.abs(st.pos - last) > 2) { last = st.pos; keep(); } paintPlayers(); });
    el.addEventListener("ended", () => { if (audio !== mine) return; st.done++; st.pos = 0; stopAudio(); say("Écoute terminée"); });
    el.addEventListener("pause", () => { if (audio === mine && !el.ended) stopAudio(); });
    await el.play();
    if (audio !== mine) return el.pause();
    mine.state = "play"; paintPlayers();
  } catch { if (audio === mine) { stopAudio(); const e = $(`[data-track="${t.id}"] .st`); if (e) e.textContent = "L'audio n'a pas pu démarrer. Vérifiez la connexion et réessayez : cette écoute n'est pas comptée."; } }
}
function stopAudio() {
  const a = audio; audio = null;
  if (a?.el) { a.el.pause(); URL.revokeObjectURL(a.el.src); }
  if (S) keep(); paintPlayers();
}
function paintPlayers() {
  for (const box of document.querySelectorAll("[data-track]")) {
    const t = box.t, st = track(t.id), on = audio?.id === t.id, left = t.plays - st.done, b = box.querySelector("button");
    b.disabled = !!audio || left < 1;
    b.textContent = on ? (audio.state === "load" ? "Chargement…" : "En cours…") : left < 1 ? "Terminé" : st.pos > 0 ? "Reprendre" : "Écouter";
    box.querySelector(".st").textContent = on ? `Écoute ${st.done + 1} sur ${t.plays}` : left < 1 ? "Vous avez utilisé toutes vos écoutes." : st.pos > 0 ? "Écoute interrompue. Elle reprendra au même endroit." : left === 1 ? "Encore 1 écoute possible" : `${left} écoutes possibles`;
    box.querySelector(".bar i").style.transform = `scaleX(${on && audio.el?.duration ? audio.el.currentTime / audio.el.duration : left < 1 ? 1 : 0})`;
  }
}
const player = (t) => {
  const e = h("div", { class: "player", "data-track": t.id }, h("button", { class: "btn", type: "button", onclick: () => play(t) }), h("b", { lang: "de" }, t.label), h("span", { class: "st" }), h("div", { class: "bar" }, h("i")));
  e.t = t; return e;
};

/* ---------- Écrans ---------- */
function render() {
  clearInterval(tick);
  if (!S) return start();
  if (S.stage === "test" && Date.now() >= deadline()) return nextModule(true);
  ({ intro, test, send: sending, done }[S.stage] || start)();
}
function show(...n) { app.replaceChildren(...n); scrollTo(0, 0); const t = app.querySelector("[tabindex='-1']"); t?.focus({ preventScroll: true }); }

const logo = () => h("img", { class: "logo", src: "/logo.png", width: 458, height: 228, alt: "NextGen Languages" });

function start() {
  const err = h("p", { class: "err", role: "alert" });
  const f = (id, label, extra, note) => h("div", { class: "field" }, h("label", { for: id }, label), h("input", { id, name: id, "aria-describedby": note ? id + "-n" : null, ...extra }), note && h("small", { id: id + "-n" }, note));
  const btn = h("button", { class: "btn" }, "Commencer le test");
  const form = h("form", { novalidate: true, onsubmit: async (e) => {
    e.preventDefault(); if (busy) return;
    const d = Object.fromEntries(new FormData(form)); err.textContent = "";
    const bad = (t, id) => { err.textContent = t; form.elements[id].focus(); };
    if (d.name.trim().length < 2) return bad("Écrivez votre nom et votre prénom.", "name");
    if (!d.code.trim()) return bad("Écrivez le code donné par l'école.", "code");
    busy = btn.disabled = true; btn.textContent = "Un instant…";
    try {
      const r = await post("/api/start", d);
      S = { id: r.id, name: r.name, exam: r.exam, answers: {}, tracks: {}, m: 0, p: 0, stage: "intro" }; keep(); render();
    } catch (x) {
      const m = { code: ["Ce code n'est pas correct. Demandez-le à votre école.", "code"], name: ["Écrivez votre nom et votre prénom.", "name"], email: ["Cette adresse e-mail n'est pas valide.", "email"] }[x.code];
      if (m) bad(...m); else err.textContent = x.code === "too_many" ? "Trop d'essais. Attendez une minute, puis réessayez." : x.code === "not_configured" ? "Le test n'est pas encore ouvert. Contactez votre école." : "Connexion impossible. Vérifiez votre internet et réessayez.";
    } finally { busy = btn.disabled = false; btn.textContent = "Commencer le test"; }
  } },
    h("h2", {}, "Vos informations"),
    f("name", "Prénom et nom", { autocomplete: "name", required: true, maxlength: 100 }),
    f("class", "Classe ou groupe (facultatif)", { maxlength: 60 }),
    f("email", "Votre e-mail (facultatif)", { type: "email", autocomplete: "email", maxlength: 200 }, "Pour que le professeur puisse vous répondre."),
    f("code", "Code du test", { required: true, autocomplete: "off", autocapitalize: "characters", maxlength: 64 }, "Il est donné par votre école."),
    err, btn, h("p", { class: "note", style: null }, h("br"), "À la fin du test, vos réponses sont envoyées à l'école pour la correction. Elles sont supprimées du site après 180 jours."));
  show(h("div", { class: "start" },
    h("aside", {}, h("h1", { tabindex: "-1" }, "Trouvez votre niveau d'", h("mark", {}, "allemand")),
      h("p", {}, "Test de placement de A1 à B2. Prévoyez 1 h 10, un endroit calme et un casque. Les questions deviennent plus difficiles : il est normal de ne pas tout savoir."),
      h("ul", { class: "mods" }, [["Sprache", "Grammaire et vocabulaire", 15], ["Lesen", "Lire", 20], ["Hören", "Écouter", 15], ["Schreiben", "Écrire", 20]].map(([a, b, c]) => h("li", {}, h("span", {}, h("b", { lang: "de" }, a), ` ${b}`), h("span", {}, `${c} min`))))),
    h("main", {}, logo(), form)));
}

function intro() {
  const m = mod(), tips = {
    grammatik: ["24 questions de grammaire et de vocabulaire, de plus en plus difficiles. Choisissez a, b ou c.", "Vous ne savez pas ? Ne devinez pas, laissez la question vide. Votre niveau sera plus juste.", "Vous pouvez changer vos réponses pendant ce module."],
    lesen: ["4 textes et 12 questions, de plus en plus difficiles.", "Vous pouvez passer d'un texte à l'autre et changer vos réponses."],
    hoeren: ["4 textes et 12 questions.", "Vous pouvez écouter chaque texte deux fois, sans pause. Lisez les questions avant d'écouter.", "Mettez votre casque et testez le son maintenant."],
    schreiben: ["2 textes à écrire en allemand : un court et facile, puis un plus long.", "Le deuxième est trop difficile ? Écrivez ce que vous pouvez ou laissez-le vide.", "Des boutons permettent d'écrire ä, ö, ü et ß.", "Un professeur lira vos textes."]
  }[m.id];
  const msg = h("span", { class: "note", role: "status" });
  let snd;
  show(h("main", { class: "panel" }, logo(), h("h1", { tabindex: "-1" }, h("span", { lang: "de" }, m.name), ` : ${m.minutes} minutes`),
    h("ul", {}, tips.map((t) => h("li", {}, t)), h("li", {}, "Le chronomètre démarre quand vous cliquez sur Commencer. Ensuite, vous ne pourrez plus revenir au module précédent.")),
    h("div", { class: "row" },
      m.id === "hoeren" && h("button", { class: "btn sec", type: "button", onclick: () => { snd?.pause(); snd = new Audio("/audio/test.mp3"); msg.textContent = "Vous devez entendre une voix."; snd.play().catch(() => { msg.textContent = "Le son ne démarre pas. Vérifiez votre connexion et votre appareil."; }); } }, "Tester le son"),
      h("button", { class: "btn", type: "button", onclick: () => { snd?.pause(); S.stage = "test"; S.p = 0; S.begun = Date.now(); keep(); render(); } }, "Commencer"), msg)));
}

function test() {
  const m = mod(), time = h("div", { class: "time", role: "timer", "aria-label": "Temps restant" });
  const paint = () => {
    const s = Math.max(0, Math.ceil((deadline() - Date.now()) / 1000));
    time.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    time.classList.toggle("low", s <= 300);
    if (s === 300) say("Il reste 5 minutes");
    if (s <= 0) { clearInterval(tick); nextModule(true); }
  };
  paint(); tick = setInterval(paint, 500);
  show(h("header", { class: "top" }, h("div", { class: "in" }, logo(),
    h("ol", { lang: "de" }, S.exam.modules.map((x, i) => h("li", { "aria-current": i === S.m ? "step" : null }, x.name))),
    h("span", { class: "save", role: "status" }, saveMsg), time)),
    h("nav", { class: "tabs", "aria-label": "Parties" }, h("div")), h("main", { class: "wrap" }));
  part();
}
function tabs() {
  $(".tabs div")?.replaceChildren(...mod().parts.map((p, i) => h("button", { type: "button", "aria-current": i === S.p ? "true" : null, onclick: () => go(i) }, p.title, h("span", {}, p.writing ? `${words(S.answers[p.id])} mots` : `${answered(p)}/${p.items.length}`))));
}
function go(i) { S.p = i; keep(); part(); scrollTo(0, 0); $(".hint h2").focus({ preventScroll: true }); }

function question(p, it) {
  if (p.select) {
    const sel = h("select", { "aria-label": `Situation ${it.n}`, onchange: () => {
      // Chaque annonce ne sert qu'une fois
      if (sel.value && sel.value !== "0") for (const o of p.items) if (o !== it && S.answers[o.id] === sel.value) { delete S.answers[o.id]; const s = $(`#s-${o.id}`); s.value = ""; s.classList.remove("set"); say(`L'annonce ${sel.value} a été retirée de la situation ${o.n}`); }
      if (sel.value) S.answers[it.id] = sel.value; else delete S.answers[it.id];
      sel.classList.toggle("set", !!sel.value); changed(); tabs();
    }, id: `s-${it.id}` }, h("option", { value: "" }, "Choisir"), it.o.map(([v, t]) => h("option", { value: v }, v === "0" ? "0 (aucune)" : t)));
    sel.value = S.answers[it.id] || ""; sel.classList.toggle("set", !!sel.value);
    return h("div", { class: "sit" }, h("div", { lang: "de" }, h("span", { class: "num" }, it.n), it.q), sel);
  }
  return h("fieldset", { class: p.comments ? "com" : null, lang: "de" }, h("legend", {}, h("span", { class: "num" }, it.n), it.q, it.by && h("span", { class: "by" }, it.by)),
    h("div", { class: "opts" + (it.o.length === 2 || it.o[0][1] === "Moderator" ? " pair" : "") }, it.o.map(([v, t]) => {
      const r = h("input", { type: "radio", name: it.id, value: v, onchange: () => { S.answers[it.id] = v; changed(); tabs(); } });
      r.checked = S.answers[it.id] === v;
      return h("label", { class: "opt" }, r, h("span", {}, /^[abc]$/.test(v) && it.o[0][1] !== "Moderator" ? `${v})  ${t}` : t));
    })));
}

function part() {
  const m = mod(), p = m.parts[S.p], last = S.p === m.parts.length - 1, de = { lang: "de" };
  tabs();
  let body;
  const qs = (list) => h("div", {}, list.map((i) => question(p, i)));
  if (p.writing) {
    const count = h("p", { class: "count" }), ta = h("textarea", { lang: "de", spellcheck: "false", autocorrect: "off", autocapitalize: "off", autocomplete: "off", maxlength: 6000, "aria-label": `${p.title}, votre texte`, oninput: () => { S.answers[p.id] = ta.value; upd(); changed(); } });
    const upd = () => { count.textContent = `${words(ta.value)} mots sur environ ${p.words}`; tabs(); };
    ta.value = S.answers[p.id] || ""; 
    const ins = (c) => { ta.focus(); ta.setRangeText(c, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); };
    body = h("div", { class: "two" }, h("div", { class: "doc", ...de }, h("p", {}, p.intro), p.quote && h("div", { class: "quote" }, h("b", {}, p.quote[0]), h("br"), p.quote[1]), p.bullets && h("ul", {}, p.bullets.map((b) => h("li", {}, b)))),
      h("div", {}, h("div", { class: "keys", role: "group", "aria-label": "Lettres allemandes" }, [..."äöüßÄÖÜ"].map((c) => h("button", { type: "button", "aria-label": `Insérer ${c}`, onclick: () => ins(c) }, c))), ta, count));
    upd();
  } else if (p.tracks) {
    let k = 0;
    body = h("div", { class: "one" }, p.tracks.map((t) => h("div", { class: "group" }, player(t), qs(p.items.slice(k, k += t.items)))));
  } else if (p.ads) {
    body = h("div", { class: "two" }, h("div", { class: "ads", ...de }, p.ads.map(([l, t, x]) => h("div", { class: "ad" }, h("b", {}, h("i", {}, l), t), x))), qs(p.items));
  } else if (p.texts) {
    body = h("div", { class: "two" }, h("div", de, p.texts.map((t) => h("article", { class: "doc" }, h("h3", {}, t.title), t.body.map((x) => h("p", {}, x))))), qs(p.items));
  } else body = h("div", { class: "one" }, qs(p.items));
  $(".wrap").replaceChildren(h("div", { class: "hint", ...de }, h("h2", { tabindex: "-1" }, `${m.name}, ${p.title}`), h("p", {}, p.hint), p.intro && !p.writing && h("p", {}, p.intro)), body,
    h("div", { class: "foot" }, S.p > 0 ? h("button", { class: "btn sec", type: "button", onclick: () => go(S.p - 1) }, "Précédent") : h("span"),
      h("button", { class: "btn", type: "button", onclick: () => (last ? finish() : go(S.p + 1)) }, last ? (S.m === S.exam.modules.length - 1 ? "Terminer le test" : `Terminer ${m.name}`) : "Suivant")));
  paintPlayers();
}

function finish() {
  const m = mod(), all = m.parts.flatMap(units), miss = all.filter((i) => !(S.answers[i.id] || "").trim()).length, end = S.m === S.exam.modules.length - 1;
  dialog(end ? "Envoyer votre test ?" : `Terminer ${m.name} ?`,
    (miss ? `Attention : ${miss} ${m.id === "schreiben" ? (miss > 1 ? "textes sont vides" : "texte est vide") : (miss > 1 ? "questions sont sans réponse" : "question est sans réponse")}. ` : "Vous avez répondu à tout. ") + (end ? "Après l'envoi, vous ne pourrez plus rien changer." : "Vous ne pourrez plus revenir à ce module."),
    [[end ? "Envoyer" : "Terminer", () => { if (S.stage === "test" && mod() === m) nextModule(false); }], ["Continuer le test", null, true]]);
}
function nextModule(timeUp) {
  clearInterval(tick); stopAudio(); if ($("#dlg").open) $("#dlg").close();
  const name = mod().name;
  if (S.m === S.exam.modules.length - 1) { S.stage = "send"; clearTimeout(saveT); keep(); render(); return; }
  S.m++; S.p = 0; S.stage = "intro"; keep(); pushSave(); render();
  if (timeUp) dialog("Temps écoulé", `Le module ${name} est terminé. Vos réponses sont enregistrées.`, [["Continuer"]]);
}

function sending() {
  show(h("main", { class: "panel" }, h("h1", { tabindex: "-1" }, "Envoi de votre test…"), h("p", { id: "smsg", role: "status" }, "Ne fermez pas cette page."),
    h("div", { class: "row" }, h("button", { id: "retry", class: "btn", type: "button", hidden: true, onclick: send }, "Réessayer"))));
  send();
}
async function send() {
  if (busy || S?.stage !== "send") return;
  busy = true; const b = $("#retry"); if (b) b.hidden = true;
  try { await post("/api/submit", { id: S.id, answers: S.answers }); S.stage = "done"; keep(); busy = false; render(); }
  catch (e) {
    busy = false; const m = $("#smsg");
    if (e.status === 404) { m.textContent = "Cette session a expiré, car aucune réponse n'a été enregistrée pendant 3 heures. Vous pouvez recommencer."; b.textContent = "Recommencer"; b.hidden = false; b.addEventListener("click", () => { S = null; keep(); render(); }, { once: true }); return; }
    m.textContent = "La connexion ne fonctionne pas. Vos réponses sont gardées sur cet appareil et l'envoi va reprendre tout seul. Ne fermez pas cette page."; b.hidden = false;
    clearTimeout(saveT); saveT = setTimeout(send, 10000);
  }
}
function done() {
  show(h("main", { class: "panel done" }, logo(), h("h1", { tabindex: "-1" }, h("mark", { lang: "de" }, "Geschafft!"), " Votre test est terminé."),
    h("p", {}, S.closed ? "Le temps maximal était dépassé : le test a été fermé et vos réponses enregistrées sont transmises à l'école." : `Merci ${S.name}. Vos réponses sont bien enregistrées et votre rapport est transmis à l'école.`),
    h("p", {}, "L'école lira vos textes, puis vous communiquera votre niveau et le cours conseillé."),
    h("div", { class: "row" }, h("button", { class: "btn sec", type: "button", onclick: () => { S = null; keep(); render(); } }, "Retour à l'accueil"))));
}
render();

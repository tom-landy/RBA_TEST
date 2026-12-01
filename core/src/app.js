/* ===== App shell, routing, components and pages ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = () => $('#view');
const escH = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const AREA = n => AREAS.find(a => a.n === +n);

/* ---------- storage (fails quietly in private windows) ---------- */
const Store = {
  get(k, d) { try { const v = localStorage.getItem('tlvcore.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('tlvcore.' + k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem('tlvcore.' + k); } catch (e) { } },
  clearAll() { try { Object.keys(localStorage).filter(k => k.startsWith('tlvcore.') && k !== 'tlvcore.theme').forEach(k => localStorage.removeItem(k)); } catch (e) { } },
};

/* ---------- routing ---------- */
const ROUTES = { '': pageHome, areas: pageAreas, area: pageArea, exam: pageExam, calc: pageCalc, mixed: pageMixed, esp: pageESP, teacher: pageTeacher, progress: pageProgress, print: pagePrint };
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const r = ROUTES[parts[0]] ? parts[0] : '';
  const navKey = r === 'area' || r === 'print' ? 'areas' : r;
  $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === navKey));
  closeOverlay();
  ROUTES[r](parts.slice(1));
  if (!route.keepScroll) window.scrollTo(0, 0);
  route.keepScroll = false;
}
window.addEventListener('hashchange', route);
function go(h) { if (location.hash === h) route(); else location.hash = h; }

function ask(msg) {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'askbg';
    d.innerHTML = `<div class="askbox" role="dialog" aria-modal="true"><p>${escH(msg)}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-n>Cancel</button><button class="btn" data-y>OK</button></div></div>`;
    document.body.appendChild(d); const done = v => { d.remove(); res(v); };
    d.querySelector('[data-y]').onclick = () => done(true); d.querySelector('[data-n]').onclick = () => done(false);
    d.onclick = e => { if (e.target === d) done(false); }; d.querySelector('[data-y]').focus();
  });
}

function initTheme() {
  const saved = Store.get('theme', null); if (saved) document.documentElement.dataset.theme = saved;
  $('#theme').onclick = () => { const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); const nx = cur === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = nx; Store.set('theme', nx); };
}

/* ---------- overlay (projector / display mode) ---------- */
function openOverlay(html, onOpen) {
  closeOverlay();
  const d = document.createElement('div'); d.className = 'overlay'; d.id = 'overlay';
  d.innerHTML = `<div class="row noprint" style="max-width:1100px;margin:0 auto 14px"><span class="spacer"></span><button class="btn sec sm" data-close>Close ✕</button></div><div class="big">${html}</div>`;
  document.body.appendChild(d); document.body.style.overflow = 'hidden';
  d.querySelector('[data-close]').onclick = closeOverlay;
  if (onOpen) onOpen(d);
}
function closeOverlay() { const d = $('#overlay'); if (d) { if (d._stop) d._stop(); d.remove(); } document.body.style.overflow = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); });

/* ---------- shared helpers ---------- */
const paperChip = a => a.paper === 1 ? '<span class="chip p1">Core Paper 1</span>' : '<span class="chip p2">Core Paper 2</span>';
const SKILL_TABS = [
  ['learn', 'Learn', 'Notes'], ['recall', 'Recall', 'AO1a Knowledge'], ['understand', 'Understand', 'AO1b Understanding'],
  ['apply', 'Apply', 'AO2 Application'], ['evaluate', 'Analyse & evaluate', 'AO3a / AO3b'], ['teach', 'Teach', 'Lesson ideas'],
];
function ragOf(ref) { return Store.get('rag', {})[ref] || ''; }
function ragButtons(ref) {
  const v = ragOf(ref);
  return `<span class="rag" data-ref="${ref}" title="How confident are you? Red, amber or green">${['r', 'a', 'g'].map(c => `<button class="${c}${v === c ? ' on' : ''}" data-c="${c}" aria-label="${{ r: 'Red', a: 'Amber', g: 'Green' }[c]}">${c.toUpperCase()}</button>`).join('')}</span>`;
}
function wireRag(root) {
  $$('.rag', root).forEach(g => g.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; e.preventDefault(); e.stopPropagation();
    const rag = Store.get('rag', {}); const ref = g.dataset.ref; rag[ref] = rag[ref] === b.dataset.c ? '' : b.dataset.c; Store.set('rag', rag);
    $$('button', g).forEach(x => x.classList.toggle('on', x.dataset.c === rag[ref]));
  });
}
function areaStats(a) {
  const rag = Store.get('rag', {}); const refs = a.subs.map(s => s.ref);
  const g = refs.filter(r => rag[r] === 'g').length, am = refs.filter(r => rag[r] === 'a').length, r = refs.filter(x => rag[x] === 'r').length;
  const best = Store.get('quizbest.' + a.n, null);
  return { total: refs.length, g, a: am, r, best };
}
function saveBox(id, rows = 5, ph = 'Write your answer here. It is saved in this browser.') {
  return `<textarea class="ans" rows="${rows}" data-save="${id}" placeholder="${ph}">${escH(Store.get('ans.' + id, ''))}</textarea>`;
}
function wireSave(root) { $$('[data-save]', root).forEach(t => t.oninput = () => Store.set('ans.' + t.dataset.save, t.value)); }
function wireReveal(root) {
  $$('[data-reveal]', root).forEach(b => b.onclick = () => {
    const t = $('#' + b.dataset.reveal); t.classList.toggle('hidden');
    b.textContent = t.classList.contains('hidden') ? b.dataset.show || 'Show model answer' : b.dataset.hide || 'Hide model answer';
  });
}
let uid = 0; const nid = p => (p || 'x') + (++uid);

/* ---------- quiz component ---------- */
function renderQuiz(el, qs, key, opts = {}) {
  let i = 0, score = 0; const order = qs.map(q => { const idx = shuffle(q.o.map((_, k) => k)); return { ...q, o: idx.map(k => q.o[k]), a: idx.indexOf(q.a) }; });
  const draw = () => {
    if (i >= order.length) {
      const pct = Math.round(score / order.length * 100);
      if (key) { const best = Store.get('quizbest.' + key, null); if (best === null || pct > best) Store.set('quizbest.' + key, pct); }
      el.innerHTML = `<h3>Score: ${score} / ${order.length} (${pct}%)</h3><p class="muted">${pct >= 80 ? 'Strong recall. Move on to the Understand and Apply tabs.' : pct >= 50 ? 'Getting there. Re-read the notes for the questions you missed, then try again.' : 'Go back to the Learn tab and the flashcards, then retry.'}</p><button class="btn" data-again>Try again (new order)</button>`;
      el.querySelector('[data-again]').onclick = () => renderQuiz(el, qs, key, opts); return;
    }
    const q = order[i];
    el.innerHTML = `<div class="row small muted"><span>Question ${i + 1} of ${order.length}</span><span class="spacer"></span><span>Score ${score}</span></div>
      ${q.area ? `<span class="chip">Area ${q.area}</span>` : ''}<p style="font-weight:600;font-size:16px">${q.q}</p>
      <div>${q.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}</div><div class="fb"></div>`;
    $$('.opt', el).forEach(b => b.onclick = () => {
      if (el.dataset.lock === '1') return; el.dataset.lock = '1';
      const k = +b.dataset.k; const ok = k === q.a; if (ok) score++;
      $$('.opt', el).forEach(x => { if (+x.dataset.k === q.a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      el.querySelector('.fb').innerHTML = `<div class="callout ${ok ? '' : 'warn'}"><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${q.why || ''}</div><button class="btn" data-next>${i + 1 < order.length ? 'Next question' : 'See score'}</button>`;
      el.querySelector('[data-next]').onclick = () => { i++; el.dataset.lock = '0'; draw(); };
    });
  };
  el.dataset.lock = '0'; draw();
}

/* ---------- flashcards ---------- */
function renderFlash(el, cards, key) {
  let deck = shuffle(cards), i = 0; const known = new Set(Store.get('known.' + key, []));
  const draw = () => {
    const c = deck[i];
    el.innerHTML = `<div class="row small muted" style="max-width:600px;margin:0 auto 8px"><span>Card ${i + 1} of ${deck.length}</span><span class="spacer"></span><span>${known.size} of ${cards.length} marked as known</span></div>
      <div class="flash" tabindex="0" aria-label="Flashcard: click to flip"><div class="inner"><div class="face">${c[0]}</div><div class="face back">${c[1]}</div></div></div>
      <p class="small muted" style="text-align:center">Click the card (or press space) to flip. Say the definition out loud before you flip.</p>
      <div class="row" style="justify-content:center"><button class="btn ghost sm" data-prev>← Prev</button><button class="btn sec sm" data-no>Still learning</button><button class="btn sm" data-yes>I know this ✓</button><button class="btn ghost sm" data-next>Next →</button><button class="btn ghost sm" data-shuf>Shuffle</button><button class="btn ghost sm" data-unk>Only cards I don't know</button></div>`;
    const f = el.querySelector('.flash'); f.onclick = () => f.classList.toggle('flip');
    f.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); f.classList.toggle('flip'); } };
    const nx = () => { i = (i + 1) % deck.length; draw(); };
    el.querySelector('[data-next]').onclick = nx;
    el.querySelector('[data-prev]').onclick = () => { i = (i - 1 + deck.length) % deck.length; draw(); };
    el.querySelector('[data-yes]').onclick = () => { known.add(c[0]); Store.set('known.' + key, [...known]); nx(); };
    el.querySelector('[data-no]').onclick = () => { known.delete(c[0]); Store.set('known.' + key, [...known]); nx(); };
    el.querySelector('[data-shuf]').onclick = () => { deck = shuffle(cards); i = 0; draw(); };
    el.querySelector('[data-unk]').onclick = () => { const left = cards.filter(x => !known.has(x[0])); if (!left.length) { el.querySelector('.small').textContent = 'You have marked every card as known. Shuffle to review them all again.'; return; } deck = shuffle(left); i = 0; draw(); };
  };
  draw();
}

/* ---------- key-term matching ---------- */
function renderMatch(el, terms) {
  const set = pick(terms, Math.min(6, terms.length)); const names = shuffle(set.map(t => t[0]));
  el.innerHTML = `<p class="muted small">Match each definition to the correct key term, then check.</p><div class="matchgrid">${shuffle(set).map(t => `<div class="mrow" data-t="${escH(t[0])}"><select class="sel"><option value="">Choose term…</option>${names.map(n => `<option>${escH(n)}</option>`).join('')}</select><div>${t[1]}</div></div>`).join('')}</div>
    <div class="row" style="margin-top:10px"><button class="btn" data-check>Check</button><button class="btn ghost" data-new>New set</button><span class="res"></span></div>`;
  el.querySelector('[data-check]').onclick = () => {
    let ok = 0; $$('.mrow', el).forEach(r => { const good = r.querySelector('select').value === r.dataset.t; if (good) ok++; r.style.background = good ? 'var(--good-soft)' : 'var(--bad-soft)'; });
    el.querySelector('.res').innerHTML = `<b>${ok} / ${set.length}</b> ${ok === set.length ? '<span class="ok-text">All correct</span>' : '<span class="muted">Red rows are wrong. Try again.</span>'}`;
  };
  el.querySelector('[data-new]').onclick = () => renderMatch(el, terms);
}

/* ---------- extended answer with self-marking ---------- */
function extBlock(x, id, area) {
  const lv = LEVELS[x.m];
  const box = nid('ex');
  return `<div class="q" id="${id}">
    <div class="qhead"><span class="qt">${x.q}</span><span class="marks">(${x.m} marks)</span></div>
    <div class="row">${x.cmd ? `<span class="chip ao">${x.cmd}</span>` : ''}${x.m >= 9 ? '<span class="chip">AO2 + AO3a' + (x.m >= 12 || /evaluate|assess/i.test(x.cmd || '') ? ' + AO3b' : '') + '</span>' : '<span class="chip">AO1b + AO2 + AO3</span>'}<span class="chip">Aim for about ${Math.round(x.m * 1.6)} minutes</span></div>
    ${x.ctx ? `<div class="ctx">${x.ctx}</div>` : ''}
    <details class="noprint"><summary class="small" style="cursor:pointer;color:var(--accent);font-weight:600">Planning frame</summary>${planFrame(x)}</details>
    ${saveBox(id, x.m >= 9 ? 10 : 6)}
    <div class="row noprint" style="margin-top:8px"><button class="btn sec sm" data-reveal="${box}" data-show="Mark my answer" data-hide="Hide mark guidance">Mark my answer</button></div>
    <div id="${box}" class="hidden">
      <div class="model"><b>Indicative content.</b> Tick each point your answer makes <i>and links to the context</i>.
        <div class="checklist" data-count>${x.pts.map(p => `<label><input type="checkbox"> <span>${p}</span></label>`).join('')}</div>
        ${x.judge ? `<p style="margin-top:8px"><b>Example supported judgement:</b> ${x.judge}</p>` : ''}
        <p class="small cnt muted"></p>
      </div>
      ${lv ? `<div class="card" style="margin-top:10px"><b>Levels guidance (${x.m} marks)</b><div class="level" style="margin-top:6px">${lv.map(l => `<b>${l[0]}</b><span>${l[1]}</span>`).join('')}</div><p class="small muted" style="margin-top:8px">Written for this site in the style of Pearson's levels-based marking. It is not an official mark scheme.</p></div>` : ''}
    </div></div>`;
}
function planFrame(x) {
  const c = (x.cmd || '').toLowerCase();
  if (c.startsWith('evaluate')) return `<div class="frame"><div><b>Option 1: for</b>Point → because… → which means for the business…</div><div><b>Option 1: against</b>Point → because… → which means…</div><div><b>Option 2: for</b>Point → because… → which means…</div><div><b>Option 2: against</b>Point → because… → which means…</div><div style="grid-column:1/-1"><b>Conclusion</b>Choose one option. Give the deciding reason using the case facts. Say what it depends on (for example cost, timescale, risk or reputation).</div></div>`;
  if (c.startsWith('assess') || c.startsWith('discuss')) return `<div class="frame"><div><b>Advantage / positive impact</b>Point, then a chain of reasoning (because… therefore…), using the case facts.</div><div><b>Advantage 2</b>Develop it fully and link it to the business.</div><div><b>Disadvantage / negative impact</b>Point and chain, using the case facts.</div><div><b>Disadvantage 2</b>Develop it fully and link it to the business.</div>${c.startsWith('assess') ? '<div style="grid-column:1/-1"><b>Conclusion</b>Weigh up: on balance, which is more significant for this business, and why? What does it depend on?</div>' : ''}</div>`;
  return `<div class="frame"><div><b>Point</b>Make a relevant point.</div><div><b>Explain</b>because… which leads to…</div><div><b>Context</b>Use the business name and the case facts.</div></div>`;
}
function wireExt(root) {
  $$('[data-count]', root).forEach(cl => {
    const upd = () => { const n = $$('input:checked', cl).length; cl.parentElement.querySelector('.cnt').textContent = `You ticked ${n} of ${$$('input', cl).length} points. Breadth is not enough on its own: the top levels need developed chains of reasoning, linked to the context, and a supported judgement.`; };
    cl.onchange = upd; upd();
  });
}

/* ---------- short-answer question with model ---------- */
function qBlock(q, id, extra = '') {
  const box = nid('m');
  return `<div class="q"><div class="qhead"><span class="qt">${q.q}</span>${q.m ? `<span class="marks">(${q.m} mark${q.m > 1 ? 's' : ''})</span>` : ''}</div>${extra}
    ${saveBox(id, q.m >= 4 ? 5 : 3)}
    <div class="row noprint" style="margin-top:8px"><button class="btn sec sm" data-reveal="${box}">Show model answer</button></div>
    <div id="${box}" class="model hidden">${q.ans}</div></div>`;
}

/* ================= PAGES ================= */
function pageHome() {
  const p1 = AREAS.filter(a => a.paper === 1), p2 = AREAS.filter(a => a.paper === 2);
  const rag = Store.get('rag', {}); const allRefs = AREAS.flatMap(a => a.subs.map(s => s.ref)); const g = allRefs.filter(r => rag[r] === 'g').length;
  view().innerHTML = `
  <div class="card">
    <h1>T Level Accounting: Core resource bank</h1>
    <p>Notes, retrieval practice, exam-style questions and Employer Set Project preparation for <b>core content areas 1 to 13</b> of the Pearson T Level Technical Qualification in Accounting. You can use it on your own, and teachers can project or print the activities.</p>
    <div class="grid g3" style="margin-top:10px">
      <div class="callout p1"><b>Core Paper 1: Business Principles in Accounting</b><br><span class="small">Written, 2.5 hours, 90 marks. Areas 1, 2, 6, 8, 9, 10, 11 and 12.</span></div>
      <div class="callout p2"><b>Core Paper 2: Application of Accounting</b><br><span class="small">Written, 2.5 hours, 90 marks. Areas 3, 4, 5, 7 and 13.</span></div>
      <div class="callout esp"><b>Employer Set Project</b><br><span class="small">12 hours 30 minutes over five tasks, 90 marks. Draws on content from across the core and assesses Core Skills CS1 to CS4.</span></div>
    </div>
    <p class="small muted">Each assessment is one third of the core grade. Each exam has Section A (short questions, about 18 marks) and Section B (three scenarios, about 72 marks).</p>
  </div>
  <div class="card">
    <h2>How each topic is organised</h2>
    <p>Every content area works through the same steps, from remembering to judging:</p>
    <div class="grid g3">
      <div><b>1. Learn</b><br><span class="small muted">Revision notes for each spec sub-topic, with a red, amber or green confidence rating.</span></div>
      <div><b>2. Recall</b> <span class="chip ao">AO1a</span><br><span class="small muted">Flashcards, a self-marking quiz and key-term matching.</span></div>
      <div><b>3. Understand</b> <span class="chip ao">AO1b</span><br><span class="small muted">Spot-the-misconception true or false, and "Explain one…" questions with model answers.</span></div>
      <div><b>4. Apply</b> <span class="chip ao">AO2</span><br><span class="small muted">Short scenarios with 2 to 4 mark questions, like Section B part (a) to (c).</span></div>
      <div><b>5. Analyse & evaluate</b> <span class="chip ao">AO3</span><br><span class="small muted">6, 9 and 12 mark Discuss, Assess and Evaluate questions with planning frames and self-marking.</span></div>
      <div><b>6. Teach</b><br><span class="small muted">Starters, discussion prompts, activities, misconceptions and exit tickets. You can project a quick-fire starter or print a worksheet.</span></div>
    </div>
  </div>
  <div class="grid g2">
    <div class="card"><h2>Core Paper 1 areas</h2>${p1.map(areaLink).join('')}</div>
    <div class="card"><h2>Core Paper 2 areas</h2>${p2.map(areaLink).join('')}
      <h3>Also on this site</h3>
      <a class="list-item" href="#exam"><b>Exam skills</b><br><span class="small muted">Command words, mark tariffs, answer structures and levels guidance.</span></a>
      <a class="list-item" href="#calc"><b>Calculations</b><br><span class="small muted">Practice that generates new numbers every time: VAT, Income Tax, Corporation Tax, depreciation, break-even, percentage change and more.</span></a>
      <a class="list-item" href="#esp"><b>Employer Set Project</b><br><span class="small muted">Task-by-task guide, past themes, a practice situational analysis and a statement of financial position error-correction task.</span></a>
    </div>
  </div>
  <div class="card"><b>Your progress:</b> ${g} of ${allRefs.length} sub-topics rated green. <a href="#progress">See the full tracker</a>.</div>
  <p class="foot">Built from the Pearson specification (Version 1, December 2021, first teaching 2022) and modelled on the style of past Core Paper 1, Core Paper 2 and ESP materials. Questions, model answers and levels guidance are written for this site. Some reuse scenario names and question styles from past Pearson papers so students practise in familiar contexts, but none are Pearson's mark schemes. Tax rates and thresholds change: check current figures each year. Progress is saved only in this browser.</p>`;
}
function areaLink(a) {
  const s = areaStats(a);
  return `<a class="list-item areacard" href="#area/${a.n}"><span class="areanum p${a.paper}">${a.n}</span><span style="flex:1"><b>${a.title}</b><br><span class="small muted">${a.summary}</span>
    <span class="bar"><i style="width:${s.total ? Math.round(s.g / s.total * 100) : 0}%"></i></span><span class="small muted">${s.g}/${s.total} green${s.best !== null ? ` · quiz best ${s.best}%` : ''}</span></span></a>`;
}

function pageAreas() {
  view().innerHTML = `<h1>Content areas 1 to 13</h1><p class="muted">Pick an area. The colour shows which exam it is assessed in. All areas can also come up in the Employer Set Project.</p>
  <div class="grid g2">${AREAS.map(areaLink).join('')}</div>`;
}

function pageArea(args) {
  const a = AREA(args[0]); if (!a) return pageAreas();
  const tab = SKILL_TABS.some(t => t[0] === args[1]) ? args[1] : 'learn';
  const idx = AREAS.indexOf(a); const prev = AREAS[idx - 1], next = AREAS[idx + 1];
  view().innerHTML = `
    <div class="row small noprint"><a href="#areas">← All areas</a><span class="spacer"></span>${prev ? `<a href="#area/${prev.n}/${tab}">← Area ${prev.n}</a>` : ''}${next ? `<a href="#area/${next.n}/${tab}">Area ${next.n} →</a>` : ''}</div>
    <div class="row" style="margin:8px 0 4px"><span class="areanum p${a.paper}">${a.n}</span><h1 style="margin:0">${a.title}</h1></div>
    <div class="row" style="margin-bottom:10px">${paperChip(a)}<span class="chip">Spec ${a.subs[0].ref} to ${a.subs[a.subs.length - 1].ref}</span>${a.esp ? '<span class="chip esp">ESP link</span>' : ''}</div>
    <div class="tabs" role="tablist">${SKILL_TABS.map(t => `<a href="#area/${a.n}/${t[0]}" class="${t[0] === tab ? 'on' : ''}">${t[1]}<span class="lvl">${t[2]}</span></a>`).join('')}</div>
    <div id="tabbody"></div>`;
  const body = $('#tabbody');
  ({ learn: tabLearn, recall: tabRecall, understand: tabUnderstand, apply: tabApply, evaluate: tabEvaluate, teach: tabTeach })[tab](a, body);
}

function tabLearn(a, el) {
  el.innerHTML = `<p class="muted">${a.summary} Open each sub-topic, read the notes, then rate your confidence: <b>R</b> means not yet, <b>A</b> means partly and <b>G</b> means you could answer an exam question on it.</p>
  ${a.esp ? `<div class="callout esp small"><b>ESP link:</b> ${a.esp}</div>` : ''}
  <div class="row noprint" style="margin-bottom:8px"><button class="btn ghost sm" data-open>Open all</button><button class="btn ghost sm" data-close>Close all</button><a class="btn ghost sm" href="#print/${a.n}/notes">Printable notes</a></div>
  ${a.subs.map((s, i) => `<details class="sub"${i === 0 ? ' open' : ''}><summary><span class="ref">${s.ref}</span><b>${s.title}</b>${ragButtons(s.ref)}</summary><div class="body notes">${s.html}</div></details>`).join('')}
  <div class="card"><b>Next step:</b> test yourself in <a href="#area/${a.n}/recall">Recall</a>.</div>`;
  wireRag(el);
  el.querySelector('[data-open]').onclick = () => $$('details.sub', el).forEach(d => d.open = true);
  el.querySelector('[data-close]').onclick = () => $$('details.sub', el).forEach(d => d.open = false);
}

function tabRecall(a, el) {
  el.innerHTML = `<div class="tabs" id="rtabs"><button data-t="flash" class="on">Flashcards (${a.terms.length})</button><button data-t="quiz">Quiz (${a.mcq.length})</button><button data-t="match">Key-term match</button></div><div id="rbody" class="card"></div>`;
  const body = $('#rbody', el);
  const show = t => { $$('#rtabs button', el).forEach(b => b.classList.toggle('on', b.dataset.t === t)); if (t === 'flash') renderFlash(body, a.terms, 'a' + a.n); else if (t === 'quiz') renderQuiz(body, a.mcq, a.n); else renderMatch(body, a.terms); };
  $$('#rtabs button', el).forEach(b => b.onclick = () => show(b.dataset.t)); show('flash');
}

function tabUnderstand(a, el) {
  el.innerHTML = `<div class="card"><h2>True or false: spot the misconception</h2><p class="muted small">Decide, then read the explanation. False statements are common exam mistakes.</p>
    ${a.tf.map((t, i) => `<div class="tf" data-a="${t[1] ? 1 : 0}"><span class="st"><b>${i + 1}.</b> ${t[0]}</span><span class="row"><button class="btn ghost sm" data-v="1">True</button><button class="btn ghost sm" data-v="0">False</button></span><span class="why hidden"></span></div>`).join('')}
    <p class="tfscore small muted"></p></div>
    <div class="card"><h2>Explain questions</h2><p class="muted small">"Explain" answers need a point and then development: a reason, consequence or example. For 3 marks, add a further step of development or link to the context.</p>
    ${a.explain.map((q, i) => qBlock(q, `a${a.n}-u${i}`)).join('')}</div>`;
  let right = 0, done = 0;
  $$('.tf', el).forEach((r, i) => $$('button', r).forEach(b => b.onclick = () => {
    if (r.dataset.done) return; r.dataset.done = 1; done++;
    const ok = b.dataset.v === r.dataset.a; if (ok) right++;
    b.className = 'btn sm ' + (ok ? '' : 'sec'); b.style.background = ok ? 'var(--good)' : 'var(--bad)'; b.style.color = '#fff';
    const w = r.querySelector('.why'); w.classList.remove('hidden');
    w.innerHTML = `<span class="${ok ? 'ok-text' : 'bad-text'}"><b>${ok ? 'Correct' : 'Incorrect'}: it is ${a.tf[i][1] ? 'true' : 'false'}.</b></span> ${a.tf[i][2]}`;
    el.querySelector('.tfscore').textContent = `${right} of ${done} correct so far.`;
  }));
  wireSave(el); wireReveal(el);
}

function tabApply(a, el) {
  el.innerHTML = `<p class="muted">Application means using the case facts. Name the business, quote figures and explain the effect on <i>this</i> business. A generic answer usually caps you at about half marks.</p>
  ${a.apply.map((s, i) => `<div class="card"><h2>${s.title}</h2><div class="ctx">${s.ctx}</div>${s.qs.map((q, j) => qBlock(q, `a${a.n}-ap${i}-${j}`)).join('')}</div>`).join('')}`;
  wireSave(el); wireReveal(el);
}

function tabEvaluate(a, el) {
  el.innerHTML = `<p class="muted">These match the longer Section A and B questions. <b>Discuss</b> (6 or 9 marks) looks at both sides. <b>Assess</b> (9) weighs up and ends with a judgement. <b>Evaluate</b> (12) compares two options and makes a supported choice. Plan first, then write, then use <b>Mark my answer</b> to self-assess. More advice is in <a href="#exam">Exam skills</a>.</p>
  ${a.ext.map((x, i) => extBlock(x, `a${a.n}-ev${i}`, a)).join('')}`;
  wireSave(el); wireReveal(el); wireExt(el);
}

function tabTeach(a, el) {
  const t = a.teach;
  el.innerHTML = `<div class="callout esp small">This tab is aimed at teachers, but students can use it for group revision too.</div>
  <div class="grid g2">
    <div class="card"><h2>Starters</h2><ul>${t.starter.map(s => `<li>${s}</li>`).join('')}</ul>
      <div class="row"><button class="btn sm" data-qf>Project quick-fire 5</button><button class="btn sec sm" data-qf10>Quick-fire 10</button><button class="btn ghost sm" data-timer>Timer</button></div>
      <p class="small muted">Quick-fire picks random questions from this area's quiz, flashcards and true or false bank. Answers stay hidden until you reveal them.</p></div>
    <div class="card"><h2>Discussion and questioning</h2><ul>${t.discuss.map(s => `<li>${s}</li>`).join('')}</ul></div>
  </div>
  ${t.activity.map(x => `<div class="card"><h2>Activity: ${x.title}</h2>${x.html}</div>`).join('')}
  <div class="grid g2">
    <div class="card"><h2>Common misconceptions</h2><ul>${t.misc.map(s => `<li>${s}</li>`).join('')}</ul></div>
    <div class="card"><h2>Plenary and exit tickets</h2><ol>${t.exit.map(s => `<li>${s}</li>`).join('')}</ol><button class="btn sm" data-exit>Project exit ticket</button></div>
  </div>
  <div class="card"><h2>Printable worksheets</h2><div class="row"><a class="btn sec sm" href="#print/${a.n}/sheet">Student worksheet</a><a class="btn sec sm" href="#print/${a.n}/answers">Worksheet with answers</a><a class="btn sec sm" href="#print/${a.n}/notes">Revision notes</a></div></div>`;
  el.querySelector('[data-qf]').onclick = () => quickFire([a], 5);
  el.querySelector('[data-qf10]').onclick = () => quickFire([a], 10);
  el.querySelector('[data-timer]').onclick = () => timerOverlay(5);
  el.querySelector('[data-exit]').onclick = () => openOverlay(`<h2>Exit ticket: Area ${a.n} ${a.title}</h2><ol>${t.exit.map(s => `<li>${s}</li>`).join('')}</ol>`);
}

/* ---------- quick-fire starter & timer ---------- */
function quickItems(areas) {
  const items = [];
  areas.forEach(a => {
    a.mcq.forEach(q => items.push({ a: a.n, q: q.q, ans: q.o[q.a] }));
    a.terms.forEach(t => items.push({ a: a.n, q: `What is meant by <b>${t[0]}</b>?`, ans: t[1] }));
    a.tf.forEach(t => items.push({ a: a.n, q: `True or false: ${t[0]}`, ans: `${t[1] ? 'True' : 'False'}. ${t[2]}` }));
  });
  return items;
}
function quickFire(areas, n) {
  const items = pick(quickItems(areas), n);
  openOverlay(`<h2 style="margin-bottom:4px">Quick-fire ${n}</h2><p class="muted" style="font-size:.6em">${areas.length === 1 ? `Area ${areas[0].n}: ${areas[0].title}` : `Areas ${areas.map(a => a.n).join(', ')}`}</p>
    <ol>${items.map(it => `<li>${areas.length > 1 ? `<span class="chip" style="font-size:.45em;vertical-align:middle">Area ${it.a}</span> ` : ''}${it.q}<div class="ansline hidden">${it.ans}</div></li>`).join('')}</ol>
    <div class="row noprint" style="font-size:16px"><button class="btn" data-ans>Reveal answers</button><button class="btn sec" data-one>Reveal next</button><button class="btn ghost" data-re>New set</button></div>`, d => {
    d.querySelector('[data-ans]').onclick = () => $$('.ansline', d).forEach(x => x.classList.remove('hidden'));
    d.querySelector('[data-one]').onclick = () => { const h = $$('.ansline.hidden', d)[0]; if (h) h.classList.remove('hidden'); };
    d.querySelector('[data-re]').onclick = () => quickFire(areas, n);
  });
}
function timerOverlay(min) {
  openOverlay(`<div style="text-align:center"><div class="row" style="justify-content:center;font-size:16px"><label>Minutes <input class="num" type="number" min="0.5" step="0.5" value="${min}" id="tmin" style="width:90px"></label><button class="btn" id="tgo">Start</button><button class="btn sec" id="tpause">Pause</button></div><div class="timer" id="tshow">${String(min).padStart(2, '0')}:00</div><p class="muted" id="tmsg" style="font-size:18px"></p></div>`, d => {
    let left = min * 60, h = null;
    const show = () => { const m = Math.floor(left / 60), s = Math.floor(left % 60); $('#tshow', d).textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; $('#tshow', d).style.color = left <= 30 ? 'var(--bad)' : ''; };
    const stop = () => { clearInterval(h); h = null; }; d._stop = stop;
    $('#tgo', d).onclick = () => { stop(); left = Math.max(1, parseFloat($('#tmin', d).value) || 1) * 60; $('#tmsg', d).textContent = ''; show(); h = setInterval(() => { left--; show(); if (left <= 0) { stop(); $('#tmsg', d).textContent = 'Time is up: pens down.'; } }, 1000); };
    $('#tpause', d).onclick = () => { if (h) stop(); else if (left > 0) h = setInterval(() => { left--; show(); if (left <= 0) { stop(); $('#tmsg', d).textContent = 'Time is up: pens down.'; } }, 1000); };
  });
}

/* ---------- mixed quiz ---------- */
function pageMixed() {
  const sel = Store.get('mixedsel', AREAS.map(a => a.n));
  view().innerHTML = `<h1>Mixed retrieval quiz</h1><p class="muted">Interleaved practice across several areas is one of the most effective ways to revise. Choose the areas, then start.</p>
  <div class="card"><div class="row" style="margin-bottom:8px"><button class="btn ghost sm" data-p="1">Paper 1 areas</button><button class="btn ghost sm" data-p="2">Paper 2 areas</button><button class="btn ghost sm" data-p="all">All</button><button class="btn ghost sm" data-p="none">None</button></div>
  <div class="grid g3">${AREAS.map(a => `<label class="row"><input type="checkbox" value="${a.n}" ${sel.includes(a.n) ? 'checked' : ''}> <span class="chip p${a.paper}">${a.n}</span> ${a.title}</label>`).join('')}</div>
  <div class="row" style="margin-top:12px"><label>Questions <select class="sel" id="mxn"><option>10</option><option selected>15</option><option>20</option><option>30</option></select></label><button class="btn" id="mxgo">Start quiz</button><button class="btn sec" id="mxqf">Project quick-fire 10</button></div></div>
  <div class="card hidden" id="mxbody"></div>`;
  const boxes = $$('input[type=checkbox]', view());
  const chosen = () => boxes.filter(b => b.checked).map(b => +b.value);
  boxes.forEach(b => b.onchange = () => Store.set('mixedsel', chosen()));
  $$('[data-p]', view()).forEach(b => b.onclick = () => { const p = b.dataset.p; boxes.forEach(x => { const a = AREA(x.value); x.checked = p === 'all' ? true : p === 'none' ? false : a.paper === +p; }); Store.set('mixedsel', chosen()); });
  $('#mxgo').onclick = () => {
    const as = chosen().map(AREA); if (!as.length) return;
    const qs = pick(as.flatMap(a => a.mcq.map(q => ({ ...q, area: a.n }))), +$('#mxn').value);
    const b = $('#mxbody'); b.classList.remove('hidden'); renderQuiz(b, qs, 'mixed'); b.scrollIntoView({ behavior: 'smooth' });
  };
  $('#mxqf').onclick = () => { const as = chosen().map(AREA); if (as.length) quickFire(as, 10); };
}

/* ---------- teacher hub ---------- */
function pageTeacher() {
  view().innerHTML = `<h1>Teacher toolkit</h1>
  <p class="muted">Ways to use the bank in lessons. Every content area also has its own <b>Teach</b> tab with starters, discussion prompts, an activity, misconceptions and exit tickets.</p>
  <div class="grid g2">
    <div class="card"><h2>Quick-fire starter generator</h2><p class="small muted">Random retrieval questions from the areas you tick. Use it for spaced recall of earlier topics at the start of any lesson.</p>
      <div class="grid g3" style="gap:4px">${AREAS.map(a => `<label class="small"><input type="checkbox" value="${a.n}"> ${a.n}. ${a.title}</label>`).join('')}</div>
      <div class="row" style="margin-top:10px"><select class="sel" id="qfn"><option>5</option><option selected>8</option><option>10</option><option>15</option></select><button class="btn" id="qfgo">Project starter</button><button class="btn ghost" id="qfrand">3 random areas</button></div></div>
    <div class="card"><h2>Classroom tools</h2>
      <div class="row"><button class="btn sec" data-t="3">3-minute timer</button><button class="btn sec" data-t="10">10-minute timer</button><button class="btn sec" data-t="15">15 minutes (9 marker)</button><button class="btn sec" data-t="20">20 minutes (12 marker)</button></div>
      <h3>Cold-call extended question</h3><p class="small muted">Projects a random 9 or 12 mark question for planning in pairs.</p><button class="btn" id="coldext">Random extended question</button>
      <h3>Command word drill</h3><p class="small muted">Projects a topic with a random command word and mark tariff. Students say what the answer needs.</p><button class="btn" id="cmddrill">Command word drill</button></div>
  </div>
  <div class="card"><h2>Printable worksheets by area</h2><div class="tablewrap"><table class="t"><tr><th>Area</th><th>Student worksheet</th><th>With answers</th><th>Notes</th></tr>${AREAS.map(a => `<tr><td><span class="chip p${a.paper}">${a.n}</span> ${a.title}</td><td><a href="#print/${a.n}/sheet">Worksheet</a></td><td><a href="#print/${a.n}/answers">Answers</a></td><td><a href="#print/${a.n}/notes">Notes</a></td></tr>`).join('')}</table></div></div>
  <div class="card"><h2>A suggested lesson shape for each area</h2>
    <ol><li><b>Retrieval starter (5–8 min):</b> quick-fire from <i>previous</i> areas, so earlier topics keep coming back.</li>
    <li><b>Teach (15–20 min):</b> Learn tab notes on the board, plus the area's discussion prompts.</li>
    <li><b>Check understanding (10 min):</b> true or false misconceptions on mini-whiteboards, then one Explain question.</li>
    <li><b>Apply (15 min):</b> one Apply scenario in pairs. Peer-mark using the model answer and check every point uses the case facts.</li>
    <li><b>Extended writing (20–25 min, every 2–3 lessons):</b> plan a 9 or 12 marker using the frame, write under time, then self-mark with the checklist and levels guidance.</li>
    <li><b>Exit ticket (3 min).</b></li></ol>
    <p class="small muted">Students can then repeat Recall at home over the following weeks: spaced, low-stakes testing.</p></div>
  <div class="card"><h2>Suggested teaching order and assessment mapping</h2><div class="tablewrap"><table class="t"><tr><th>Area</th><th>Exam</th><th>Strong ESP links seen in past series</th></tr>${AREAS.map(a => `<tr><td>${a.n}. ${a.title}</td><td>${paperChip(a)}</td><td class="small">${a.esp || ''}</td></tr>`).join('')}</table></div></div>
  <div class="card"><h2>Notes for staff</h2><ul class="small"><li>Students' answers, ratings and scores are saved only in their own browser. Nothing is sent anywhere, so ask them to screenshot the progress page if you want evidence.</li><li>Levels guidance and model answers were written for this site in the style of Pearson's approach. They are not official mark schemes, so use them alongside Pearson's published mark schemes and examiner reports.</li><li>Tax figures are for practice. Check them against current HMRC rates before teaching, as they change with each Budget.</li></ul></div>`;
  const boxes = $$('input[type=checkbox]', view());
  $('#qfgo').onclick = () => { const as = boxes.filter(b => b.checked).map(b => AREA(b.value)); quickFire(as.length ? as : AREAS, +$('#qfn').value); };
  $('#qfrand').onclick = () => { const as = pick(AREAS, 3); boxes.forEach(b => b.checked = as.some(a => a.n === +b.value)); quickFire(as, +$('#qfn').value); };
  $$('[data-t]', view()).forEach(b => b.onclick = () => timerOverlay(+b.dataset.t));
  $('#coldext').onclick = () => {
    const all = AREAS.flatMap(a => a.ext.filter(x => x.m >= 9).map(x => ({ ...x, a })));
    const x = pick(all, 1)[0];
    openOverlay(`<p class="muted" style="font-size:.6em">Area ${x.a.n}: ${x.a.title} · ${x.m} marks</p>${x.ctx ? `<div class="ctx" style="font-size:.6em">${x.ctx}</div>` : ''}<p><b>${x.q}</b></p><div style="font-size:.55em">${planFrame(x)}</div><div class="row" style="font-size:16px"><button class="btn sec" id="again">Another question</button><button class="btn ghost" id="tm">Start ${Math.round(x.m * 1.6)}-minute timer</button></div>`, d => { $('#again', d).onclick = () => $('#coldext').click(); $('#tm', d).onclick = () => timerOverlay(Math.round(x.m * 1.6)); });
  };
  $('#cmddrill').onclick = () => {
    const a = pick(AREAS, 1)[0], s = pick(a.subs, 1)[0], c = pick(COMMAND_WORDS.filter(c => c.drill), 1)[0];
    openOverlay(`<p class="muted" style="font-size:.6em">Area ${a.n} · ${s.ref}</p><p><b>${c.word}</b> … ${s.title.toLowerCase()} <span class="muted">(${c.marks} marks)</span></p><p class="muted" style="font-size:.6em">What would a full-mark answer need? How many points? How developed? Does it need a judgement?</p><div class="ansline hidden" style="font-size:.6em">${c.need}</div><div class="row" style="font-size:16px"><button class="btn" id="rv">Reveal</button><button class="btn sec" id="nx">Next</button></div>`, d => { $('#rv', d).onclick = () => $('.ansline', d).classList.remove('hidden'); $('#nx', d).onclick = () => $('#cmddrill').click(); });
  };
}

/* ---------- printable worksheets ---------- */
function pagePrint(args) {
  const a = AREA(args[0]); if (!a) return pageAreas(); const mode = args[1] || 'sheet';
  const lines = n => Array.from({ length: n }, () => '<div class="lines"></div>').join('');
  const ans = mode === 'answers';
  let h = `<div class="row noprint" style="margin-bottom:12px"><a href="#area/${a.n}/teach">← Back to area ${a.n}</a><span class="spacer"></span><a class="btn ghost sm" href="#print/${a.n}/notes">Notes</a><a class="btn ghost sm" href="#print/${a.n}/sheet">Worksheet</a><a class="btn ghost sm" href="#print/${a.n}/answers">With answers</a><button class="btn sm" onclick="window.print()">Print</button></div>
    <h1>Area ${a.n}: ${a.title}</h1><p class="muted">${a.paper === 1 ? 'Core Paper 1' : 'Core Paper 2'} · T Level Accounting core · Name: ______________________</p>`;
  if (mode === 'notes') {
    h += a.subs.map(s => `<div class="card notes"><h2>${s.ref} ${s.title}</h2>${s.html}</div>`).join('');
  } else {
    const mcq = a.mcq.slice(0, 8);
    h += `<div class="card"><h2>Section 1: Recall</h2><p class="small">Circle the correct answer.</p><ol>${mcq.map(q => `<li style="margin-bottom:8px">${q.q}<br>${q.o.map((o, k) => `<span style="display:inline-block;margin-right:16px">${'ABCD'[k]}. ${o}${ans && k === q.a ? ' ✓' : ''}</span>`).join('')}</li>`).join('')}</ol>
      <h3>Key terms: define</h3><ol>${a.terms.slice(0, 5).map(t => `<li>${t[0]}${ans ? `<div class="model">${t[1]}</div>` : lines(2)}</li>`).join('')}</ol></div>
      <div class="card"><h2>Section 2: Understand</h2><p class="small">True or false? Correct any false statements.</p><ol>${a.tf.slice(0, 6).map(t => `<li>${t[0]} &nbsp; <b>T / F</b>${ans ? `<div class="model">${t[1] ? 'True' : 'False'}. ${t[2]}</div>` : lines(1)}</li>`).join('')}</ol>
      <ol start="7">${a.explain.slice(0, 3).map(q => `<li>${q.q} <b>(${q.m})</b>${ans ? `<div class="model">${q.ans}</div>` : lines(q.m + 1)}</li>`).join('')}</ol></div>`;
    const s = a.apply[0];
    h += `<div class="card"><h2>Section 3: Apply</h2><div class="ctx">${s.ctx}</div><ol>${s.qs.map(q => `<li>${q.q} <b>(${q.m})</b>${ans ? `<div class="model">${q.ans}</div>` : lines(q.m + 2)}</li>`).join('')}</ol></div>`;
    const x = a.ext.find(e => e.m >= 9) || a.ext[0];
    h += `<div class="card"><h2>Section 4: Analyse and evaluate</h2>${x.ctx ? `<div class="ctx">${x.ctx}</div>` : ''}<p><b>${x.q}</b> (${x.m})</p>${planFrame(x)}${ans ? `<div class="model"><b>Indicative content</b><ul>${x.pts.map(p => `<li>${p}</li>`).join('')}</ul>${x.judge ? `<p><b>Judgement:</b> ${x.judge}</p>` : ''}</div>` : lines(16)}</div>`;
  }
  view().innerHTML = h;
}

/* ---------- progress ---------- */
function pageProgress() {
  const rag = Store.get('rag', {});
  view().innerHTML = `<h1>My progress</h1><p class="muted">Your red, amber and green ratings and best quiz scores, saved in this browser. Revise red topics first, then amber.</p>
  <div class="card"><div class="tablewrap"><table class="t"><tr><th>Area</th><th>Sub-topics</th><th class="n">Green</th><th class="n">Amber</th><th class="n">Red</th><th class="n">Not rated</th><th class="n">Quiz best</th></tr>
  ${AREAS.map(a => { const s = areaStats(a); return `<tr><td><a href="#area/${a.n}">${a.n}. ${a.title}</a></td><td>${a.subs.map(x => `<span class="chip" style="${rag[x.ref] === 'g' ? 'background:var(--good);color:#fff' : rag[x.ref] === 'a' ? 'background:var(--amber);color:#fff' : rag[x.ref] === 'r' ? 'background:var(--bad);color:#fff' : ''}">${x.ref}</span>`).join('')}</td><td class="n">${s.g}</td><td class="n">${s.a}</td><td class="n">${s.r}</td><td class="n">${s.total - s.g - s.a - s.r}</td><td class="n">${s.best === null ? '–' : s.best + '%'}</td></tr>`; }).join('')}
  </table></div><p class="small muted">Mixed quiz best: ${Store.get('quizbest.mixed', null) ?? '–'}${Store.get('quizbest.mixed', null) !== null ? '%' : ''}</p></div>
  <div class="card"><h2>Red topics to revise first</h2>${(() => { const reds = AREAS.flatMap(a => a.subs.filter(s => rag[s.ref] === 'r').map(s => `<li><a href="#area/${a.n}/learn">${s.ref} ${s.title}</a></li>`)); return reds.length ? `<ul>${reds.join('')}</ul>` : '<p class="muted">None rated red.</p>'; })()}</div>
  <div class="card"><button class="btn ghost" id="reset">Reset all my progress and saved answers</button></div>`;
  $('#reset').onclick = async () => { if (await ask('Delete all ratings, scores and saved answers in this browser?')) { Store.clearAll(); route(); } };
}

/* ---------- boot ---------- */
initTheme(); route();

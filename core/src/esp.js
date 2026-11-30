/* ===== Employer Set Project hub ===== */
const ESP_TASKS = [
  ['Pre-release', 'Familiarisation research (about 4 hours over 1–2 days, not supervised)', '0', 'CS1, CS2', 'Independent research on set themes using primary and secondary sources. Notes cannot be taken into the supervised sessions, so research to <i>learn</i> the content.'],
  ['Task 1', 'Calculations and situational analysis from primary sources (2 h 45 min)', '24 (incl. 4 maths)', 'CS1, CS2, CS4', 'Percentage change and percentage-of-total calculations to 2 d.p. with workings; complete a partial SWOT (usually 4 + 4 items); explain impacts of the supervisor\'s weaknesses and opportunities; choose the <b>most significant</b> strength, weakness and opportunity with a justification.'],
  ['Task 2a', 'Team planning (15 min) and individual write-up (15 min)', '3', 'CS2', 'Plan with up to two others who produces slides and speaker notes and who produces a summary for each set of three sources.'],
  ['Task 2b', 'Slides with speaker notes and a summary (2 h)', '18 (12 incl. 3 digital; 6 summary)', 'CS1, CS2, CS4', 'The brief changes: you are told to produce slides for one set of sources and a summary for another. The presentation is at most 10 minutes and <b>every slide references its sources</b>.'],
  ['Task 2c', 'Record the presentation (30 min, separate day)', '3', 'CS4', 'Video recording to a stated audience (technical or non-technical). State your name and provider. Be clear and well structured and use technical language appropriately.'],
  ['Task 3a', 'Report section on four issues (2 h)', '12', 'CS2, CS3, CS4', 'Consider how each of the four issues impacts the organisation, recommend a range of actions, and <b>justify how each recommendation limits the impact</b>.'],
  ['Task 3b', 'Review a statement of financial position (30 min)', '6', 'CS3', 'Correct the errors (wrong headings, wrong totals, misplaced items) and <b>highlight every change</b>.'],
  ['Task 4', 'Report for partners (2 h)', '15 (12 + 3 English)', 'CS2, CS3, CS4', 'Consider four issues, the advantages and disadvantages of a proposal, then recommend and justify how to make it succeed. Use a report structure and write for the stated audience (often non-technical).'],
  ['Task 5', 'Reflective account (1 h)', '9', 'CS2, CS4', 'Use your Project Monitoring Record to review how well you performed in the named core skills for each task, and how well the outcomes met the brief, <b>with evidence</b>.'],
];
const ESP_PAST = [
  ['June 2023', 'JSV Accounting', 'Task 1: % change in utilities and total expenses; total expenses as a % of revenue; strengths and opportunities.', 'Task 2: taxation, the government\'s role in the economy, market failures (areas 1.4, 1.5).', 'Task 3: fraud prevention (5.4.6, 13.8).', 'Task 4: equality, diversity and inclusion and the nine protected characteristics (4.5).'],
  ['Nov 2023', 'PTX Accounting', 'Pre-release: roles of accountants, skills and behaviours, departments (area 2). Task 1: % change in revenue and profit; rent as a % of expenses.', 'Task 2: primary and secondary, quantitative and qualitative research, presenting results (area 11).', 'Task 3: skills shortages (2.4.5).', 'Task 4: offering franchise agreements (1.2.2).'],
  ['Summer 2024', 'JOT Accounting', 'Pre-release: purpose of business, factors of production, private v public sector (1.1.3). Task 1: % change in revenue and expenses; salaries as a % of expenses.', 'Task 2: third-party professionals, PII, SLAs, competence and scepticism (area 6, 4.3).', 'Task 3: barriers to organisational change (12.3.6).', 'Task 4: acting responsibly, CSR (4.4).'],
  ['Nov 2024', 'FIL Accounting', 'Pre-release: aims and objectives by sector, stakeholders, functional areas (1.1.5, 1.1.10, 2.3). Task 1: % change in revenue and utilities.', 'Task 2: storing data, cyber-attacks, internet security, risk and fraud prevention (area 5).', 'Task 3: issues when introducing FinTech (9.1.2, 9.1.3).', 'Task 4: moving to a private limited company (1.2.1, 1.2.6).'],
  ['Nov 2025', 'VKR Accounting', 'Pre-release: role of business in society, contribution of accounting firms, aims by sector (1.1.1, 1.1.2, 1.1.5). Task 1: % change in revenue and total expenses; rent as a % of expenses.', 'Task 2: principles of business, drivers for change, global business environment (1.1.4, 1.1.7, 1.1.8).', 'Task 3: issues in digital transformation (9.1.3).', 'Task 4: primary and secondary research reliability and validity (11.3).'],
];
const ESP_BRIEFS = [
  { t: 'Moving to cloud accounting software', a: '9, 5', issues: ['set-up and subscription costs', 'staff resistance and training needs', 'data security and GDPR when data is held by a third party', 'reliance on internet connectivity'] },
  { t: 'Outsourcing the payroll function', a: '6, 5, 10', issues: ['loss of control over deadlines and accuracy', 'confidentiality of employee data', 'cost compared with an in-house team', 'agreeing a service level agreement'] },
  { t: 'Recruiting T Level and apprenticeship trainees', a: '2, 4', issues: ['supervision time for senior staff', 'cost of training and qualifications', 'retaining trainees once qualified', 'ensuring an inclusive recruitment process'] },
  { t: 'Introducing hybrid and remote working', a: '5, 12, 4', issues: ['cyber security of home networks', 'maintaining team communication and culture', 'monitoring performance and wellbeing', 'cost of equipment'] },
  { t: 'Using AI tools for bookkeeping and client queries', a: '9, 10, 4', issues: ['accuracy and the need for professional scepticism', 'client confidentiality', 'impact on job roles and skills', 'investment and depreciation costs'] },
  { t: 'Strengthening anti-money laundering procedures', a: '3, 7, 13', issues: ['customer due diligence workload', 'staff awareness and training', 'reporting suspicious activity and tipping-off', 'penalties for non-compliance'] },
  { t: 'Opening a second office in a nearby town', a: '1, 12', issues: ['raising finance', 'choosing an organisational structure', 'recruiting qualified staff locally', 'competition from established firms'] },
  { t: 'Reporting on sustainability (ESG) for clients', a: '4, 12, 1', issues: ['lack of staff expertise', 'cost of developing the service', 'risk of greenwashing claims', 'growing client and investor demand'] },
  { t: 'Responding to a data breach', a: '5, 7', issues: ['legal duty to report to the ICO', 'reputational damage', 'cost of investigation and insurance', 'preventing a repeat'] },
  { t: 'Becoming a franchisee of a national accountancy brand', a: '1, 6', issues: ['franchise fees and royalties', 'loss of independence', 'brand reputation', 'support and training received'] },
];

const SFP_SETS = [
  () => { const ppe = R(120, 400) * 1000, inv = R(20, 120) * 1000, rec = R(10, 90) * 1000, cash = R(5, 60) * 1000, sh = R(50, 200) * 1000, loan = R(20, 150) * 1000, pay = R(10, 80) * 1000, tax = R(2, 20) * 1000; const re = ppe + inv + rec + cash - sh - loan - pay - tax; return re > 0 ? { ppe, inv, rec, cash, sh, re, loan, pay, tax } : null; },
];
function sfpModel() {
  let d = null; while (!d) d = SFP_SETS[0]();
  const ca = d.inv + d.rec + d.cash, ta = d.ppe + ca, te = d.sh + d.re, tl = d.loan + d.pay + d.tax;
  const rows = [
    { k: 'h', id: 'hA', label: 'Assets' },
    { k: 'h', id: 'h1', label: 'Non-current assets' },
    { k: 'i', label: 'Property, plant and equipment', v: d.ppe },
    { k: 'h', id: 'h2', label: 'Current assets' },
    { k: 'i', label: 'Inventories', v: d.inv }, { k: 'i', label: 'Trade receivables', v: d.rec }, { k: 'i', label: 'Cash and cash equivalents', v: d.cash },
    { k: 't', id: 'ca', label: 'Total current assets', v: ca },
    { k: 't', id: 'ta', label: 'Total assets', v: ta },
    { k: 'h', id: 'hE', label: 'Equity and liabilities' },
    { k: 'h', id: 'h3', label: 'Equity' },
    { k: 'i', label: 'Share capital', v: d.sh }, { k: 'i', label: 'Retained earnings', v: d.re },
    { k: 't', id: 'te', label: 'Total equity', v: te },
    { k: 'h', id: 'h4', label: 'Non-current liabilities' },
    { k: 'i', label: 'Bank loan (repayable 2031)', v: d.loan },
    { k: 'h', id: 'h5', label: 'Current liabilities' },
    { k: 'i', label: 'Trade payables', v: d.pay }, { k: 'i', label: 'Tax payable', v: d.tax },
    { k: 't', id: 'tl', label: 'Total liabilities', v: tl },
    { k: 't', id: 'tel', label: 'Total equity and liabilities', v: te + tl },
  ];
  const shown = rows.map(r => ({ ...r, show: r.label, showv: r.v }));
  const errs = shuffle(['swapNC', 'ca', 'ta', 'te', 'tl', 'tel', 'swapCurr']).slice(0, 4);
  const by = id => shown.find(r => r.id === id);
  errs.forEach(e => {
    if (e === 'swapNC') { by('h1').show = 'Non-current liabilities'; by('h4').show = 'Non-current assets'; }
    else if (e === 'swapCurr') { by('h2').show = 'Current liabilities'; by('h5').show = 'Current assets'; }
    else { const r = by(e); r.showv = r.v + [-1, 1][R(0, 1)] * R(1, 6) * (e === 'ca' ? 1000 : 5000); }
  });
  return shown;
}
const HEAD_OPTS = ['Assets', 'Non-current assets', 'Current assets', 'Equity and liabilities', 'Equity', 'Non-current liabilities', 'Current liabilities'];
function renderSFP(el) {
  const rows = sfpModel();
  el.innerHTML = `<p class="small muted">A trainee prepared this statement of financial position for a client, Hartley Joinery Ltd, at 31 March 2026. The <b>line items are correct</b>, but some headings and totals are wrong. Correct the headings and the total figures, then check. In the real task you would also highlight every change.</p>
  <div class="tablewrap"><table class="t sfp"><tr><th>Statement of financial position at 31 March 2026</th><th class="n">£</th></tr>
  ${rows.map((r, i) => r.k === 'h' ? `<tr data-i="${i}"><td><select class="sel" style="font-weight:700">${HEAD_OPTS.map(o => `<option${o === r.show ? ' selected' : ''}>${o}</option>`).join('')}</select></td><td></td></tr>`
      : r.k === 'i' ? `<tr><td style="padding-left:26px">${r.label}</td><td class="n">${r.v.toLocaleString('en-GB')}</td></tr>`
        : `<tr data-i="${i}"><td><b>${r.label}</b></td><td class="n"><input value="${r.showv}" inputmode="numeric" style="font-weight:700;max-width:130px"></td></tr>`).join('')}
  </table></div>
  <div class="row" style="margin-top:10px"><button class="btn" data-chk>Check my corrections</button><button class="btn ghost" data-sol>Show corrected statement</button><button class="btn sec" data-new>New statement</button><span class="res"></span></div>`;
  const check = reveal => {
    let ok = 0, n = 0;
    $$('tr[data-i]', el).forEach(tr => {
      const r = rows[+tr.dataset.i]; n++;
      const inp = tr.querySelector('input,select');
      if (reveal) inp.value = r.k === 'h' ? r.label : r.v;
      const val = r.k === 'h' ? inp.value : parseFloat(String(inp.value).replace(/[,£\s]/g, ''));
      const good = r.k === 'h' ? val === r.label : val === r.v; if (good) ok++;
      tr.className = good ? 'okrow' : 'badrow';
    });
    el.querySelector('.res').innerHTML = `<b>${ok} / ${n}</b> headings and totals correct${ok === n ? ' <span class="ok-text">The statement now balances.</span>' : ''}`;
  };
  el.querySelector('[data-chk]').onclick = () => check(false);
  el.querySelector('[data-sol]').onclick = () => check(true);
  el.querySelector('[data-new]').onclick = () => renderSFP(el);
}

function pageESP(args) {
  const tab = ['overview', 'task1', 'task2', 'task3', 'task4', 'task5'].includes(args[0]) ? args[0] : 'overview';
  view().innerHTML = `<h1>Employer Set Project (ESP)</h1>
  <div class="callout esp">The ESP is worth a third of the core grade (90 marks, 12 hours 30 minutes, supervised). You work as an Assistant Accountant in a fictional accountancy practice and complete five tasks for different partners. It assesses Core Skills <b>CS1</b> research and analyse primary and secondary sources, <b>CS2</b> work independently and collaboratively, <b>CS3</b> problem solve, and <b>CS4</b> communicate effectively. ESP AOs: AO1 plan, AO2 apply knowledge, AO3 select techniques and resources, AO4 maths, English and digital, AO5 realise and review the outcome.</div>
  <div class="tabs">${[['overview', 'Overview & past themes'], ['task1', 'Task 1 practice'], ['task2', 'Task 2 presentation'], ['task3', 'Task 3 report & SFP'], ['task4', 'Task 4 report'], ['task5', 'Task 5 reflection']].map(t => `<a href="#esp/${t[0]}" class="${t[0] === tab ? 'on' : ''}">${t[1]}</a>`).join('')}</div><div id="espbody"></div>`;
  const b = $('#espbody');
  if (tab === 'overview') {
    b.innerHTML = `<div class="card"><h2>The five tasks</h2><div class="tablewrap"><table class="t"><tr><th>Task</th><th>What and how long</th><th>Marks</th><th>Core skills</th><th>What you produce</th></tr>${ESP_TASKS.map(t => `<tr><td><b>${t[0]}</b></td><td>${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td><td class="small">${t[4]}</td></tr>`).join('')}</table></div>
      <p class="small muted">Each task ends with 15 minutes to update the Project Monitoring Record. Fill it in properly, because it is your evidence for Task 5.</p></div>
      <div class="card"><h2>Themes in past series</h2><p class="small muted">Taken from the five past series uploaded to this site. Notice that almost every theme comes from Paper 1 content areas (1, 2, 6, 9, 11, 12) or from area 4 and area 5.</p>
      <div class="tablewrap"><table class="t"><tr><th>Series</th><th>Firm</th><th>Pre-release and Task 1</th><th>Task 2 presentation</th><th>Task 3a report</th><th>Task 4 report</th></tr>${ESP_PAST.map(p => `<tr>${p.map((c, i) => `<td class="${i > 1 ? 'small' : ''}">${i === 0 ? `<b>${c}</b>` : c}</td>`).join('')}</tr>`).join('')}</table></div>
      <p class="small">Task 3b has always been correcting errors in a statement of financial position (area 13.4.5). Practise it on the <a href="#esp/task3">Task 3 tab</a>.</p></div>
      <div class="card"><h2>Top tips</h2><ul>
      <li><b>Use the sources.</b> Marks come from selecting relevant information from the sources and using it, not from copying them out.</li>
      <li><b>Show all workings</b> for calculations, round to the places asked for, and label each answer (for example, "Revenue: % change 2021–2024").</li>
      <li><b>Answer every bullet of the brief.</b> If it says "justify how each recommendation…", then every recommendation needs a justification.</li>
      <li><b>Write for the audience:</b> non-technical partners need plain English and short explanations of any jargon. A technical audience expects correct terminology.</li>
      <li><b>Reference sources on every slide</b> in Task 2b (for example "Source G").</li>
      <li><b>Keep the Monitoring Record honest and specific.</b> Note what you did, what went well, what you would change and why.</li></ul></div>`;
  } else if (tab === 'task1') {
    b.innerHTML = `<div class="card"><h2>Practice Task 1: Larkfield & Co Accountants</h2><p class="small muted">An original practice pack in the style of Task 1. Allow about 1 hour 15 minutes.</p>
      <div class="ctx"><p>You are an Assistant Accountant at <b>Larkfield & Co</b>, a medium-sized accountancy practice in a market town. It has four partners and 38 staff.</p>
      <p><b>Source A: Meeting with Priya, Senior Partner.</b> "Our client retention is excellent: 92% of clients renew each year and many have been with us for over 15 years. Our reputation locally is very strong. However, two of our most experienced tax managers retire next year, and we have struggled to recruit qualified replacements. A new online-only accountancy firm has started advertising fixed monthly fees in our area."</p>
      <p><b>Source B: Meeting with Tom, Partner for IT.</b> "We moved all bookkeeping clients to cloud software last year, and processing time per client fell by about a third. Our server room is old and our backup is still done manually each Friday. The government's Making Tax Digital rules for Income Tax are bringing many sole traders and landlords into digital record keeping, and they will need help."</p>
      <p><b>Source C: Meeting with Grace, Partner for Marketing.</b> "Our website has not been updated since 2019 and we have almost no social media presence. The local council has announced grants for start-up businesses, and the new business park is due to open with space for 60 small firms."</p>
      <p><b>Source D: Meeting with Sam, Partner for HR.</b> "Staff surveys show high job satisfaction and we fund every trainee through AAT and ACCA. Salaries have risen faster than fees, because the National Living Wage and competition for staff are pushing up pay. Interest rates on our office mortgage have also increased."</p>
      <p><b>Figure 1: Extract from Larkfield & Co financial information</b></p>
      <table class="t" style="max-width:520px"><tr><th></th><th class="n">2022 £</th><th class="n">2025 £</th></tr><tr><td>Revenue</td><td class="n">2 140 000</td><td class="n">2 486 000</td></tr><tr><td>Salaries</td><td class="n">1 180 000</td><td class="n">1 452 000</td></tr><tr><td>Rent and premises</td><td class="n">164 000</td><td class="n">171 000</td></tr><tr><td>Other expenses</td><td class="n">402 000</td><td class="n">455 000</td></tr><tr><td><b>Total expenses</b></td><td class="n"><b>1 746 000</b></td><td class="n"><b>2 078 000</b></td></tr></table>
      <p><b>Supervisor's partial SWOT.</b> Weaknesses: losing experienced tax managers; outdated website and no social media; manual backups; salaries rising faster than fees. Opportunities: Making Tax Digital for Income Tax; council start-up grants; new business park; cloud software efficiency.</p></div>
      <h3>Tasks</h3><ol><li>Calculate the percentage change between 2022 and 2025 in (a) revenue and (b) total expenses, to two decimal places. <b>(2 maths)</b></li>
      <li>Calculate salaries as a percentage of total expenses in 2022 and 2025, to two decimal places. <b>(2 maths)</b></li>
      <li>Complete the SWOT by identifying four strengths and four threats. <b>(8)</b></li>
      <li>Explain the impact on Larkfield & Co of any three weaknesses and any three opportunities. <b>(6)</b></li>
      <li>Identify the most significant strength, weakness and opportunity, with a justification for each. <b>(6)</b></li></ol>
      ${saveBox('esp-t1', 14)}
      <div class="row" style="margin-top:8px"><button class="btn sec sm" data-reveal="t1m">Show model answer</button></div>
      <div id="t1m" class="model hidden">
      <p><b>1(a) Revenue:</b> (2 486 000 − 2 140 000) ÷ 2 140 000 × 100 = <b>16.17%</b> increase. <b>1(b) Total expenses:</b> (2 078 000 − 1 746 000) ÷ 1 746 000 × 100 = <b>19.01%</b> increase.</p>
      <p><b>2.</b> 2022: 1 180 000 ÷ 1 746 000 × 100 = <b>67.58%</b>. 2025: 1 452 000 ÷ 2 078 000 × 100 = <b>69.87%</b>.</p>
      <p><b>3. Strengths:</b> 92% client retention; strong local reputation; cloud software cut processing time by about a third; high staff satisfaction and funded training. <b>Threats:</b> a new online-only competitor with fixed monthly fees; difficulty recruiting qualified staff (skills shortage); rising National Living Wage and salary competition; higher interest rates on the office mortgage.</p>
      <p><b>4. Impacts (examples):</b> Losing tax managers means the firm may be unable to meet complex tax deadlines, risking penalties for clients and lost fees. Manual weekly backups mean up to a week of client data could be lost in a cyber-attack, which would breach UK GDPR and damage trust. Salaries rising faster than fees squeeze margins: expenses grew by 19.01% against revenue growth of 16.17%. Making Tax Digital creates a new market of sole traders who need digital record keeping and quarterly updates, which could increase recurring revenue. The business park offers 60 potential new clients close to the office, cheaply reached through local marketing.</p>
      <p><b>5. Most significant (example):</b> <i>Strength:</i> 92% retention, because recurring fees give predictable revenue and referrals at low marketing cost. <i>Weakness:</i> salaries rising faster than fees, because salaries are almost 70% of expenses, so this directly erodes profit. <i>Opportunity:</i> Making Tax Digital, because it is driven by legislation, so demand is certain and it fits the firm's cloud expertise.</p>
      <p class="small muted">Any justified choice can score. What matters is that the justification uses the sources and figures.</p></div></div>
      <div class="card"><h2>Extra Task 1 calculation practice</h2><p>Use the <a href="#calc/pchg">percentage change</a> and <a href="#calc/pshare">percentage of total</a> generators for unlimited practice.</p></div>`;
    wireSave(b); wireReveal(b);
  } else if (tab === 'task2') {
    b.innerHTML = `<div class="grid g2"><div class="card"><h2>Task 2a: plan as a team</h2><ul><li>Agree who takes each set of sources for <b>slides and speaker notes</b> and who takes each set for a <b>summary</b>.</li><li>Agree a consistent slide style, an order of topics and a time per person (10 minutes maximum overall).</li><li>Write up the plan individually: who does what, and why, plus timings, structure and how you will reference sources.</li></ul></div>
      <div class="card"><h2>Task 2b: slides and summary</h2><ul><li>Expect the brief to <b>change</b>. Read it carefully, because you may be given different sources from the ones you planned.</li><li>Typical shape: title slide, one slide per key concept (definition, explanation, example or impact), and a conclusion. Use 5–8 slides for 10 minutes.</li><li>Speaker notes should say more than the slide: explanation, examples and links to accounting.</li><li><b>Reference the source on every slide</b> (for example "Source F").</li><li>Digital skills marks: consistent design, readable fonts, appropriate visuals or charts, no walls of text.</li><li>Summary: synthesise the three sources in your own words. Group ideas by theme, not by source, and do not copy them out.</li></ul></div></div>
      <div class="card"><h2>Task 2c: deliver the presentation</h2><p>State your name and provider at the start. Speak to the stated audience: for a <b>technical</b> audience, use correct terminology confidently; for a <b>non-technical</b> one, explain the terms. Use your speaker notes, but do not read them word for word. Record more than once if you have time and submit the best.</p></div>
      <div class="card"><h2>Practise: plan a 10-minute presentation</h2><p class="small muted">Pick a past or likely theme (for example "taxation and the role of government", "third-party professionals" or "cyber security and fraud prevention") and complete this plan.</p>
      ${['Audience and purpose', 'Slide 1 (title and agenda)', 'Slides 2–3', 'Slides 4–5', 'Slides 6–7', 'Conclusion slide', 'How I will reference sources', 'Timing plan'].map((h, i) => `<p style="margin:8px 0 2px"><b>${h}</b></p>${saveBox('esp-t2-' + i, 2, '')}`).join('')}</div>`;
    wireSave(b);
  } else if (tab === 'task3') {
    b.innerHTML = `<div class="card"><h2>Task 3b: correct the statement of financial position</h2><div id="sfp"></div>
      <div class="callout small"><b>Checklist:</b> headings in the right place (non-current assets, current assets, equity, non-current liabilities, current liabilities); each subtotal adds up; total assets = total equity + total liabilities; loans due after more than 12 months are non-current; overdrafts and payables are current. See the <a href="#area/13/learn">area 13 notes</a>.</div></div>
      ${reportFrame('3a')}`;
    renderSFP($('#sfp')); wireSave(b);
  } else if (tab === 'task4') {
    b.innerHTML = reportFrame('4');
    wireSave(b);
  } else {
    b.innerHTML = `<div class="card"><h2>Task 5: reflective account</h2><p>For each task and core skill named in the brief, write a short evaluative paragraph. Use your Project Monitoring Record and your own work as <b>evidence</b>.</p>
      <div class="frame"><div><b>What I did</b>The approach I took and why (planning, sources chosen, time use).</div><div><b>How well it went</b>A judgement against the brief, with specific evidence ("I referenced sources on all 7 slides").</div><div><b>What I would improve</b>A specific weakness and its effect ("I ran out of time on the third recommendation, so it was not justified").</div><div><b>Next time</b>A concrete action ("allocate 25 minutes per issue and plan the justification first").</div></div>
      <div class="callout warn small">Avoid vague statements such as "I communicated well". Say how, and how you know. Cover both strengths and weaknesses.</div>
      ${[['Task 1: situational analysis', 'CS1, CS3, CS4'], ['Task 2: plan, slides, summary and presentation', 'CS1, CS3, CS4'], ['Task 3: report and review of financial documents', 'CS3, CS4'], ['Task 4: report for a partner', 'CS3, CS4']].map((t, i) => `<p style="margin:10px 0 2px"><b>${t[0]}</b> <span class="chip esp">${t[1]}</span></p>${saveBox('esp-t5-' + i, 4, 'What I did… how well it met the brief (evidence)… what I would improve…')}`).join('')}
      <h3>Overall: how well did the outcomes meet the project brief?</h3>${saveBox('esp-t5-all', 4, '')}</div>`;
    wireSave(b);
  }
}
function reportFrame(t) {
  return `<div class="card"><h2>Task ${t}: writing the report</h2>
    <p>Tasks 3a and 4 follow the same pattern: <b>four issues</b> identified by a partner, a short brief with three bullet points, and an audience to write for.</p>
    <div class="frame"><div><b>1. Title and heading block</b>To, From, Date, Subject.</div><div><b>2. Introduction</b>Purpose of the report and what it covers. Keep it to 2–3 sentences.</div><div><b>3. Findings</b>One sub-heading per issue: what it is, and how it would <i>impact</i> the organisation (costs, clients, staff, compliance, reputation).</div><div><b>4. ${t === '4' ? 'Advantages and disadvantages' : 'Recommendations'}</b>${t === '4' ? 'Both sides of the proposal for this firm, developed.' : 'A range of specific actions, at least one per issue.'}</div><div><b>5. ${t === '4' ? 'Recommendations' : 'Justification'}</b>${t === '4' ? 'How the firm can make it succeed, with a <i>justification</i> for each action.' : 'For each recommendation, explain <i>how</i> it limits the impact of the issue.'}</div><div><b>6. Conclusion</b>The most important action and why. No new points.</div></div>
    ${t === '4' ? '<div class="callout warn small">Task 4 includes 3 marks for English: an acceptable report structure, accurate spelling and grammar, and language suited to the audience (often non-technical partners). Define any technical terms.</div>' : ''}
    <h3>Practice briefs (original, on likely themes)</h3><p class="small muted">Choose one. Write the report in 1 hour 30 minutes.</p>
    <div class="tablewrap"><table class="t"><tr><th>Theme</th><th>Content areas</th><th>The four issues</th></tr>${ESP_BRIEFS.map(x => `<tr><td><b>${x.t}</b></td><td>${x.a}</td><td class="small">${x.issues.map((s, i) => `${i + 1}. ${s}`).join('<br>')}</td></tr>`).join('')}</table></div>
    <p class="small">Brief: <i>Produce a report that (1) considers how the four issues would impact the practice, (2) ${t === '4' ? 'considers the advantages and disadvantages of the proposal, and (3) recommends and justifies how the practice can make it a success' : 'makes recommendations on a range of actions to resolve the four issues, and (3) justifies how each recommendation will limit their impact'}.</i></p>
    ${saveBox('esp-rep' + t, 16, 'Draft your report here (saved in this browser).')}</div>`;
}

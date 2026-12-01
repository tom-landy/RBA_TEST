/* ===== Exam skills: command words, levels guidance, answer craft ===== */
const COMMAND_WORDS = [
  { word: 'Name / Give / State', marks: 1, drill: true, ao: 'AO1a', need: 'One correct fact, term or example. No explanation is needed. For "Give two", write two separate points, because only the first answers on each line are usually credited.', ex: 'Name one factor of production. → <i>Entrepreneurship.</i>' },
  { word: 'Label', marks: '1 each', ao: 'AO1a', need: 'Put the correct term on a diagram (for example on a break-even chart) or the correct heading on a financial statement.', ex: 'Label the margin of safety on the break-even chart.' },
  { word: 'Calculate', marks: '1–3', ao: 'AO2', drill: true, need: 'Show the formula and workings, then the answer with units (£, % or units) and the rounding asked for. Workings can earn marks even if the final answer is wrong.', ex: 'Calculate the depreciation charge for years 1 and 2 using 20% reducing balance.' },
  { word: 'Explain one…', marks: 2, ao: 'AO1b / AO2', drill: true, need: '2 marks: one point (1) and one linked development, either a reason or a consequence (1). Use "because…" or "this means…". If there is a scenario, use it.', ex: 'Explain one advantage for a business of using a focus group.' },
  { word: 'Explain one… (3 marks)', marks: 3, ao: 'AO1b / AO2', drill: true, need: '3 marks: a point (1), development (1) and a further development or a link to the context (1). Aim for a chain of three linked steps.', ex: 'Explain one advantage for RC Honey of being VAT registered when making purchases.' },
  { word: 'Explain two…', marks: 4, ao: 'AO1b / AO2', drill: true, need: 'Two separate points, each with one development (2 + 2). Use a new paragraph for each.', ex: 'Explain two methods of secondary research Emma may have used.' },
  { word: 'Discuss', marks: '6 or 9', ao: 'AO2 / AO3a', drill: true, need: 'Explore more than one side or impact, using developed chains of reasoning linked to the case. A conclusion is not always required but often helps at 9 marks. Balance matters.', ex: 'Discuss the advantages and disadvantages for Djimon of using crowdfunding.' },
  { word: 'Assess', marks: 9, ao: 'AO2 / AO3a / AO3b', drill: true, need: 'Weigh up the importance or effect: give both sides with developed chains in context, then a supported judgement ("on balance… because… however it depends on…").', ex: 'Assess the advantages and disadvantages for the partners of converting to a private limited company.' },
  { word: 'Evaluate (which option)', marks: 12, ao: 'AO2 / AO3a / AO3b', drill: true, need: 'Analyse both options (for and against each) in the context, then reach a clear, justified decision about which is more suitable, including what the decision depends on. A one-sided answer cannot reach the top level.', ex: 'Evaluate which of the two options is most suitable for LYS Dentists.' },
];

const LEVELS = {
  6: [
    ['Level 0', '0 marks: no rewardable material.'],
    ['Level 1', '1–2 marks: isolated knowledge with little or no development. Generic, with little use of the context. Only one side considered.'],
    ['Level 2', '3–4 marks: some accurate knowledge and understanding, with some developed chains of reasoning. Some reference to the context. Some attempt to consider more than one side.'],
    ['Level 3', '5–6 marks: accurate, well-developed reasoning that is clearly applied to the context. A balanced discussion of both sides.'],
  ],
  9: [
    ['Level 0', '0 marks: no rewardable material.'],
    ['Level 1', '1–3 marks: isolated or generic points with little development. Little or no use of the context. Assertions instead of analysis, and any judgement is unsupported.'],
    ['Level 2', '4–6 marks: accurate knowledge, partly applied to the context. Chains of reasoning are present but some are incomplete or one-sided. Any judgement is only partly supported.'],
    ['Level 3', '7–9 marks: accurate knowledge applied throughout to the context. Developed, logical chains of reasoning on both sides. A balanced judgement supported by the analysis.'],
  ],
  12: [
    ['Level 0', '0 marks: no rewardable material.'],
    ['Level 1', '1–3 marks: isolated knowledge with little relevance to the context. Simple statements with no real analysis. No real judgement.'],
    ['Level 2', '4–6 marks: some accurate knowledge applied to the context in places. Some chains of reasoning, often focused on one option or one side. A judgement may be attempted but is weakly supported.'],
    ['Level 3', '7–9 marks: accurate knowledge mostly applied to the context. Developed chains of reasoning for both options, though they may be imbalanced. A judgement is made with some support.'],
    ['Level 4', '10–12 marks: accurate knowledge consistently applied to the context. Logical, well-developed chains of reasoning that weigh up both options. A clear, fully justified judgement that says which option and why, and what it depends on.'],
  ],
};

function pageExam() {
  view().innerHTML = `<h1>Exam skills</h1>
  <div class="grid g2">
    <div class="card"><h2>Paper structure (both core papers)</h2>
      <div class="tablewrap"><table class="t"><tr><th>Section</th><th>What it looks like</th><th class="n">Marks</th></tr>
      <tr><td><b>A</b></td><td>About 7 short questions (Name, Give, Explain, short Calculate) and one 6-mark Discuss, sometimes with a short case.</td><td class="n">~18</td></tr>
      <tr><td><b>B</b></td><td>Three scenarios. Each has 2–4 mark Explain or Calculate parts, then a 9-mark Discuss or Assess, and usually a 12-mark Evaluate (choose between two options).</td><td class="n">~72</td></tr>
      <tr class="tot"><td></td><td>2 hours 30 minutes</td><td class="n">90</td></tr></table></div>
      <p class="small muted">That is roughly 1.6 minutes per mark. Spend about 15 minutes on a 9 marker and 20 minutes on a 12 marker, including planning.</p></div>
    <div class="card"><h2>Assessment objectives (exam weightings)</h2>
      <div class="tablewrap"><table class="t"><tr><th>AO</th><th>Skill</th><th class="n">Paper 1</th><th class="n">Paper 2</th></tr>
      <tr><td>AO1a</td><td>Knowledge</td><td class="n">7 (7.8%)</td><td class="n">8 (8.8%)</td></tr>
      <tr><td>AO1b</td><td>Understanding</td><td class="n">14 (15.6%)</td><td class="n">16 (17.8%)</td></tr>
      <tr><td>AO2</td><td>Application</td><td class="n">39 (43.3%)</td><td class="n">36 (40%)</td></tr>
      <tr><td>AO3a</td><td>Analyse</td><td class="n">18 (20%)</td><td class="n">18 (20%)</td></tr>
      <tr><td>AO3b</td><td>Evaluate</td><td class="n">12 (13.3%)</td><td class="n">12 (13.4%)</td></tr></table></div>
      <div class="callout warn small"><b>Key message:</b> about three quarters of the exam marks are for application, analysis and evaluation. Knowing the content is only the start. You must <b>use the case</b> and <b>develop chains of reasoning</b>.</div></div>
  </div>
  <div class="card"><h2>Command words and what they need</h2><div class="tablewrap"><table class="t"><tr><th>Command</th><th class="n">Marks</th><th>What the examiner wants</th><th>Example style</th></tr>
    ${COMMAND_WORDS.map(c => `<tr><td><b>${c.word}</b><br><span class="chip ao">${c.ao}</span></td><td class="n">${c.marks}</td><td>${c.need}</td><td class="small muted">${c.ex}</td></tr>`).join('')}</table></div></div>
  <div class="card"><h2>Building a chain of reasoning</h2>
    <p>A <b>chain</b> links a point to its consequence for the business in several steps. Each "because", "therefore" or "this means" adds a link. Analysis marks come from the links, not from listing more points.</p>
    <div class="grid g2">
      <div class="callout warn"><b>Weak (Level 1)</b><br>Crowdfunding is good because Djimon gets money and he does not have to pay interest.</div>
      <div class="callout"><b>Strong (Level 3)</b><br>Crowdfunding could raise the £10 000 Djimon needs without adding to his existing £5 000 bank loan. <i>This means</i> there are no monthly loan repayments, <i>so</i> his cash flow is protected while the body butter range is launched. <i>In addition</i>, backers become early customers who may promote the products on social media, <i>which</i> tests demand before he commits to large packaging orders.</div>
    </div>
    <h3>Useful connectives</h3>
    <p><span class="chip">because</span><span class="chip">this means that</span><span class="chip">therefore</span><span class="chip">as a result</span><span class="chip">which leads to</span><span class="chip">consequently</span><span class="chip">however</span><span class="chip">on the other hand</span><span class="chip">this depends on</span><span class="chip">on balance</span><span class="chip">the most important factor is… because</span></p></div>
  <div class="card"><h2>Writing a supported judgement (Assess and Evaluate)</h2>
    <ol><li><b>Answer the question directly:</b> "Option 1 is more suitable for LYS Dentists…"</li>
    <li><b>Give the deciding reason using the case:</b> "…because it can be funded from existing cash reserves, so the practice avoids two more years of losing patients to competitors."</li>
    <li><b>Weigh it against the strongest counter-argument:</b> "Although a scaled-back renovation may not include everything planned…"</li>
    <li><b>Say what it depends on:</b> "…this depends on whether the reserves leave enough working capital to cover the partners' drawings and operating costs."</li></ol>
    <p class="small muted">Do not sit on the fence ("both options have advantages and disadvantages"). Do not introduce new arguments in the conclusion.</p></div>
  <div class="card"><h2>Levels guidance</h2><p class="small muted">Written for this site in the style of Pearson's levels-based marking for extended questions. It is not an official mark scheme. The "Mark my answer" buttons on each question use these levels.</p>
    <div class="grid g3">${[6, 9, 12].map(m => `<div><h3>${m}-mark questions</h3><div class="level">${LEVELS[m].map(l => `<b>${l[0]}</b><span class="small">${l[1]}</span>`).join('')}</div></div>`).join('')}</div></div>
  <div class="card"><h2>Common ways marks are lost</h2><ul>
    <li><b>Ignoring the context:</b> writing about "a business" when the question names LYS Dentists or RC Honey.</li>
    <li><b>Listing instead of developing:</b> five undeveloped points score less than two well-developed chains.</li>
    <li><b>One-sided answers</b> to Discuss, Assess or Evaluate questions.</li>
    <li><b>No working in calculations:</b> always show the formula and steps, and give the rounding asked for (for example, two decimal places).</li>
    <li><b>Mixing up terms:</b> liquidity and solvency, profit and cash, revenue and capital expenditure, information and advice.</li>
    <li><b>Running out of time:</b> the last 12 marker is worth as much as six 2-mark questions.</li></ul></div>`;
}

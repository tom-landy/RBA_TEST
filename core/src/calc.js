/* ===== Calculation practice (new numbers every time) ===== */
const R = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const money = (x, dp = 0) => '£' + Number(x).toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
const r2 = x => Math.round(x * 100) / 100;
const TAX = { pa: 12570, basicTop: 50270, basic: 0.2, higher: 0.4, niMain: 0.08, niUpper: 0.02, ctSmall: 0.19, ctMain: 0.25, vat: 0.2 };

const CALCS = [
  { id: 'vatadd', area: 1, ref: '1.4.8', title: 'VAT: add VAT to a net price', gen() {
      const net = R(120, 9600, 10); const vat = r2(net * TAX.vat);
      return { q: `A firm sells consultancy services for ${money(net)} <b>excluding</b> VAT at the standard rate of 20%. Calculate the price <b>including</b> VAT.`, a: r2(net + vat), dp: 2, unit: '£', work: `VAT = ${money(net)} × 20% = ${money(vat, 2)}<br>Gross price = ${money(net)} + ${money(vat, 2)} = <b>${money(net + vat, 2)}</b> (or net × 1.2)` }; } },
  { id: 'vatext', area: 1, ref: '1.4.8', title: 'VAT: extract VAT from a gross price', gen() {
      const net = R(50, 5000, 5); const gross = r2(net * 1.2);
      return { q: `An invoice totals ${money(gross, 2)} <b>including</b> VAT at 20%. Calculate the VAT included in this amount.`, a: r2(gross / 6), dp: 2, unit: '£', work: `VAT fraction at 20% = 20/120 = 1/6<br>VAT = ${money(gross, 2)} ÷ 6 = <b>${money(gross / 6, 2)}</b><br>Net = ${money(gross, 2)} ÷ 1.2 = ${money(net, 2)}` }; } },
  { id: 'vatret', area: 1, ref: '1.4.8', title: 'VAT: amount payable to HMRC', gen() {
      const sales = R(40000, 160000, 500), purch = R(15000, Math.round(sales * 0.8), 500); const out = sales * 0.2, inp = purch * 0.2;
      return { q: `In a VAT quarter a VAT-registered business made sales of ${money(sales)} and purchases of ${money(purch)}, both <b>excluding</b> VAT at 20%. Calculate the VAT payable to HMRC.`, a: r2(out - inp), dp: 2, unit: '£', work: `Output tax (on sales) = ${money(sales)} × 20% = ${money(out)}<br>Input tax (on purchases) = ${money(purch)} × 20% = ${money(inp)}<br>VAT payable = output − input = <b>${money(out - inp)}</b>` }; } },
  { id: 'itax', area: 1, ref: '1.4.9', title: 'Income Tax on a salary', gen() {
      const s = R(16000, 98000, 250); const basicBand = Math.min(s, TAX.basicTop) - TAX.pa; const higherBand = Math.max(0, s - TAX.basicTop);
      const t = basicBand * 0.2 + higherBand * 0.4;
      return { q: `An employee earns a salary of ${money(s)} a year. Using a personal allowance of £12 570, a basic rate of 20% on taxable income up to £50 270 of total income, and a higher rate of 40% above that, calculate the Income Tax payable for the year.`, a: r2(t), dp: 2, unit: '£', work: `Personal allowance: first £12 570 tax-free<br>Basic rate: (${money(Math.min(s, TAX.basicTop))} − £12 570) = ${money(basicBand)} × 20% = ${money(basicBand * 0.2, 2)}${higherBand ? `<br>Higher rate: (${money(s)} − £50 270) = ${money(higherBand)} × 40% = ${money(higherBand * 0.4, 2)}` : ''}<br>Total Income Tax = <b>${money(t, 2)}</b>` }; } },
  { id: 'ni', area: 1, ref: '1.4.5', title: 'Employee National Insurance', gen() {
      const s = R(15000, 80000, 250); const main = (Math.min(s, 50270) - 12570) * 0.08, up = Math.max(0, s - 50270) * 0.02;
      return { q: `An employee earns ${money(s)} a year. Employee Class 1 NI is 8% on earnings between £12 570 and £50 270, and 2% on earnings above £50 270. Calculate the employee's NI for the year.`, a: r2(main + up), dp: 2, unit: '£', work: `8% × (${money(Math.min(s, 50270))} − £12 570) = ${money(main, 2)}${up ? `<br>2% × (${money(s)} − £50 270) = ${money(up, 2)}` : ''}<br>Total = <b>${money(main + up, 2)}</b>` }; } },
  { id: 'ct', area: 1, ref: '1.4.10', title: 'Corporation Tax and retained profit', gen() {
      const small = Math.random() < 0.4; const p = small ? R(20000, 50000, 500) : R(260000, 900000, 1000); const rate = small ? 0.19 : 0.25; const tax = p * rate; const div = R(0, Math.round((p - tax) * 0.6), 1000);
      return { q: `A company has taxable profit of ${money(p)}. Corporation Tax is charged at ${rate * 100}%${small ? ' (small profits rate)' : ' (main rate)'}. The directors propose dividends of ${money(div)}. Calculate the profit retained for the year after tax and dividends.`, a: r2(p - tax - div), dp: 0, unit: '£', work: `Corporation Tax = ${money(p)} × ${rate * 100}% = ${money(tax)}<br>Profit after tax = ${money(p)} − ${money(tax)} = ${money(p - tax)}<br>Retained profit = ${money(p - tax)} − dividends ${money(div)} = <b>${money(p - tax - div)}</b><br><span class="muted">A rise in the rate reduces profit after tax, so less is left to distribute or retain.</span>` }; } },
  { id: 'ctchange', area: 1, ref: '1.4.10', title: 'Impact of a change in Corporation Tax rate', gen() {
      const p = R(300000, 1500000, 5000);
      return { q: `A company's taxable profit is ${money(p)}. Calculate how much more Corporation Tax it pays if the rate rises from 19% to 25%.`, a: r2(p * 0.06), dp: 0, unit: '£', work: `Tax at 19% = ${money(p * 0.19)}; tax at 25% = ${money(p * 0.25)}<br>Increase = ${money(p)} × 6% = <b>${money(p * 0.06)}</b>, which means less profit is available for dividends and reinvestment.` }; } },
  { id: 'sl', area: 8, ref: '8.1.5', title: 'Straight-line depreciation', gen() {
      const c = R(8000, 90000, 500), res = R(0, Math.round(c * 0.2), 500), life = R(3, 10);
      return { q: `Equipment costs ${money(c)}, has an estimated residual value of ${money(res)} and a useful life of ${life} years. Calculate the annual depreciation charge using the straight-line method.`, a: r2((c - res) / life), dp: 2, unit: '£', work: `(Cost − residual value) ÷ useful life<br>= (${money(c)} − ${money(res)}) ÷ ${life} = <b>${money((c - res) / life, 2)}</b> per year` }; } },
  { id: 'rb', area: 8, ref: '8.1.5', title: 'Reducing balance: carrying amount after 2 years', gen() {
      const c = R(10000, 120000, 1000), rate = [10, 15, 20, 25, 30][R(0, 4)]; const y1 = c * rate / 100, y2 = (c - y1) * rate / 100;
      return { q: `A van costs ${money(c)} and is depreciated at ${rate}% per year using the reducing balance method. Calculate its carrying amount (net book value) at the end of year 2.`, a: r2(c - y1 - y2), dp: 2, unit: '£', work: `Year 1: ${money(c)} × ${rate}% = ${money(y1, 2)} → carrying amount ${money(c - y1, 2)}<br>Year 2: ${money(c - y1, 2)} × ${rate}% = ${money(y2, 2)} → carrying amount <b>${money(c - y1 - y2, 2)}</b>` }; } },
  { id: 'depdiff', area: 13, ref: '13.2.3', title: 'Difference between RB and SL charge in year 2', gen() {
      const c = R(20, 200) * 1000, rb = [15, 20, 25, 30][R(0, 3)], sl = [10, 20, 25][R(0, 2)]; const y2rb = (c - c * rb / 100) * rb / 100, y2sl = c * sl / 100;
      return { q: `New equipment costs ${money(c)}. Calculate the difference in the year 2 depreciation charge between reducing balance at ${rb}% and straight line at ${sl}% of cost.`, a: r2(Math.abs(y2rb - y2sl)), dp: 2, unit: '£', work: `RB year 1 = ${money(c * rb / 100)}; RB year 2 = (${money(c)} − ${money(c * rb / 100)}) × ${rb}% = ${money(y2rb, 2)}<br>SL year 2 = ${money(c)} × ${sl}% = ${money(y2sl, 2)}<br>Difference = <b>${money(Math.abs(y2rb - y2sl), 2)}</b> (${y2rb > y2sl ? 'reducing balance higher' : 'straight line higher'})` }; } },
  { id: 'pchg', area: 11, ref: 'ESP Task 1', title: 'Percentage change between two years', gen() {
      const y = R(2019, 2022), a = R(200, 2000) * 1000, b = Math.round(a * (R(60, 160) / 100) / 100) * 100; const p = (b - a) / a * 100;
      return { q: `A practice's revenue was ${money(a)} in ${y} and ${money(b)} in ${y + 3}. Calculate the percentage change between ${y} and ${y + 3}. Give your answer to two decimal places.`, a: r2(p), dp: 2, unit: '%', work: `(New − old) ÷ old × 100<br>= (${money(b)} − ${money(a)}) ÷ ${money(a)} × 100 = <b>${r2(p).toFixed(2)}%</b> ${p < 0 ? '(a decrease)' : '(an increase)'}` }; } },
  { id: 'pshare', area: 11, ref: 'ESP Task 1', title: 'One cost as a percentage of total expenses', gen() {
      const tot = R(150, 900) * 1000, rent = Math.round(tot * R(6, 30) / 100 / 100) * 100; const p = rent / tot * 100;
      return { q: `Total expenses were ${money(tot)}, of which rent was ${money(rent)}. Calculate rent as a percentage of total expenses, to two decimal places.`, a: r2(p), dp: 2, unit: '%', work: `Rent ÷ total expenses × 100 = ${money(rent)} ÷ ${money(tot)} × 100 = <b>${r2(p).toFixed(2)}%</b>` }; } },
  { id: 'be', area: 13, ref: '13.2.3', title: 'Break-even output', gen() {
      const sp = R(8, 60), vc = R(2, sp - 3), cont = sp - vc, be = R(200, 4000, 10), fc = be * cont;
      return { q: `A product sells for ${money(sp)} per unit and has variable costs of ${money(vc)} per unit. Fixed costs are ${money(fc)} per month. Calculate the break-even output in units.`, a: be, dp: 0, unit: 'units', work: `Contribution per unit = ${money(sp)} − ${money(vc)} = ${money(cont)}<br>Break-even = fixed costs ÷ contribution per unit = ${money(fc)} ÷ ${money(cont)} = <b>${be.toLocaleString('en-GB')} units</b>` }; } },
  { id: 'mos', area: 13, ref: '13.2.3', title: 'Margin of safety', gen() {
      const be = R(300, 3000, 10), act = be + R(50, 1500, 10); const pct = (act - be) / act * 100;
      return { q: `Break-even output is ${be.toLocaleString('en-GB')} units and actual sales are ${act.toLocaleString('en-GB')} units. Calculate the margin of safety as a percentage of actual sales, to two decimal places.`, a: r2(pct), dp: 2, unit: '%', work: `Margin of safety = actual − break-even = ${act - be} units<br>As a % = ${act - be} ÷ ${act} × 100 = <b>${r2(pct).toFixed(2)}%</b>` }; } },
  { id: 'aeq', area: 13, ref: '13.4.2', title: 'Accounting equation: find the missing figure', gen() {
      const nca = R(20, 400) * 1000, ca = R(10, 200) * 1000, cl = R(5, 120) * 1000, ncl = R(0, 150) * 1000; const eq = nca + ca - cl - ncl;
      if (eq <= 0) return this.gen();
      return { q: `A business has non-current assets of ${money(nca)}, current assets of ${money(ca)}, current liabilities of ${money(cl)} and non-current liabilities of ${money(ncl)}. Calculate capital (equity).`, a: eq, dp: 0, unit: '£', work: `Assets = liabilities + capital, so capital = assets − liabilities<br>= (${money(nca)} + ${money(ca)}) − (${money(cl)} + ${money(ncl)}) = <b>${money(eq)}</b>` }; } },
  { id: 'nca', area: 8, ref: '8.1.4', title: 'Net current assets and current ratio', gen() {
      const inv = R(5, 80) * 1000, rec = R(5, 90) * 1000, bank = R(1, 40) * 1000, pay = R(10, 100) * 1000, od = R(0, 20) * 1000; const ca = inv + rec + bank, cl = pay + od;
      return { q: `Inventory ${money(inv)}, trade receivables ${money(rec)}, bank ${money(bank)}, trade payables ${money(pay)}, bank overdraft ${money(od)}. Calculate the current ratio to two decimal places.`, a: r2(ca / cl), dp: 2, unit: ': 1', work: `Current assets = ${money(ca)}; current liabilities = ${money(cl)}<br>Net current assets = ${money(ca - cl)}<br>Current ratio = ${money(ca)} ÷ ${money(cl)} = <b>${(ca / cl).toFixed(2)} : 1</b>` }; } },
  { id: 'gpm', area: 8, ref: '8.1.8', title: 'Gross and net profit margin', gen() {
      const rev = R(100, 900) * 1000, cos = Math.round(rev * R(35, 70) / 100 / 100) * 100, exp = Math.round((rev - cos) * R(30, 90) / 100 / 100) * 100; const np = rev - cos - exp;
      return { q: `Revenue ${money(rev)}, cost of sales ${money(cos)}, expenses ${money(exp)}. Calculate the <b>net</b> profit margin (profit for the year ÷ revenue × 100) to two decimal places.`, a: r2(np / rev * 100), dp: 2, unit: '%', work: `Gross profit = ${money(rev)} − ${money(cos)} = ${money(rev - cos)} (gross margin ${(100 * (rev - cos) / rev).toFixed(2)}%)<br>Profit for the year = ${money(rev - cos)} − ${money(exp)} = ${money(np)}<br>Net margin = ${money(np)} ÷ ${money(rev)} × 100 = <b>${(np / rev * 100).toFixed(2)}%</b>` }; } },
  { id: 'var', area: 13, ref: '13.2.3', title: 'Budget variance (favourable or adverse)', gen() {
      const isCost = Math.random() < 0.6, bud = R(10, 200) * 1000, act = bud + R(-30, 30) * 500; if (act === bud) return this.gen();
      const fav = isCost ? act < bud : act > bud;
      return { q: `The budgeted ${isCost ? 'staff cost' : 'sales revenue'} was ${money(bud)}; the actual figure was ${money(act)}. Calculate the variance. Enter a <b>positive</b> number for a favourable variance and a <b>negative</b> number for an adverse variance.`, a: fav ? Math.abs(act - bud) : -Math.abs(act - bud), dp: 0, unit: '£', work: `Difference = ${money(Math.abs(act - bud))}<br>${isCost ? 'Cost' : 'Revenue'} is ${act > bud ? 'higher' : 'lower'} than budget, so the variance is <b>${fav ? 'favourable' : 'adverse'}</b> (${fav ? '+' : '−'}${money(Math.abs(act - bud))}).` }; } },
  { id: 'pens', area: 1, ref: '1.4.3', title: 'Pension lump sum: tax-free element', gen() {
      const pot = R(40, 400) * 1000;
      return { q: `A person has a defined contribution pension pot of ${money(pot)}. They can usually take 25% as a tax-free lump sum. Calculate the amount that would remain to be taxed as income when drawn down.`, a: pot * 0.75, dp: 0, unit: '£', work: `Tax-free lump sum = 25% × ${money(pot)} = ${money(pot * 0.25)}<br>Remaining (taxable at the person's marginal rate when drawn) = <b>${money(pot * 0.75)}</b>` }; } },
  { id: 'trend', area: 10, ref: '10.3.1', title: 'Trend percentages (base year = 100)', gen() {
      const base = R(200, 800) * 1000, later = Math.round(base * R(70, 170) / 100 / 1000) * 1000;
      return { q: `Using 2022 as the base year (= 100), revenue was ${money(base)} in 2022 and ${money(later)} in 2025. Calculate the 2025 trend percentage to two decimal places.`, a: r2(later / base * 100), dp: 2, unit: '', work: `Trend % = current year ÷ base year × 100 = ${money(later)} ÷ ${money(base)} × 100 = <b>${(later / base * 100).toFixed(2)}</b>` }; } },
];

function pageCalc(args) {
  const id = CALCS.some(c => c.id === args[0]) ? args[0] : CALCS[0].id;
  view().innerHTML = `<h1>Calculations</h1><p class="muted">Each type generates new numbers every time. Show your workings on paper, enter your answer, then check it. These cover the numeric content in areas 1, 8, 10, 11 and 13, plus the ESP Task 1 maths marks.</p>
  <div class="callout warn small">Rates used here are 2025/26 UK figures, for practice only (VAT 20%; personal allowance £12 570; basic rate 20% to £50 270; higher rate 40%; employee NI 8% and 2%; Corporation Tax 19% and 25%). Exam papers always give you the rates to use.</div>
  <div class="grid" style="grid-template-columns:minmax(0,280px) minmax(0,1fr)" id="calcgrid">
    <div>${CALCS.map(c => { const s = Store.get('calc.' + c.id, { n: 0, ok: 0 }); return `<a class="list-item${c.id === id ? '" style="border-color:var(--accent)' : ''}" href="#calc/${c.id}"><b class="small">${c.title}</b><br><span class="chip">${c.ref}</span><span class="small muted">${s.n ? `${s.ok}/${s.n} correct` : ''}</span></a>`; }).join('')}</div>
    <div class="card" id="cbody"></div></div>`;
  if (matchMedia('(max-width:760px)').matches) $('#calcgrid').style.gridTemplateColumns = '1fr';
  const c = CALCS.find(x => x.id === id), body = $('#cbody');
  const draw = () => {
    const p = c.gen();
    body.innerHTML = `<h2>${c.title}</h2><span class="chip">Area ${c.area}</span><span class="chip">${c.ref}</span><p style="font-size:16px;margin-top:10px">${p.q}</p>
      <div class="row"><label>Answer ${p.unit === '£' ? '£' : ''} <input class="num" id="cin" inputmode="decimal" autocomplete="off"></label>${p.unit && p.unit !== '£' ? `<span>${p.unit}</span>` : ''}<button class="btn" id="cchk">Check</button><button class="btn ghost" id="cshow">Show working</button><button class="btn sec" id="cnew">New numbers</button></div>
      <div id="cres" style="margin-top:10px"></div><div id="cwork" class="model hidden">${p.work}</div>`;
    const tol = p.dp === 0 ? 0.5 : 0.006;
    $('#cin').onkeydown = e => { if (e.key === 'Enter') $('#cchk').click(); };
    $('#cchk').onclick = () => {
      const v = parseFloat($('#cin').value.replace(/[£,%\s]/g, '')); if (isNaN(v)) return;
      const ok = Math.abs(v - p.a) <= tol; const s = Store.get('calc.' + c.id, { n: 0, ok: 0 }); s.n++; if (ok) s.ok++; Store.set('calc.' + c.id, s);
      $('#cres').innerHTML = ok ? '<div class="callout"><b class="ok-text">Correct.</b> Try another set of numbers.</div>' : `<div class="callout warn"><b class="bad-text">Not quite.</b> Check your method, then use Show working.</div>`;
      if (!ok) $('#cwork').classList.remove('hidden');
    };
    $('#cshow').onclick = () => $('#cwork').classList.toggle('hidden');
    $('#cnew').onclick = draw;
    $('#cin').focus({ preventScroll: true });
  };
  draw();
}

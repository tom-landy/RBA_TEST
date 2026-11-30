# TLV Accounting Lab

Single-page exam practice site for the T Level Technical Qualification in Accounting (Core Paper 2 content areas 3, 4, 5, 7, 13 and the Assistant Accountant occupational specialism PO1 to PO5).

`index.html` is the whole site: no server, build step or internet connection needed. Open it in a browser or host it anywhere static. Progress is saved in the browser's localStorage.

## Sections
- **Data bank**: trial balances, adjustments, ETB, SPL, SFP, appropriation and SoCE for a sole trader, a limited company and a partnership (all generated from the TB so they always agree), two-year company data with ratios, bank rec, SLCA, standard costing and a Sage-style opening TB.
- **Spreadsheets**: built-in spreadsheet (formulas, SUM/IF/ROUND/SUMIF etc., AutoSum, fill down/right, copy/paste with relative refs, $ anchors) with 19 checked tasks plus a free practice sheet.
- **Sage-style**: practice package laid out like Sage 50 (customers, suppliers, nominal, bank, journals, write-offs, transfers; TB, nominal activity, aged debtors/creditors, audit trail, VAT return) with four checked weekly scenarios and a free mode.
- **Ledger skills**: randomised drills (Dr/Cr, classification, accounting equation, T-accounts, error journals, quick calculations).
- **Revision**: notes by spec area, flashcards, quiz, exam-style questions with mark points, formula sheet, RAG checklist.

## Editing
Source is in `src/`. Edit there, then run `python3 build.py` to regenerate `index.html`.

## Deploying on Render
`render.yaml` defines a static site with no build step that publishes the repo root (`index.html`). In Render: New → Blueprint → pick this repo. Or New → Static Site with build command blank (or `echo ok`) and publish directory `.`. After editing `src/`, run `python3 build.py` and commit the new `index.html` before pushing.

## Core resource bank (content areas 1 to 13)
`core/index.html` is a second standalone page: a resource bank for the core component (Core Paper 1 areas 1, 2, 6, 8 to 12; Core Paper 2 areas 3, 4, 5, 7, 13; and the Employer Set Project). It is served at `/core/` on Render with no extra configuration. A tab strip at the top of both pages switches between **1st year** (the core bank) and **2nd year** (this Lab).

- **Content areas**: each area has Learn (notes by spec sub-topic, with red/amber/green ratings), Recall (flashcards, quiz, key-term matching), Understand (true/false misconceptions, Explain questions), Apply (short scenarios), Analyse & evaluate (6, 9 and 12 mark questions with planning frames and self-marking checklists) and Teach (starters, discussion, activities, misconceptions, exit tickets, projected quick-fire, printable worksheets).
- **Exam skills**: paper structure, AO weightings, command words, chains of reasoning, judgements, levels guidance.
- **Calculations**: 20 generators with new numbers each time (VAT, Income Tax, NI, Corporation Tax, depreciation, break-even, margin of safety, % change, ratios, variances).
- **ESP**: task-by-task guide, themes from past series, a practice Task 1 pack, an interactive statement of financial position correction task, report briefs and frames, and Task 5 reflection frames.
- **Teacher toolkit**, **mixed quiz** and **progress tracker** (stored in the browser only).

Edit content in `core/src/` (`areas_*.js` hold the 13 content areas), then run `python3 core/build.py` to regenerate `core/index.html`.

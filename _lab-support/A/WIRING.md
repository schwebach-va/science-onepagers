# WIRING · Card A · Enzyme Bench (Bio Tool #51) and Canvas Original #93

**Updated Sun 12/13, 11:15 am, after Reid's answers to the eight decisions in the report** (all as recommended):
Experiment 3 stays in four small tubes · the strong-base note and DE control well B4 stay, and B4 is optional (it now has an optional column on the half-sheet; the Lab 6 document should carry an optional B4 column in Table 4) · swatches get recalibrated when Reid sends a trial photo · model rows are **one row per table**, and the four-row button is gone · half-sheet order 3, 2, 4, 1 stays · the iPad paste check goes to the lab assistants · **the freezer finding now runs at SOL Bio too** · the Water Patch change is approved for merge.
`main` moved to `2387488` (Leaf Bench, Bio Tool #52) after this branch was cut; rebase before merging. No file here overlaps that commit except the hub pages, search index and sitemap, which this branch does not touch.

Branch `lab-support/A-enzyme-bench`. For the control chat to apply in one commit, in tool-number order. No hot file was edited on the branch.

## Files on the branch

| Path | What |
|---|---|
| `biology/tools/enzyme-bench.html` | new · Bio Tool #51 |
| `biology/tools/water-patch.html` | 2 lines added · honours `?module=1|2` and `?level=bio|chem|de` (see note 7) |
| `teaching/canvas-originals/co-93-lab-6-browning-scale-half-sheet.pdf` | new · print-ready half-sheet, two to a Letter page |
| `teaching/canvas-originals/co-93-lab-6-browning-scale-half-sheet.docx` | new · Word copy of the same sheet |
| `_lab-support/A/WIRING.md`, `_lab-support/A/co-93-half-sheet-build.js` | these notes and the half-sheet generator; drop both at merge if `main` should not carry them |

## 1 · `biology/de-biology-101-resources.html`, Unit 6 list (`#unit-6`)

After the Bio Tool #43 `<li>`, before Biology #19:

```html
<li><span class="idnum">Bio Tool #51</span>
<a href="tools/enzyme-bench.html?level=de">Enzyme Bench &mdash; catalase foam in five tubes, then potato catechol oxidase against a look-alike substrate, four temperatures and three pH levels, each result read as a 0 to 4 score</a>
<span class="tag">Interactive &middot; works on iPads &middot; nothing submitted &middot; four stations, about 35 minutes &middot; predict before every run &middot; the Lab 6 pre-lab: each station ends with a Bench model row for the report table &middot; opens at the DE Biology level &middot; maps to Checkpoint Chapter 6 items 11, 14, 15, 28, 29 and 33 &middot; AP Bio ENE-1.D&ndash;G</span>
</li>
```

## 2 · `biology/de-biology-101-resources.html`, Unit 9 (`#unit-9`), where the Lab 6 window sits

The Lab 6 line inside `<details class="sols">`. Replace

```html
<li><b>Lab 6</b> Enzymes &middot; Jan 4&ndash;Jan 27</li>
```

with

```html
<li><b>Lab 6</b> Enzymes &middot; Jan 4&ndash;Jan 27 &middot; pre-lab for Lab 6, open this one first: <a href="tools/enzyme-bench.html?level=de">Enzyme Bench</a></li>
```

And a cross-listed row in the Unit 9 `ul.topic-list`, placed by number (the same pattern as Bag Bench in Unit 8):

```html
<li><span class="idnum">Bio Tool #51</span>
<a href="tools/enzyme-bench.html?level=de">Enzyme Bench, the Lab 6 pre-lab &mdash; back to Chapter 6 before Lab 6, Enzymes: which tube is the control, why the enzyme waits at its temperature before the catechol goes in, and how a color becomes a number</a>
<span class="tag">Interactive &middot; works on iPads &middot; nothing submitted &middot; about 35 minutes &middot; homework before Lab 6, open this one first &middot; copy each Bench model row into the Lab 6 report</span>
</li>
```

## 3 · `biology/classroom-tools.html`

**SOL Biology, Unit 1 Biochemistry (`#unit-1`)**, after the Bio Tool #43 row. Reid approved the SOL Bio level on 12/13.

```html
<li><span class="idnum">Bio Tool #51</span>
<a href="tools/enzyme-bench.html?level=sol">Enzyme Bench &mdash; which foods foam in hydrogen peroxide and why sand does not, then a potato enzyme slowed on ice, destroyed at 80 &deg;C and stopped by acid</a>
<span class="tag">Interactive &middot; works on iPads &middot; nothing submitted &middot; three stations, about 25 minutes &middot; predict before every run &middot; set the toggle to SOL Bio &middot; goes with the catalase lab, freezer finding included &middot; SOL BIO.2c</span>
</li>
```

**DE Biology 101, Unit 6 (`#de-unit-6`)**, after the Bio Tool #43 row: the same `<li>` as section 1.

## 4 · `search-index.js`

One object, in path order (after `biology/tools/energy-check-diagnostic.html`, before `biology/tools/enzyme-regulation.html`). Insert it by hand, as Card B did: the Mac's `build-search-index.py` is older than the live index, so a full rebuild would change other entries. Bump the index version in `search.html` (it is `20261213a` after Leaf Bench) so browsers fetch the new index, and add a `KEYWORDS` entry for this page to the current script so the next rebuild keeps the keyword tail of `b`.

```json
{"u":"biology/tools/enzyme-bench.html","t":"Enzyme Bench — catalase foam in five tubes, then potato catechol oxidase against a look-alike substrate, four temperatures and three pH levels, each result read as a 0 to 4 score","n":"Bio Tool #51","s":"Biology","e":"Bio Tool #51 · Enzymes · Interactive · nothing submitted Enzyme Bench","d":"Enzyme Bench: catalase foam in five tubes, then potato catechol oxidase tested against a look-alike substrate, four temperatures and three pH levels. Predict first, read each result as a 0 to 4 score, and leave with a model row for the report. Pre-lab for DE Biology Lab 6, Investigating Enzyme Activity.","b":"← DE Biology 101 Resources Bio Tool #51 · Enzymes · Interactive · nothing submitted Enzyme Bench SOL Bio DE Biology catalase catechol oxidase hydroquinone benzoquinone potato extract hydrogen peroxide foam browning scale control active site specific denature optimum pH temperature lemon juice ascorbic acid Lab 6"}
```

## 5 · `sitemap.xml`

```xml
  <url>
    <loc>https://scienceonepagers.org/biology/tools/enzyme-bench.html</loc>
    <lastmod>2026-12-13</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
```

Set `lastmod` to the merge date. The Canvas Originals register and its files stay out of the sitemap, as now.

## 6 · `teaching/canvas-originals.html`, register entry for #93

Above the closing comment. Then change the comment's "Next free number" to the next number the board has not reserved (the board holds #94 to #98). Fill in the publish date at merge.

```html
  <section id="co-93">
    <h2>Canvas Original #93 &middot; Lab 6 Color and Foam Scale (half-sheet)</h2>
    <p class="tag-inline">Published DD Month 2026 &middot; DE Biology 101, Laboratory 6, Investigating Enzyme Activity (window Jan 4&ndash;Jan 27, 2027); also fits the Biology catalase lab &middot; a printed half-sheet, two to a Letter page: a five-swatch browning strip numbered 0 to 4, the foam rule, and reading grids for the four experiments in the order the clock starts them &middot; pairs with <a href="../biology/tools/enzyme-bench.html">Enzyme Bench (Bio Tool #51)</a>, which uses the same five colors. Built around NVCC BIO 101 Laboratory 6; the NVCC procedure is not reproduced here.</p>
    <p><em>A color becomes a number a group can graph: hold the well beside the strip, pick the nearest swatch, write 0 to 4.</em></p>
    <p><a href="canvas-originals/co-93-lab-6-browning-scale-half-sheet.pdf">The half-sheet, print-ready (PDF)</a> &middot; <a href="canvas-originals/co-93-lab-6-browning-scale-half-sheet.docx">Word copy</a></p>
    <p class="tag-inline">&copy; J. R. Schwebach, CC BY-NC 4.0</p>
  </section>
```

Canvas line for the copy, after Reid approves (board §3.5): `Canvas Original #93 · © J. R. Schwebach, CC BY-NC 4.0 · original at scienceonepagers.org`, linked to `canvas-originals.html#co-93`.

## 7 · Notes for the merge

- **Water Patch deep link.** Enzyme Bench links to `water-patch.html?module=2` (and `&level=de` at DE). Water Patch had no way to open on Module 2, so two lines were added after its saved-state restore. With no parameter it behaves exactly as before. It is its own small change inside the one commit; if the control chat would rather not touch Water Patch, drop that file from the merge and the link still opens Water Patch, on whichever module the student last used.
- **Enzyme Bench reads the half-sheet at** `../../teaching/canvas-originals/co-93-lab-6-browning-scale-half-sheet.pdf`. If #93 is renumbered at merge, change that one href (search for `co-93` in `enzyme-bench.html`) and the "Canvas Original #93" comment near the top of its script, and rebuild the sheet with `node co-93-half-sheet-build.js 670` after editing the number in the footer line.
- **Swatch colours live in one place in each file:** `SCALE` in `enzyme-bench.html` and `SCALE` in the half-sheet generator. Change both together.
- **Hub wording for the two existing Unit 6 rows** can now point forward: the Enzyme Regulation and Water Patch rows need no change.
- **Canvas and NOVA:** nothing was written to either. BFHS 425646 placement waits on Reid's approval.

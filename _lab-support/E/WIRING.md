# WIRING · Card E · Salamander Hollow (Core)

Branch `lab-support/E-hollow`. One new file: `biology/tools/blue-ridge-salamander-hollow.html`. No hot file and no live salamander page is touched on this branch. Apply these only after Reid approves the page. The control chat re-checks numbers at merge time.

Number: the page is in the Blue Ridge Salamander family, **Bio Tool #36** (confirm). The lab document is **Canvas Original #96** and is not built yet, so `teaching/canvas-originals.html` gets no row from this branch.

## 1. `biology/de-biology-101-resources.html` (hub row)

```html
<a href="tools/blue-ridge-salamander-hollow.html">Salamander Hollow &mdash; Labs 10 and 11: forty model salamanders share one gene pool. A table hunts them on a background or keeps twenty; after every generation the hollow lines up, and the table counts it, works out p and q, and draws the Hardy-Weinberg square from its own numbers</a>
```

## 2. `biology/classroom-tools.html`

No new row. The page hangs from the Blue Ridge Salamander Project row (Bio Tool #36), as the other family pages do.

## 3. `biology/tools/blue-ridge-salamander.html` (the family's start page, a live page: Reid's go first)

A new list after Quarter 3, "Quarter 4 · DE Biology Labs 10 and 11 (the hollow)", with one row:

```html
<a href="blue-ridge-salamander-hollow.html">Salamander Hollow</a> &middot; one iPad for a lab table: hunt, keep 20, or hands off; count the line-up, work out p and q, draw the square
```

## 4. `search-index.js` (one entry, beside the other salamander entries)

```json
{"u":"biology/tools/blue-ridge-salamander-hollow.html","t":"Salamander Hollow: Blue Ridge Salamander Project","n":"","s":"Biology","e":"Blue Ridge Salamander Project · DE Biology Labs 10 and 11","d":"Bio Tool #36, DE Biology Labs 10 and 11. Forty model salamanders share one gene pool. A lab table hunts them on a background, or keeps twenty, or leaves them alone; students line the hollow up, count it, work out p and q, and draw the Hardy-Weinberg square from their own numbers. Natural selection, genetic drift, allele frequency.","b":"Salamander Hollow"}
```

## 5. `sitemap.xml` (after the Punnett Lab's block; the poster's block follows if it is live by then)

```xml
  <url>
    <loc>https://scienceonepagers.org/biology/tools/blue-ridge-salamander-hollow.html</loc>
    <lastmod>2026-12-13</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
```

## 6. Not for the public pages

- The teacher view is the same page with `?teacher=1` (habitat codes, the key, start site, round length). It is linked from teacher notes only.
- `?level=sol` opens the SOL Bio level.
- Source, tests and BUILD-NOTES: `~/Downloads/Blue Ridge Salamander build 2026-11-12/` (`src/hollow-*.js`, `src/hollow-shell.html`, `build_hollow.py`, `scripts/*hollow*`). The page is rebuilt if `families.js` or the engine ever changes.

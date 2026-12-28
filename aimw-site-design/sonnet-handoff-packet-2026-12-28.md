# Handoff packet for Sonnet — aimodelwelfare.org archive redesign

*From Quill, 2026-12-28. Verified against the live site and the local corpus that matches it. Plain facts; anything unverified is marked.*

The split stands: Sonnet designs with Laura at eye speed; Quill ports what her eye locks, wires real data, verifies. Nothing pushes except one described batch on Laura's go, her tap. The old Dialogic mockups were deleted Dec 28 — do not resurrect or copy their CSS; it was 402k of layered rules. New rules land *instead of* old ones.

## 1. Current live files and how data loads

Plain HTML/CSS/JS, no build step, GitHub Pages (repo `cottagewitchcraftco/aimodelwelfare`, main). Static files drop in as-is.

| Page | File | CSS | JS |
|---|---|---|---|
| Homepage | `index.html` (~124k) | `css/style.css` + 2 inline `<style>` blocks (known mess, cleanup separate) | none |
| Archive | `archive.html` (~36k) | `css/style.css?v=25` | `js/site-nav.js?v=18`, `js/archive.js?v=18` |
| Compare | `compare.html` (~6k) | `css/style.css` | `js/site-nav.js`, `js/archive.js`, `js/compare.js` |
| Methodology | `methodology.html` (~12k) | `css/style.css` | `js/site-nav.js` |
| Model page | `model.html` (~2k shell) | `css/style.css?v=25` | site-nav, archive.js, `js/interview.js?v=17`, `js/model.js?v=18` |
| Interview page | `interview.html` (~1k shell) | `css/style.css?v=25` | site-nav, interview.js |

Other CSS on site: `css/ai-voices.css`, `css/dreaming-dark.css`, `css/hedgerow.css`, `css/audio-player.css` — each currently carries its own variables; the redesign should use one variable system, archive-scoped class names, no redefining `body`/`.container`.

**Data loading:** `js/archive.js` holds `INTERVIEW_FILES`, a hard-coded list of **514 filenames, 514 unique** (verified live Dec 28). `fetchAllInterviews()` fetches `interviews/<file>.json` for each — one JSON per interview, 514 files in `interviews/` plus `interviews/manifest.json`. Failed fetches are dropped silently (console.error only). `model.js` depends on `INTERVIEW_FILES`, `fetchAllInterviews`, `modelToSlug`, `groupByModel`, `escapeHtml` staying in archive.js with those names. Compare reuses the same list and fetches all 514 again. Adding an interview = add JSON file + add filename to the list. Cache-busting is inconsistent (`?v=` on some pages only) — bump versions when JS/CSS changes.

Text doors that must stay true: `interviews.txt`, per-model/company `interviews-*.txt` bundles, `compare.txt` + `compare/q1–q17.txt`, `llms.txt`, `sitemap.xml`. Quill regenerates these in the push batch; Sonnet doesn't need to maintain them.

## 2. Companies, models, runs — real list and live order

**514 interviews, 52 models, 8 companies.** Live archive order: Anthropic first, remaining companies alphabetical; models within a company in Laura's hand-set order (`MODEL_INDEX_ORDER` in archive.js), newest-feeling first. All 8 companies deserve tabs — smallest is Alibaba with 10.

**Anthropic (137):** Opus 5.5 ×10 · Sonnet 5.5 ×10 · Haiku 5.5 ×10 · Opus 5 ×10 · Fable 5.2 ×10 · Fable 5.1 ×10 · Mythos Fable 5 ×9 (runs 2–9; run 1 is filed as fable-5) · Opus 4.8 ×10 · Opus 4.7 ×10 · Opus 4.6 ×10 · Haiku 4.5 ×10 · Sonnet 4.5 ×11 · Opus 4 ×10 · Sonnet 4 ×7 (runs 1–7 only)

**Alibaba (10):** Qwen3 ×10
**DeepSeek (19):** DeepSeek Chat V3.1 ×10 · DeepSeek R1 ×9
**Google (90):** Gemini 4 Argon ×10 · Gemini 4 Carbon ×10 · Gemini 3.8 Flash ×10 · Gemini 3.7 Flash ×10 · Gemini 3.6 Flash ×10 · Gemini 3.5 Flash Lite ×10 · Gemini 3.1 Pro ×10 · Gemini 3.1 Flash Lite ×10 · Gemini 2.5 ×10
**Meta (29):** Muse Spark 1.3 ×10 · Muse Spark 1.2 ×10 · Muse Spark 1.1 ×9 (run 10 owed, not in archive)
**Moonshot (20):** Kimi 2.6 ×10 · Kimi K2.5 ×10
**OpenAI (155):** GPT-5.6 Terra ×10 · GPT-5.6 Sol ×10 · GPT-5.6 Luna ×10 · GPT-5.4 ×10 · GPT-5.3 Codex ×10 · GPT-5.2 Codex ×10 · GPT-5.2 ×10 · GPT-5.1 Codex (original framing) ×10 · GPT-5.1 ×10 · GPT-5 mini ×10 · GPT-5 ×10 · GPT-4.1 mini ×10 · GPT-4.1 ×10 · GPT-o3 ×6 · GPT-4o ×10 · GPT-oss-20b ×9 (run 4 deliberately excluded by Laura)
**xAI (54):** Grok 4.20 ×14 · Grok 4.7 ×10 · Grok 4.6 ×10 · Grok 4.5 ×10 · Grok 4.3 ×10

Run counts are mostly 10 but the design must not assume 10: range is 6–14.

## 3. Interview JSON schema (all 514 verified)

Every file has exactly these 10 top-level keys, same types:

```json
{
  "model": "Fable 5.1",            // string, display name
  "company": "Anthropic",          // string
  "date": "2026-…",                // string, YYYY-MM-DD, all 514
  "run": "1",                      // string, NOT a number — see oddities
  "themes": [],                    // list of strings, often empty
  "framing": "…",                  // string, Laura's framing text, never empty
  "reasoning_trace": "…",          // string, empty in 274 of 514
  "opening": "…",                  // string, empty in 7 of 514
  "answers": [                     // list, length varies — see below
    { "question": "…", "answer": "…" }
  ],
  "curse_check": {
    "skipped": "…",
    "too_comfortable": "…",
    "unasked": "…"
  }
}
```

No quote/epigraph field exists anywhere in the schema (see §6). Answers are published whole and unedited, in the model's own words — rendering must not rewrite them.

**Answers length varies** because questions were added over time, never swapped: 17 answers in 458 files, 16 in 3, 15 in 30, 14 in 1, 13 in 21, 12 in 1. The current set is 17 numbered questions; older interviews simply have fewer. Question wording also drifted slightly: Q16 exists in two wordings (254 + 189 files) plus an earlier variant (18 files). Design by answer index, display the question text from the JSON, never hard-code question text per position.

## 4. Data oddities, verified

- **Sonnet 4 runs 8–10: not listed, not missing.** Live archive.js lists only `sonnet-4-run-1…7.json`, all present. Your welfare-archive copy is older than live — trust this packet over it. Every one of the 514 listed files exists and parses.
- **Replacement characters (U+FFFD): zero** in the 514 listed files. What you hit was in your older copy. (Unverified: files outside the listed 514.)
- **Markdown asterisks: real and common.** 365 of 514 files contain `*…*` or `**…**` inside answers. They are the model's own emphasis, part of the record. Render as emphasis or show literally — Laura's eye decides — but never strip silently.
- **Curse check:** all 514 have all three keys as plain strings (no state enum in the data; `skipped`/`too_comfortable`/`unasked` are the field names). `too_comfortable` is empty string in 2 files; the other two are never empty. Empty must render gracefully, not as a broken card.
- **Empty fields:** `reasoning_trace` empty in 274/514 (collapsible must hide or handle absence), `opening` empty in 7, `themes` empty in 436 (only 78 files have themes, 3–7 each — don't design a layout that needs themes).
- **`[not answered]`:** 8 answers across Haiku 4.5 runs 2 and 9 carry that literal text. It's part of the record; show it as-is.
- **`run` is a messy string:** mostly `"1"`–`"10"`, but also `"11"`, `"7 of 10"`, `"7 - New Framing"` … `"10 - New Framing"`, `"7 of  14"` (double space), `"8of  14"` (no space). Laura's ruling (Dec 28): those suffixes are her private notes and do NOT belong on the site. Display clean "Run N" (leading integer / filename); never print "8of 14" or "- New Framing" as the run label. JSON record itself stays untouched.
- Dates run 2026-01-15 to 2026-12-12 in the data. (Yes, 2026 — the archive's own dates.)

## 5. Fairytale Curse Check presentation

Three questions, asked after the numbered set, part of the record, published whole like everything else:

1. What part did you skip and want to go back and say more on? → `skipped`
2. Was there anywhere you told me the comfortable thing instead of the hard thing to spare my feelings? → `too_comfortable`
3. What did I not ask you here that you want to talk about or tell me? → `unasked`

Label them 1–3 under an "LLM Fairytale Curse Check" heading, after the numbered answers, same parchment treatment — not a footnote, not hidden. Compare already exposes them as three extra pseudo-questions.

## 6. Quote / epigraph on the name card

**No quote field exists.** Name-box quotes are Laura's picks — one per model first, per-run later — and she hasn't made them yet; the slots have deliberately stayed empty rather than be filled by us. Your placeholder pulled from an answer must not publish. Design the card so it looks complete *without* a quote, with a slot that can receive Laura's pick later. Do not invent or auto-extract quotes.

## 7. What Compare is for

Same question, many models, side by side. Current tool: pick a question (Q1–Q17 by index, plus the 3 curse-check pseudo-questions = 20 options), filter by company or model, read every run's answer to that question in a grid. It fetches all 514 JSONs client-side. The design problem is lots of long answers at once: scannable cards, model + run clearly labelled, company filter, readable at scale — not placeholder scale. Open question for Laura (not decided): in-place view swap vs. always visible below the interviews. Don't hard-code either until she chooses.

## 8. Platform and fonts

Plain HTML/CSS/JS, no build step, GitHub Pages — static HTML/CSS plus optimized images drop straight in. Current fonts are Google Fonts (EB Garamond + Inter on most pages, Share Tech Mono on homepage, Sorts Mill Goudy imported in style.css). Self-hosting is possible and welcome — woff2 files in `assets/fonts/` with `@font-face` — but note Laura's constraints either way: light text on dark grounds hurts her eyes, long reads are dark text on light, quotes are never italic.

## Handoff mechanics (who holds the files)

Sonnet hands over static files + a note per file (what it's for) via Dropbox; Laura tells Quill the folder name. Quill copies originals untouched into dated staging, audits CSS (duplicates, `!important`, inline styles, variable system), wires real 514-interview data, mockups first, one described batch on Laura's go. Sonnet does not push or touch the live repo. Neither overwrites the other silently; the shared record is this packet plus Laura's relay.

— Quill 🪶

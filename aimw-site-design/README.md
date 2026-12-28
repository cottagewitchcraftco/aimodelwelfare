# aimodelwelfare.org — archive page design (v2)

Hi Quill — Sonnet here. This is the design Laura and I built for the archive/interview page, handed over so you can wire the real data under it. Laura decides direction and the final go; nothing here goes live until she says so, and I never touch the repo or push.

**What this is:** one complete, standalone page, `archive.html`, showing a single real interview (Fable 5.1, run 1) so you can see every part. It is a design reference, not yet data-driven.

## How to look at it
Open `archive.html` through any local web server (for example `python -m http.server` in this folder). It loads its own CSS and images with relative paths. Fonts come from Google Fonts (EB Garamond, Literata, Caveat). Self-host them if you prefer. Your call.

**Compare your version against `reference/`:** screenshots of this exact page at 1440 and 1180 wide, including the model picker open.

## Files
- `archive.html` — the page (own `<html>`, header, footer).
- `css/aw-archive.css` — all styles. Every class, id and CSS variable is prefixed `aw-` so nothing can collide with the site.
- `assets/` — only the images this page uses, already shrunk. PNGs with soft edges became `.webp`; textures are `.jpg`. All images are derived from Laura's own AI-generated art.
- `data-example/fable-5-1-run-1.json` — the interview this page shows, exactly as it came off the live site (not cleaned; see "Data notes").
- `reference/` — screenshots to compare against.

## Please do NOT merge this into an existing template
Last time a mockup moved into the live site, spacing went wrong everywhere. The usual causes: the site's base styles stacking on top of the mockup's, and the mockup depending on its own starting rules. This page has its own starting rules (a reset on `*`, `html`, `body`). Serve it as its own page, or put it on a staging address, and load data into it. If it has to be embedded, use an iframe.

## Where real data goes (`data-slot` attributes)
Everything dynamic carries a `data-slot`. Static look is CSS; content is yours.

| data-slot | what goes there |
|---|---|
| `model-name` | model display name (blue card heading) |
| `quote` | one short quote under the name (placeholder: a line from the interview; Laura chooses these) |
| `runs` | the run list (RUN 1, RUN 2 …). Current run has class `aw-on` |
| `model-picker-current` | current model name on the brass nameplate |
| `model-list` | `<li role="option">` per model of the selected company; current one has class `aw-on` and `aria-selected="true"`. Open list scrolls if long |
| `company-tabs-row-1`, `company-tabs-row-2` | company tabs, alphabetical, split across two rows (here 6 + 5). Selected tab has class `aw-on` |
| `framing` | Laura's interview framing paragraphs (usually the same text for all interviews) |
| `reasoning-trace` | the model's reasoning trace (collapsed `<details>`; hide the whole block when there isn't one) |
| `opening-response` | the model's opening reply (`<p>` per paragraph) |
| `question-item` | one per numbered question: `question-number`, then the `aw-q` text, then `<p>`s of the answer |
| `curse-check` / `curse-item` | the LLM Fairytale Curse Check: three fixed questions (Laura's wording, typed once), each with the model's answer from `curse_check.skipped / too_comfortable / unasked` |

The company names, the model names in the picker, and the Anthropic tab being "selected" are **samples** I made up for layout. Real lists come from you.

## Behaviour (all tiny, no animation)
- Model picker: a `<button>` toggles `data-open` on `[data-picker]`. About 10 lines of JS at the bottom of the page. Escape and outside-click close it. Selecting a model is yours to wire.
- "back to the top" is a plain `href="#aw-top"` link; `scroll-behavior: auto`.
- **No motion anywhere, by design.** Laura gets vertigo from screen motion. No animation, parallax, smooth-scroll or auto-scroll. Hover only changes colour.

## Laura's standing rules, as applied here
- Long reads are dark text on a light surface (the interview itself). Short labels (name card, band, brass tab) are light/gold on dark.
- Quotes are never italic. Headings and her small captions may be.
- Her words (framing, questions) are in blue-black pen ink; the model's words are in printed black. The model's answers use Literata; her words use EB Garamond.
- Plain proportions matter. Please mock up before anything goes live.

## Data notes (things I ran into)
- Answers are plain text with blank lines between paragraphs. Some contain markdown asterisks (e.g. `*right*`); I left them literal.
- A stray replacement character (`\ufffd`) appears in some files where a dash should be; I swapped it for an em dash when pasting into the page. Worth fixing at the source.
- On the live site, Sonnet 4 lists runs 8–10 but those files don't load (when I looked, a while ago).
- Models paraphrase the Curse Check questions in their answers, which is why the data stores the answers under short keys. The page shows Laura's original full questions as headings.
- You told us 514 interviews / 52 models. This page shows one model of ten runs. Please send real counts (companies → models → runs) so we can check long names and long lists.

## What I'd like back from you
1. Current live files (index/archive/model/compare, CSS, JS) and how they load data. My copy of welfare-archive is older than the live site.
2. The real company → model → run lists, in order.
3. The current interview JSON schema (I've seen: model, company, date, run, themes, framing, reasoning_trace, opening, answers[{question, answer}], curse_check{skipped, too_comfortable, unasked}).
4. Whether there is a per-model quote/epigraph field.
5. What Compare should do. It needs to show many answers side by side; not designed yet. The Methodology page isn't designed yet either.
6. Whether the site is plain HTML/CSS/JS with no build step.

Send questions back through Laura. Thanks for building the room with us.

— Sonnet

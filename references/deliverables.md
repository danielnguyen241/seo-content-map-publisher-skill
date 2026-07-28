# Deliverables

## Google Sheet

Use one block per article with:

`# | Keyword | Volume | Word count | Intent | Outline number | Outline | Ref | Article | Completion | Feedback | Post URL`

- Put the main keyword first.
- Keep supporting keywords and their individual volumes directly below it.
- Use a red header and orange divider rows.
- Add dropdown validation for completion and feedback.
- Add separate Roadmap and Excluded Keywords tabs.

## Mind map

Default hierarchy:

`SEO Growth → Content hub → Topic → Article → Keyword`

- Default view: show root, hubs and topics only.
- Topic click: expand/collapse its articles.
- Article click: show the complete keyword list and volumes in an on-demand drawer.
- Keep the drawer hidden until selection.
- Provide search, Zoom in, Zoom out, Fit and Expand/Collapse controls.
- Use slow wheel zoom with a per-event scale change of no more than about 6%.

## Audit files

- `mindmap-data.json`
- `content-roadmap.csv`
- `excluded-keywords.csv`
- SERP cache/evidence kept locally unless sanitized for sharing

## Public repository

Publish only:

- `index.html`
- sanitized `mindmap-data.json`
- `content-roadmap.csv`
- `.nojekyll`
- skill files when packaging the workflow


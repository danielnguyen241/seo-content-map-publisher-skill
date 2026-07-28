---
name: seo-content-map-publisher
description: Turn a keyword CSV or Excel export into a concise SEO content roadmap, formatted Google Sheet, interactive topic mind map, and shareable GitHub Pages site. Use when Codex must clean keyword data, cluster by search intent plus SERP/semantic similarity, cap keywords per article, choose the highest-volume main keyword, remove low-value clusters, or publish a visual content architecture.
---

# SEO Content Map Publisher

Build every deliverable from one validated mapping source.

## Workflow

1. Read the complete keyword export, preserving volume, CPC, competition and trend.
2. Remove irrelevant brands, foreign qualifications, malformed queries and intents that cannot support the target business.
3. Pre-group keywords by topic and search intent.
4. Use cached local SERPs when available. Fetch only missing or expired results after checking API balance and cost.
5. Cluster using this order:
   - Same search intent.
   - Same topic/entity.
   - Exact top-10 organic URL overlap.
   - Semantic/token similarity as a supporting signal only.
6. Enforce `1–15` keywords per article. Prefer `5–15`; retain smaller clusters only when the intent is distinct and commercially useful.
7. Set the main keyword to the keyword with the highest volume inside that article. For equal volume, break ties by natural phrasing, market relevance and SERP representativeness.
8. Rank the articles by business relevance, existing-page opportunity, cluster volume, trend, competition and internal-link value.
9. If the user specifies a content limit, keep exactly that many articles. Move rejected clusters and keywords to the rejection log with reasons.
10. Generate the Sheet and mind map from the same JSON model.

Read [references/clustering-rules.md](references/clustering-rules.md) before changing cluster assignments. Read [references/deliverables.md](references/deliverables.md) before creating or publishing outputs.

## Required quality gates

- Every retained keyword appears in exactly one article.
- Every article contains at most 15 keywords.
- Each article main keyword has the maximum volume in that article.
- No duplicate target URL across content articles.
- Retained plus rejected source rows reconcile to the input count.
- Hub volume equals the sum of its article volumes.
- The initial mind-map view shows `Root → Hub → Topic`; articles stay collapsed until a topic is selected.
- The public map uses the full available width. The detail drawer remains hidden until an article is selected.
- Wheel zoom is gradual and bounded; also provide Zoom in, Zoom out and Fit controls.

Run:

```bash
node scripts/validate-content-map.mjs /absolute/path/to/mindmap-data.json
```

Do not publish or send email until validation passes.

## Sharing

When authorized:

1. Publish only sanitized HTML, JSON and roadmap CSV.
2. Never include API keys, local credentials, cache credentials or customer-only files.
3. Use a public GitHub repository plus GitHub Pages for link-view access.
4. Verify the production URL returns HTTP 200 and loads the expected article count.
5. Send the Google Sheet, Pages URL, repository URL and installation command to the requested recipient.

Install from GitHub with:

```bash
python3 ~/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo OWNER/REPOSITORY
```


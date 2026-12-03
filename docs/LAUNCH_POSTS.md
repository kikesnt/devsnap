# DevSnap — Ready-to-Post Launch & Indexing Kit

Concrete copy-and-paste posts and checklists to break out of the "0 impressions / 0 backlinks" sandbox.

---

## 1. Google Search Console (Day 0 — 10 minutes)

1. Open Search Console for `devsnap.cc` (Domain property).
2. Submit **`https://devsnap.cc/sitemap.xml`** under **Sitemaps**.
3. Open **URL Inspection** and click **Request Indexing** on these 6 priority URLs first (highest long-tail win rate):
   - `https://devsnap.cc/`
   - `https://devsnap.cc/tools/json-repair/`
   - `https://devsnap.cc/tools/curl-converter/`
   - `https://devsnap.cc/tools/dotenv-editor/`
   - `https://devsnap.cc/tools/json-schema-validator/`
   - `https://devsnap.cc/tools/snapshot/`
4. Check **Pages → Why pages aren't indexed**: if URLs sit in *"Discovered – currently not indexed"*, external backlinks (steps 2–5 below) are what unstick them.

---

## 2. Show HN (Hacker News)

**URL:** `https://devsnap.cc/tools/snapshot/` (or `https://devsnap.cc/tools/json-repair/`)

**Title:**
> Show HN: DevSnap – 34 client-side dev tools (JSON repair, cURL converter, code snapshots) with zero uploads

**First comment (post immediately after submitting):**
> Hi HN! I built DevSnap (https://devsnap.cc) because I kept pasting internal API responses, JWTs, and `.env` files into random online formatters without thinking about where the payload was going.
>
> Everything here is static HTML + vanilla TypeScript (Astro 7) and runs 100% in your browser:
> - **Code Snapshot** (https://devsnap.cc/tools/snapshot/): renders code/diffs/JSON to a 2x PNG on a local `<canvas>` — nothing hits a server.
> - **JSON Repair** (https://devsnap.cc/tools/json-repair/): fixes trailing commas, single quotes, unquoted keys, comments, and truncated JSON locally.
> - **cURL Converter** (https://devsnap.cc/tools/curl-converter/): converts cURL commands to `fetch`, Python `requests`, Go, PHP, Ruby, Rust, and HTTPie.
> - **.env Parser & Masker** (https://devsnap.cc/tools/dotenv-editor/): parses and masks secrets before you paste them into a ticket.
>
> I also published real local benchmarks for the underlying parsers (https://devsnap.cc/benchmarks/).
>
> What it does *not* do: no accounts, no cloud sync, no backend API. Open DevTools → Network and you'll see zero outbound requests while using any tool.
>
> Feedback I'd love: which edge cases break the JSON repairer or the cURL parser on your real-world inputs?

---

## 3. Reddit — `r/SideProject`

**Title:**
> I built a 100% client-side toolbox to fix broken JSON, convert cURL commands, and turn diffs into images without uploading your code

**Body:**
> I kept catching myself pasting API keys, `.env` files, and customer JSON payloads into random online utilities. So I built **DevSnap** (https://devsnap.cc) — 34 single-purpose developer tools that run entirely in your browser.
>
> **Free, no sign-up, no uploads.** Once the page loads, you can turn off your Wi-Fi and every tool still works.
>
> The four tools I personally use the most:
> 1. **JSON Repair** (https://devsnap.cc/tools/json-repair/) — automatically fixes trailing commas, single quotes, comments, smart quotes, and truncated responses.
> 2. **cURL Converter** (https://devsnap.cc/tools/curl-converter/) — paste a cURL command and get `fetch`, Python `requests`, Go, Rust, PHP, or Ruby.
> 3. **Code Snapshot** (https://devsnap.cc/tools/snapshot/) — turns a snippet or git diff into a clean 2x PNG locally on Canvas.
> 4. **.env Parser & Masker** (https://devsnap.cc/tools/dotenv-editor/) — inspect and mask secrets before sharing config files.
>
> **What it doesn't do:** no accounts, no saved history in the cloud, no team workspaces. It's meant to be opened, used in 5 seconds, and closed.
>
> I'd love feedback on one specific thing: if you throw a messy real-world cURL command or broken JSON payload at it, does it handle it cleanly or miss an edge case?

---

## 4. Dev.to / Hashnode Technical Article (Earns Evergreen Backlinks)

**Title:**
> Why I built 34 developer tools with zero backend (and benchmarked every parser)

**Outline (600–900 words):**
1. **The problem:** Most online JSON formatters, JWT decoders, and `.env` tools send your input to a server or wrap it in heavy trackers.
2. **The architecture:** Static Astro 7 site on Cloudflare Pages, pure TypeScript parsers in `src/lib/` (LCS diff, RFC 4180 CSV, JSON repair state machine, Web Crypto API for SHA/HMAC, Canvas API for 2x code snapshots).
3. **The benchmarks:** Quote 3–4 real numbers from `https://devsnap.cc/benchmarks/` and link to it.
4. **The trade-offs:** Bundle size, offline capability, and what can't run client-side.
5. **Links inside the article:** Link naturally to `https://devsnap.cc/tools/json-repair/`, `https://devsnap.cc/tools/curl-converter/`, and `https://devsnap.cc/guides/common-json-errors/`.

---

## 5. Free High-Trust Backlinks (Directories & Awesome Lists)

Submit `https://devsnap.cc` to these developer directories (15 minutes total, real referring domains):
- GitHub repo `homepageUrl` → set to `https://devsnap.cc` (and make repo public when ready)
- [AlternativeTo](https://alternativeto.net/) — list as alternative to `jsonlint.com`, `carbon.now.sh`, `curlconverter.com`
- [SaaSHub](https://www.saashub.com/) — Developer Tools category
- [Product Hunt](https://www.producthunt.com/) — launch **Code Snapshot** (`https://devsnap.cc/tools/snapshot/`)
- [Uneed](https://www.uneed.best/) / [MicroLaunch](https://microlaunch.net/)
- Relevant GitHub `awesome-developer-tools` / `awesome-selfhosted` / `awesome-web-tools` lists (via PR once the repo is public)

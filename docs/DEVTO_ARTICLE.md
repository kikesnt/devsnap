---
title: Why I built 37 developer tools with zero backend (and how Smart Paste + #hash sharing work)
published: false
description: Most online JSON formatters, JWT decoders, and cURL converters upload your secrets to a server. Here is how I built a 100% client-side toolbox with Astro, Web Crypto, and local benchmarks.
tags: webdev, javascript, typescript, productivity
canonical_url: https://devsnap.cc/
---

How many times this week have you pasted an internal API response, a JWT, a `.env` file, or a `curl` command with a live `Authorization: Bearer ...` header into a random online tool?

Most of us do it without thinking. And most online formatters either send your payload to a backend API or wrap the page in third-party trackers.

So I built **[DevSnap](https://devsnap.cc/)** — 37 single-purpose developer tools that run **100% in your browser**. Zero uploads, zero sign-up, and it works offline as a PWA.

## Three architecture choices that made it actually useful

### 1. Everything is pure client-side TypeScript (verified locally)
Every parser lives in `src/lib/` with zero backend endpoints:
- **JSON Repair** ([devsnap.cc/tools/json-repair/](https://devsnap.cc/tools/json-repair/)) — fixes trailing commas, single quotes, unquoted keys, comments, and truncated LLM responses.
- **JSON → TypeScript, Zod, Go & Pydantic** ([devsnap.cc/tools/json-to-types/](https://devsnap.cc/tools/json-to-types/)) — paste a real API response and get idiomatic types immediately.
- **cURL Converter** ([devsnap.cc/tools/curl-converter/](https://devsnap.cc/tools/curl-converter/)) — converts copied DevTools cURL commands into `fetch`, Python `requests`, Go, Rust, PHP, or Ruby without leaking headers.
- **`docker run` → `docker-compose.yml`** ([devsnap.cc/tools/docker-to-compose/](https://devsnap.cc/tools/docker-to-compose/)) — outputs clean Compose Spec YAML without the deprecated `version:` key.
- **JWT Generator & Signer** ([devsnap.cc/tools/jwt-generator/](https://devsnap.cc/tools/jwt-generator/)) — signs HS256/HS384/HS512 tokens locally using `window.crypto.subtle`.

Open DevTools → Network while using any tool and you will see **0 outbound requests**.

### 2. Smart Paste Omnibox + Global `⌘K`
Instead of hunting through 37 cards, you can paste *anything* into the homepage omnibox — a broken JSON object, a `eyJ...` JWT, a `curl` command, a `docker run` snippet, a 5-field cron expression, or a Unix timestamp — and it detects the format in under 1 ms and opens the matching tool pre-filled.

Pressing `⌘K` (or `Ctrl+K`) anywhere on the site opens a Raycast-style quick switcher across all 37 tools and 21 guides.

### 3. Private shareable links via `#hash`
Need to share a regex, a cron schedule, or a sample JSON with a teammate in Slack? Clicking **"Copy private share link (#hash)"** encodes the input into `#d=<base64url>`. Because browsers **never send URL fragments (`#...`) to servers**, the link stays 100% private end-to-end.

## Real benchmarks, not marketing claims
I wrote a benchmark harness that times the underlying parsers (LCS diff, JSON repair, CSV parser, cron evaluator, SHA/HMAC) and publishes the exact median timings at [devsnap.cc/benchmarks/](https://devsnap.cc/benchmarks/).

## Open source & available in Spanish too
The full Astro + TypeScript codebase is open source on GitHub: [github.com/kikesnt/devsnap](https://github.com/kikesnt/devsnap).
There is also a Spanish version for the top tools at [devsnap.cc/es/](https://devsnap.cc/es/).

If you throw a messy real-world `curl` command, `docker run` one-liner, or broken JSON payload at it and find an edge case that breaks, let me know in the comments — I'll fix it and add a regression test.

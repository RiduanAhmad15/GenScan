# GenScan 🔍 — *Scan it. Decode it.*

A mobile-first AI translator between **Standard English**, **Gen Z English** and **Gen Alpha English** — with a collectible trading-card slang deck.

Live: https://genscan.listedin.org

## Features
- **5 directions**: Standard ⇄ Gen Z, Standard ⇄ Gen Alpha, Gen Z ⇄ Gen Alpha. Auto-detect asks you to confirm when the dialect is ambiguous.
- Up to 200 words; meaning-first (never word-for-word) translation via **Cloudflare Workers AI** (Llama 3.3 70B) — no API key needed.
- **Slang intensity** (Light / Standard / Full Chaos) and **vibe** (Casual, Funny, Hype, Chaotic, Wholesome).
- **"Why this translation?"** explainer, tappable slang, regional/platform notes, AI-generated label, 👍/👎 feedback.
- **Audio**: text-to-speech with live waveform, word-by-word captions, Natural / Expressive voice.
- **Slang Deck**: 111 trading cards (Set 1 + Set 2) (Gen Z / Gen Alpha / Shared, common · rare · holo foil). Cards are caught when they appear in your scans. Tap to flip for origin and field notes.
- Offline dictionary fallback if the AI is busy. Dark/light, text size, reduce motion, rude-word masking.
- Privacy: translations are never stored; collection & settings stay in the browser.

## Structure
```
public/        static app (index.html, app.css, app.js, slang.js dictionary)
src/worker.js  /api/translate (Workers AI) + static assets
wrangler.jsonc Worker config (AI binding, custom domain genscan.listedin.org)
```

## Deploy
Cloudflare Workers Builds connected to this repo: build command empty, deploy command `npx wrangler deploy`.

## Design rationale
GenScan borrows the visual language Gen Z and Gen Alpha already live in — scanner beams, glassy cards, neon edges, collectible cards and streamer-style reactions — but keeps the bones of a calm utility: one input, one big thumb-zone **Scan** button, two taps to a result, plain labels next to every emoji, and strong contrast. Older users aren't shut out: Standard English is always one tap away, every slang word explains itself, and nothing relies on colour or memes alone to carry meaning.

v1.1.0 · designed by MohdRiduan

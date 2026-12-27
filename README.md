# Dinupa Devinda Portfolio

Static Next.js portfolio for machine learning, AI/ML, R&D, software, and engineering projects.

Live site:

https://www.dinupadevinda.com/

## What Is Included

- Static-export Next.js App Router site
- Typed project, experience, certification, and profile content
- Portfolio RAG assistant powered by Cloudflare Workers, Gemini, and Vectorize
- TinyStories GPT case study, and the Cloudflare Worker proxy that served its live demo
- Static assets synced from `data/` into `public/data/`
- GitHub Pages friendly build with `output: "export"`

## Main Commands

```powershell
pnpm.cmd install
pnpm.cmd lint
pnpm.cmd build
pnpm.cmd dev -p 3000
```

## Worker Projects

Portfolio chatbot Worker:

```powershell
pnpm.cmd --dir portfolio-chat-worker typecheck
pnpm.cmd --dir portfolio-chat-worker test
```

TinyStories GPT proxy Worker:

```powershell
pnpm.cmd --dir tinystories-worker\tinystories-gpt-proxy typecheck
pnpm.cmd --dir tinystories-worker\tinystories-gpt-proxy test
```

## Notes

Secrets live in Cloudflare Worker secrets or local env files. Local env files, model artifacts, dependencies, and build outputs stay out of Git.

## Homepage figures

The figures use saved output from the real models. Nothing in them is illustrative.

- `content/figures/lane-change.json`: three drives from the BYD Atto IMU dataset. Each was scored by the lane-change pipeline retrained with that drive left out, so these scores differ from the released model card. An alarm counts as correct within 1.75 s of a marked event.
- `content/figures/tinystories.json`: text sampled from the trained checkpoint (seed 42, top-k 40) with per-character probabilities.
- `components/figures/static-figures.tsx`: precision and recall from each module's model card, and the intervals in `results/final_evaluation_v1.json` from the transformer-scope repository.

`FYP-h264.mp4` and `servicelink-h264.mp4` are H.264 copies of the HEVC originals, which many browsers cannot play. The other demo videos are compressed to at most 1280 pixels wide, with the index at the front so they start quickly.

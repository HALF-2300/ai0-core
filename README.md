# AI-technology (AI0 Labs)

**Purpose**: Public-facing demos + docs for AI0/AI-technology, with reproducible local run, and a safe place to iterate UI/UX, scenes, and evals **without** touching the private AI0 Core repo.

## What lives here

- `web/`: Main AI-technology website (GitHub Pages-ready).
- `demos/`: Small, focused demo apps (chat UIs, eval explorers, scenes).
- `docs/`: Vision, roadmap, security posture, and runbooks.
- `tools/smoke/`: Simple smoke scripts to validate a local/static deploy.
- `packages/shared/`: Reusable browser-safe utilities (language lock, text safety).

No backend secrets, no private hostnames, no internal APIs.

## Local run

Any static server works. Example:

```bash
npm install -g http-server
http-server web -p 8080
# open: http://localhost:8080/
```

## Contributing

- Do **not** commit API keys, tokens, `.env`, or internal URLs.
- Keep demos small and self-contained under `demos/`.
- Update `docs/` when you change behavior, runbooks, or security assumptions.


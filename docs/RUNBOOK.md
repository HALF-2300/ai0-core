# Runbook – AI-technology (AI0 Labs)

## Local smoke

From repo root:

```bash
npm install -g http-server
http-server web -p 8080
# then open: http://localhost:8080/
```

Then run:

```bash
# macOS/Linux
bash tools/smoke/smoke.sh

# Windows (PowerShell)
powershell -ExecutionPolicy Bypass -File tools/smoke/smoke.ps1
```

## CI expectations

- Lints / basic checks should pass.
- Demo eval harness (`demos/evals-mini/run-evals.js`) should run without errors.


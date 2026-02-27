# Security Policy – AI-technology (AI0 Labs)

## Scope

This repository is **public**. Treat all content as internet-visible.

## Hard rules

- **No secrets**:
  - Do not commit `.env`, API keys, tokens, or internal hostnames.
  - Do not point to private AI0 Core endpoints from browser code.
- **Static-first**:
  - Everything here should run as static HTML/CSS/JS.
  - Any network calls must target public, documented APIs.
- **No raw logs**:
  - Don’t paste stack traces or internal logs into this repo.

## Reporting

If you spot a potential leak or security issue, contact the maintainer privately
with:

- What you saw
- Where you saw it
- How to reproduce


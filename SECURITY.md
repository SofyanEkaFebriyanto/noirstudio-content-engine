# Security Policy

## Secret Hygiene

This repository integrates with external APIs (Google AI Studio, ElevenLabs, Zernio). Keep credentials strictly out of version control:

- Store API keys in `.env` and account mappings in `publish.config.json` (both are git-ignored).
- Never commit API keys, bearer tokens, or private account IDs in episodes, logs, or screenshots.
- Always run `npm run publish -- <episode> --dry-run` before publishing to social platforms.

## Reporting a Vulnerability

If you discover a security issue (such as credential leakage, unsafe command execution, or dependency vulnerabilities), please **do not open a public issue**.

Report it privately via GitHub Security Advisories on this repository:
https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine/security/advisories/new

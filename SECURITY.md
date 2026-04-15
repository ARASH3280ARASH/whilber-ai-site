# Security

- If a GitHub personal access token was ever pasted into a chat, a screenshot, or a shared document, **revoke it immediately** in GitHub: **Settings → Developer settings → Personal access tokens**, then create a **new** token only when needed.
- **Never** commit `.env`, database files with real data, or SMTP passwords. This repository includes `.env.example` templates only; copy them to a local `.env` that stays untracked.
- Prefer **SSH keys** or **Git Credential Manager** over putting tokens in remote URLs or shell history.

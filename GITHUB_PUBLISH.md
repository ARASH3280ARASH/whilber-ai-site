# Publish this folder to GitHub

Target account: [ARASH3280ARASH](https://github.com/ARASH3280ARASH). Repository name used here: **whilber-ai-site**.

## 1. Create the empty repository (one-time)

**Option A — browser:** open [Create new repository](https://github.com/new?name=whilber-ai-site&visibility=public) (name `whilber-ai-site`, public or private as you prefer). **Do not** add a README, `.gitignore`, or license (this export already has them).

**Option B — API (automated):** set a classic PAT with `repo` scope (or a fine-grained token with repository creation rights) only for your shell session, then from the repo root run:

```powershell
# Session only — do not commit tokens.
$env:GH_TOKEN = Read-Host -Prompt "GitHub PAT (repo scope)" -MaskInput
.\scripts\Ensure-GitHubRepo.ps1
Remove-Item Env:GH_TOKEN
```

That calls `POST /user/repos` as the token owner. The GitHub user must match `ARASH3280ARASH`, or change the `$Owner` parameter inside `scripts/Ensure-GitHubRepo.ps1` / the `git remote` URL to your account.

## 2. Authenticate

Choose one:

- **GitHub CLI** (after [installing `gh`](https://cli.github.com/)): run `gh auth login` and follow the prompts.
- **SSH**: generate a key (`ssh-keygen -t ed25519 -C "your_email"`), add the public key under GitHub **Settings → SSH and GPG keys**, then set the remote to the SSH URL.
- **HTTPS**: use Git Credential Manager when `git push` prompts for login (browser or token). Do not embed tokens in the remote URL.

## 3. Push from this directory

Remote `origin` is already set to `https://github.com/ARASH3280ARASH/whilber-ai-site.git` on branch `main`. From PowerShell:

```powershell
cd C:\Users\Administrator\Desktop\whilber-ai-site-export
.\scripts\Publish-GitHub.ps1
```

Or manually:

```powershell
cd C:\Users\Administrator\Desktop\whilber-ai-site-export
git push -u origin main
```

If `origin` is missing, add it:

```powershell
git remote add origin https://github.com/ARASH3280ARASH/whilber-ai-site.git
git branch -M main
git push -u origin main
```

If `origin` already exists with a wrong URL, use `git remote set-url origin <url>`.

SSH remote example:

```text
git@github.com:ARASH3280ARASH/whilber-ai-site.git
```

## 4. Optional: create repo and push with `gh` from this folder

After `gh auth login`:

```powershell
gh repo create ARASH3280ARASH/whilber-ai-site --public --source=. --remote=origin --push
```

If the repo already exists, skip `gh repo create` and use `git push` only.

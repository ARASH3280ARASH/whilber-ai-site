# IIS + Cloudflare + Next.js (Whilber-AI)

This repo is **Next.js** (not a static `index.html`). IIS serves a **`web.config`** that **reverse-proxies** to **`http://127.0.0.1:3000`** where `next start` (or PM2) runs.

---

## 1. Cloudflare DNS

In **DNS** → **Records**:

| Type | Name | IPv4 address | Proxy status |
|------|------|----------------|---------------|
| **A** | `@` | `135.181.245.19` | Proxied **or** DNS-only |
| **A** | `www` | `135.181.245.19` | Same as apex |

---

## 2. Run the setup script (on the VPS)

**Administrator** PowerShell:

```powershell
cd C:\path\to\ai\scripts
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
.\iis-whilber-ai-setup.ps1
```

Optional HTTPS (after you have a `.pfx` — see §3):

```powershell
.\iis-whilber-ai-setup.ps1 -PfxPath C:\certs\cloudflare-origin.pfx -PfxPassword (Read-Host -AsSecureString)
```

---

## 3. Cloudflare Origin Certificate → PFX for IIS

1. Cloudflare → **SSL/TLS** → **Origin Server** → **Create certificate**.
2. Save **PEM** (certificate + private key) to files, e.g. `C:\certs\origin.pem` and `C:\certs\origin.key`.
3. Create **PFX** (pick one):

**If OpenSSL is installed (e.g. Git for Windows):**

```cmd
"C:\Program Files\Git\usr\bin\openssl.exe" pkcs12 -export -out C:\certs\cloudflare-origin.pfx -inkey C:\certs\origin.key -in C:\certs\origin.pem
```

**If no OpenSSL:** install OpenSSL or use another machine to build the PFX, then copy `cloudflare-origin.pfx` to the VPS.

4. Re-run the setup script with `-PfxPath` / `-PfxPassword` (§2).

---

## 4. Cloudflare SSL/TLS mode

- With **Origin cert** on IIS: set SSL/TLS mode to **Full (strict)**.
- Do **not** use **Flexible** (breaks trust and can cause redirect loops).
- **DNS-only (grey cloud):** use **Let’s Encrypt** on IIS (e.g. win-acme) instead of Origin cert, then **Full (strict)** if the leaf is trusted, or **Full** if you accept origin cert validation nuances.

---

## 5. Start Next.js on port 3000

From the app folder (e.g. clone at `C:\apps\whilber-ai`):

```powershell
cd C:\apps\whilber-ai
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npm ci
npx prisma generate
npx prisma db push
npm run build
```

Production:

```powershell
$env:NODE_ENV = "production"
$env:NEXT_PUBLIC_SITE_URL = "https://whilber-ai.com"
node node_modules\next\dist\bin\next start -p 3000
```

Or **PM2** from repo: `pm2 start ecosystem.config.cjs` (ensure `cwd` and port **3000** match `iis-whilber-ai-setup.ps1`).

---

## 6. Canonical host (www vs apex)

**Chosen default:** **`https://whilber-ai.com`** (apex). **`www.whilber-ai.com`** should **301** to the apex (path + query preserved).

On **IIS**, `web.config` includes rule **`WwwToApex301`** before the reverse proxy. If you also use **Cloudflare Bulk Redirects**, avoid a **second** www→apex rule there (double 301 chain).

---

## 7. HTTP → HTTPS

- **Orange-cloud (proxied):** Cloudflare “Always Use HTTPS” handles visitor HTTP→HTTPS; origin still speaks HTTPS to CF on 443.
- **Do not** enable IIS HTTP→HTTPS redirect until **443 + cert** work, or you can loop.
- After origin HTTPS works: optional IIS redirect rule HTTP→HTTPS (see IIS docs).

---

## 8. Validation checklist

| Check | Command / action |
|-------|------------------|
| DNS | `nslookup whilber-ai.com` → `135.181.245.19` |
| IIS | `Get-Website whilber-ai` → **Started** |
| Firewall | Ports **80**, **443** allowed (script adds rules) |
| Node | `Invoke-WebRequest http://127.0.0.1:3000 -UseBasicParsing` → **200** |
| IIS→Node | `Invoke-WebRequest http://127.0.0.1/ -Headers @{Host='whilber-ai.com'} -UseBasicParsing` → **200** |
| Public | Browser: four URLs from your list |

---

## 9. Report template (fill after run)

- **Physical path:** `C:\sites\whilber-ai`
- **IIS site name:** `whilber-ai`
- **HTTP:** `*:80:whilber-ai.com`, `*:80:www.whilber-ai.com`
- **HTTPS:** `*:443:whilber-ai.com`, `*:443:www.whilber-ai.com` (after PFX)
- **Certificate:** Cloudflare Origin (or Let’s Encrypt / other)
- **Cloudflare SSL mode:** Full (strict)
- **Canonical:** `https://whilber-ai.com`

**Manual input still required:** Cloudflare Origin cert creation, PFX export, choosing proxy on/off, and starting Node/PM2 with correct `.env`.

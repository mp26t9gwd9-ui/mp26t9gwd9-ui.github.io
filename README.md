# Emirex Games — website

Static site (HTML, CSS, a little JS). No cookies, analytics, trackers, web fonts or third-party requests.
Languages: English (default), Türkçe, Norsk bokmål, Svenska.

## Structure

| Path | Page |
|---|---|
| `/` | Home |
| `/games/` | Games (all "Coming Soon") |
| `/privacy/` | Privacy center + website privacy |
| `/gravity99/privacy/` | **Gravity99 Privacy Policy** (stable URL for AdMob, App Store, Google Play) |
| `/terms/` | Terms of Service |
| `/contact/` | Contact & Support |
| `/data-deletion/` | Data Deletion Request (Google Play data deletion URL) |
| `/app-ads.txt` | AdMob authorised sellers |

Pages are generated from `src/layout.html` + `src/pages/*.html`:

```
powershell -ExecutionPolicy Bypass -File tools\build.ps1 -Base "/"
```

Run it from PowerShell (Git Bash rewrites `"/"` into a Windows path). `-Base` is used only by `404.html` (custom domain or `<user>.github.io` = `/`). All other links are relative.
Text in red dashed boxes (`class="ph"`) is a placeholder that must be filled in before publishing.

Local preview: `powershell -ExecutionPolicy Bypass -File tools\serve.ps1` → http://127.0.0.1:8099/

## Publishing on GitHub Pages

1. Create a **public** repository (GitHub Pages on the free plan needs a public repository).
   - For the root domain without buying anything: name it `<user>.github.io`.
   - With a custom domain: any name; add a `CNAME` file containing the domain.
2. Push `main`. Settings → Pages → Source: *Deploy from a branch*, Branch `main`, folder `/ (root)`.
3. Custom domain only: set DNS (apex `A` records to GitHub Pages IPs, or `CNAME` for `www`), verify the domain in
   GitHub account settings, then tick **Enforce HTTPS**.
4. Check: `https://<domain>/app-ads.txt` returns HTTP 200 with the single line, and `https://<domain>/gravity99/privacy/` opens without login.

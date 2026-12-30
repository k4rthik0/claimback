# Disputiq

Free, no-login consumer dispute tools for India. Static site — everything runs in the browser; saved drafts/checklist stay in localStorage on the user's device.

Tools: verified grievance email directory + draft generator (English/Hindi/Malayalam, polite/firm), refund letter generator (print/PDF), scam checker, platform playbooks, per-platform pages, browser case tracker with .ics deadline reminders and JSON export/import. PWA manifest + service worker for offline use.

Grievance contacts are verified against each company's official privacy policy/terms/grievance page (source + checked date shown per platform). Unverified addresses are removed, never guessed.

## Develop / build

```bash
npm install
npm run dev
npm run build   # static export to out/
```

## Deploy (free static hosting)

Build command: `npm run build` · Output directory: `out`

- **Cloudflare Pages**: connect the GitHub repo, framework preset "Next.js (Static HTML Export)" or set build command/output as above. Add custom domain `disputiq.in` in Pages → Custom domains.
- **Vercel**: import the repo; it detects Next.js. Static export is honoured from `next.config.js`.
- **GitHub Pages**: publish the `out/` folder (e.g. via Actions `actions/upload-pages-artifact` with `path: out`).

### GoDaddy DNS (disputiq.in)

Point the domain at the new host and remove the old Render records:

- Cloudflare Pages (recommended): add the domain in Cloudflare, then at GoDaddy replace nameservers with the two Cloudflare nameservers shown, or keep GoDaddy DNS and add the CNAME Cloudflare gives you for `www` plus its apex instructions.
- Vercel: A `@` → `76.76.21.21`, CNAME `www` → `cname.vercel-dns.com` (use the exact values Vercel shows for the project).
- GitHub Pages: A `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; CNAME `www` → `<username>.github.io`; set custom domain in repo Settings → Pages.

Keep the existing `_dmarc` TXT record. No MX records exist, so no mail setup is affected.

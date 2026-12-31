# Security Audit & Hardening Guide — Keval Automobiles

Last reviewed: **December 31, 2026**
Architecture: **Frontend-only Next.js 16 (App Router) static/SSG site hosted on Vercel** — no custom backend, database, authentication system, or server-side API endpoints.

---

## 1. Security Audit Summary

| Severity | Finding | Resolution |
|---|---|---|
| **Critical** | None (0 npm advisories, 0 committed secrets, no backend/DB/eval). | Verified clean |
| **High** | GitHub **Dependabot vulnerability alerts** and **automated security updates** were disabled. | Enabled via GitHub API + added `.github/dependabot.yml` and `.github/workflows/security.yml` |
| **Medium** | `trackPhoneClick()` forwarded raw business phone digits (`phone_number`) to GA4 event parameters. | Replaced with non-PII `contact_slot` identifiers (`primary_line`, `partner_line`, `business_line`) in `src/lib/analytics.ts` and `TrackedLink.tsx` |
| **Medium** | Additional hardening headers missing (`Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-DNS-Prefetch-Control`, `X-Permitted-Cross-Domain-Policies`, brand-logo `Cache-Control`). | Added to `next.config.ts` |
| **Medium** | Client-side contact form lacked a honeypot, submit cooldown, strict Indian mobile validation, and explicit `https://wa.me/` destination guard. | Added honeypot (`company_website`), 5-second cooldown, `isValidIndianMobile()`, and `isSafeWhatsAppUrl()` in `src/lib/whatsapp.ts` and `src/components/ContactFormClient.tsx` |
| **Low** | Outdated major versions (`@types/node` 22→26, `lucide-react` 0.511→1.98, `typescript` 5.9→7.1) — **0 known vulnerabilities**. | Not force-upgraded to avoid breaking Next.js 16; tracked via weekly Dependabot PRs |
| **Low** | `main` branch protection is not currently enforced. | Recommended optional setup below (not forced automatically to avoid blocking solo direct pushes) |
| **Low** | `*.vercel.app` domain is owned by Vercel, so Cloudflare DNS/WAF cannot sit in front of it yet. | Vercel built-in DDoS mitigation & Firewall protect `*.vercel.app`; Cloudflare setup guide included below for when a custom domain is connected |

---

## 2. Implemented Protections

### HTTP Security Headers (`next.config.ts`)
- **`Content-Security-Policy`**: Restricts scripts, styles, images, fonts, frames, and connections strictly to `'self'`, Google Analytics 4 / Tag Manager, and Google Maps embeds. `object-src 'none'`, `base-uri 'self'`, `form-action 'self' https://wa.me`, `frame-ancestors 'none'`, and `upgrade-insecure-requests` (production). `'unsafe-eval'` is included only in development for React Fast Refresh.
  - *Tradeoff note:* `'unsafe-inline'` in `script-src` preserves full static generation (SSG) and Vercel CDN caching. Per-request CSP nonces would force dynamic rendering on every route.
- **`Strict-Transport-Security`**: `max-age=63072000; includeSubDomains; preload`
- **`X-Content-Type-Options`**: `nosniff`
- **`Referrer-Policy`**: `strict-origin-when-cross-origin`
- **`X-Frame-Options`**: `DENY`
- **`Permissions-Policy`**: `camera=(), microphone=(), geolocation=()`
- **`Cross-Origin-Opener-Policy`**: `same-origin-allow-popups` *(keeps `window.open` for WhatsApp working while isolating cross-origin contexts)*
- **`Cross-Origin-Resource-Policy`**: `same-site`
- **`X-DNS-Prefetch-Control`**: `off`
- **`X-Permitted-Cross-Domain-Policies`**: `none`
- **`poweredByHeader: false`**

### OWASP Review
- **XSS:** Zero untrusted HTML rendering; `JsonLd.tsx` escapes `<` as `\u003c`; `layout.tsx` inline theme script is static hardcoded text with zero user input; all form values are React-escaped.
- **CSRF:** No backend state-changing endpoints or session cookies exist.
- **Clickjacking:** Blocked by both `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'`.
- **Injection / Open Redirects:** No `eval()`, no `new Function()`, strict `https://wa.me/` verification (`isSafeWhatsAppUrl()`), control-character stripping, and length clamping.
- **Privacy & Consent:** GA4 Consent Mode v2 defaults to `denied`; no phone numbers, emails, names, or message contents are sent to GA4; only `accepted`/`declined` and `light`/`dark` flags are stored in `localStorage`.

### Honest Frontend-Only Limitations
Client-side honeypot, cooldown, and input checks deter casual spam and user mistakes only — they **cannot** stop distributed traffic floods or scripted HTTP bots. True DDoS/bot/rate-limit protection operates at the **infrastructure edge** (Vercel Firewall today; Cloudflare + Vercel once a custom domain is added).

---

## 3. Vercel Security (Current Plan: Hobby — Free)

Already active:
- Automatic HTTPS & TLS termination
- Automatic platform-level DDoS mitigation & Vercel Firewall default rules
- SSO protection enabled for **Preview** deployments (Production kept public for customers)
- Public-only `NEXT_PUBLIC_*` environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) — zero private secrets exposed

Hobby vs Pro limits:
- **Free (Hobby):** Automatic DDoS mitigation, default firewall, up to 3 custom WAF rules / limited rate limiting.
- **Paid (Pro/Enterprise):** Higher WAF rule limits, Attack Challenge Mode enhancements, Page Integrity script monitoring, SAML/RBAC, and log drains.

---

## 4. Cloudflare Setup (Optional — Once You Add a Custom Domain)

Cloudflare cannot proxy `*.vercel.app` directly. Once you purchase a custom domain (e.g. `kevalautomobiles.in`), you can put **Cloudflare Free Tier** in front of Vercel:

| Feature | Free Tier? | Recommended Setting (Crawler-Safe) |
|---|---|---|
| Universal SSL / TLS | ✅ Free | **Full (strict)** |
| DDoS Protection | ✅ Free | Always-on automatically |
| DNSSEC | ✅ Free | Enable after switching nameservers |
| Bot Fight Mode | ✅ Free | **ON** *(test Google Search Console URL Inspection afterward to ensure Googlebot isn't challenged)* |
| Browser Integrity Check | ✅ Free | **ON** |
| Custom WAF Rules | ✅ Free (up to 5 rules) | Block obvious scanner paths (`/.env`, `/wp-admin`, `/wp-login.php`, `/xmlrpc.php`) |
| Caching Rules | ✅ Free | Cache static images/CSS/JS; respect Vercel headers for HTML |
| Super Bot Fight Mode / Managed WAF | 💲 Paid (Pro+) | Optional — not required for a static wholesale catalogue |

> **Important:** Do **not** enable aggressive "Under Attack Mode" permanently — it will block legitimate customers and Googlebot indexing.

---

## 5. GitHub Security Checklist

- **Secret scanning:** Enabled ✅
- **Push protection:** Enabled ✅
- **Dependabot vulnerability alerts & security updates:** Enabled ✅
- **Weekly dependency updates:** Configured in `.github/dependabot.yml`
- **CI security workflow:** Configured in `.github/workflows/security.yml` (`permissions: contents: read`, `persist-credentials: false`, runs `npm ci`, `npm audit --audit-level=high`, `npm run typecheck`, `npm run build`)
- **Optional branch protection:** Under **GitHub → Settings → Branches → Add classic branch protection rule** for `main`, enable *Require status checks to pass before merging* (`Audit, Typecheck & Build`) once you want PR-only merges.

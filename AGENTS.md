# AGENTS.md — `rahuldhole.com`

Portfolio & technical blog built with **Nuxt 4**, `@nuxt/content` v3, `@nuxt/ui` v4, Tailwind CSS v4, `nuxt-og-image`, `@nuxtjs/sitemap`, and `@nuxtjs/robots` (deployed to Cloudflare Pages).

## Design Standards
Read `.agent/skills/rahuldhole-design-system/SKILL.md` before creating or editing any page, layout, or UI component.

Key rules:
- Use Design 1 ("Apple Restraint × Spotify Curation") tokens from `app/assets/css/main.css`: `.rd-ambient`, `.rd-container`, `.rd-glass`, `.rd-nav-pill`, and `--rd-*` variables. Do not introduce hardcoded `gray-*` / `bg-white dark:bg-zinc-900` cards on new UI.
- Show **real product logos, screenshots, and `BlogImageComponent`/`ProjectImageComponent` previews** whenever they exist; use Lucide icons only as fallbacks.
- Keep **Gist micro apps** (`app/components/Gist.vue`, live from `https://gist.rahuldhole.com/apps.json`): full grid on `/projects#micro-apps` and compact preview (`<Gist :max-items="4" />`) on `/`.
- Never embed heavy Instagram iframes or show raw video view counts.
- Scope `@neoncv.ai_` to `NeonCV.ai` and keep `@rahul_pulse_` secondary (About / Off-Duty / Footer).

## Non-Negotiable Constraints
- Do NOT rename or delete files in `content/blog/` or `content/projects/`.
- Do NOT break `redirects.ts`, `server/routes/rss.xml.ts`, `app/pages/blog/[slug].vue`, `app/pages/privacy.vue`, `app/pages/terms.vue`, `app/pages/login.vue`, or `app/pages/signup.vue`.
- Keep `useSeoMeta(...)` on every page, `canonical` + JSON-LD in `app/app.vue`, and `defineOgImage`/`BlogPosting` JSON-LD on blog posts.

## Commands
- `pnpm typecheck` — must pass with 0 errors.
- `pnpm build` — production build & prerender (Cloudflare Pages preset).
- `pnpm dev` — local dev server (use `pnpm dev:tunnel` only when explicitly needing a public tunnel).
- If `@nuxt/content` reports `no such table` in dev after branch changes or builds: `rm -rf .nuxt .data && pnpm dev`.

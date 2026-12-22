---
name: rahuldhole-design-system
description: Design 1 ("Apple Restraint × Spotify Curation") UI/UX standards, CSS tokens, real-asset guidelines, Gist micro apps rules, and non-negotiable SEO constraints for rahuldhole.com (Nuxt 4). Use whenever creating or modifying pages, components, or layouts in this repo.
---

# `rahuldhole.com` Design System (Design 1: Apple Restraint × Spotify Curation)

## Visual Direction
- **Dark-first obsidian (`#09090b`)** with **warm paper light mode (`#faf9f6`)**.
- **Floating frosted-glass navigation pill** (`AppHeader.vue` + `.rd-nav-pill`).
- **Progressive disclosure**: Apple-style Case Study Sheets (`ProjectCaseSheet.vue`) and 9:16 Video Theater Modal (`VideoTheaterModal.vue`) — never dump heavy iframes on initial load.

## Required Layout & Token Utilities (`app/assets/css/main.css`)
Always use the `--rd-*` semantic variables and utility classes instead of hardcoded Tailwind grays (`text-gray-500`, `bg-white dark:bg-zinc-900`, etc.):
- **Shell**: `.rd-ambient` (applied in `app/layouts/default.vue` and `app/error.vue`)
- **Container**: `.rd-container` (add `max-w-3xl`, `max-w-4xl`, or `max-w-5xl` for narrow reading layouts)
- **Surfaces**: `.rd-glass` (cards, prose containers, micro-app tiles), `.rd-nav-pill` (header/floating controls)
- **Text colors**: `var(--rd-text)`, `var(--rd-text-secondary)`, `var(--rd-text-tertiary)`
- **Borders & pills**: `var(--rd-glass-border)`, `var(--rd-glass-border-strong)`, `var(--rd-pill-bg)`, `var(--rd-surface-hover)`
- **Primary CTA button**: `bg-[var(--rd-accent)] text-[var(--rd-accent-ink)]`
- **Segmented filters**: `bg-[var(--rd-seg-bg)]` track with `bg-[var(--rd-seg-active)]` active pill
- **Typography**: System sans + system monospace (`--font-mono`) — do NOT re-introduce remote Google Fonts that break offline/Cloudflare builds.
- **Icons**: `icon.serverBundle: 'local'` (`@iconify-json/lucide` and `@iconify-json/simple-icons`).

## Real Visual Assets (Do Not Hide Shipped Work)
- **Flagships (`NeonCV.ai`, `Gatha Jewels`)**: Always render real product logos (`FlagshipCaseStudy.logo` / `project.image`) inside home cards, `/projects`, and `ProjectCaseSheet.vue`.
- **Developer tools & projects**: When `project.image` or `project.imageComponent` exists, render it (with `object-contain` for logos/icons or `object-cover` for 16:9 previews/OG components). Only fall back to a Lucide icon when no real asset exists.
- **Blog cards & surroundings**: Prefer `BlogImageComponent`, then `seoImage`, then `image`.
- **No fake placeholder images**: Never use `placehold.co` or invented metrics/raw video view counts.

## Gist Micro Apps ("Software Reels")
- `app/components/Gist.vue` fetches live micro apps from `https://gist.rahuldhole.com/apps.json`.
- **Never delete `<Gist />`.** Keep the full grid on `app/pages/projects.vue` (`#micro-apps`) and the compact teaser (`<Gist :max-items="4" />`) on `app/pages/index.vue`.
- Style micro-app cards with `.rd-glass` and `--rd-*` tokens.

## Cross-Media & Brand Scoping
- Every blog post with a companion video (`getCompanionVideoForPost(path)`) shows a `Watch 60s Short` trigger on both `/blog` and `/blog/[slug]`.
- Keep `/watch` filterable and deep-linkable via `?cat=` and `?v=` query parameters.
- `@neoncv.ai_` is scoped strictly to `NeonCV.ai` (never personal social bars).
- `@rahul_pulse_` stays secondary (About / Off-Duty / Footer, not Hero / Nav).

## Non-Negotiable SEO & URL Constraints
- Never rename or delete files in `content/blog/` or `content/projects/`.
- Never break `redirects.ts`, `server/routes/rss.xml.ts`, `app/pages/privacy.vue`, `app/pages/terms.vue`, `app/pages/login.vue`, or `app/pages/signup.vue`.
- Keep `useSeoMeta(...)` on every page, `canonical` + JSON-LD in `app/app.vue`, `BlogPosting` JSON-LD + `defineOgImage` / `defineOgImageComponent` in `app/pages/blog/[slug].vue`, and `defineOgImageComponent('Saas')` on `/watch` and `/blog`.
- Every new page should wrap content in `<section class="py-16 sm:py-20"><div class="rd-container">` so it clears the sticky floating nav pill cleanly.

## Verification Checklist
1. `pnpm typecheck` passes with 0 errors.
2. Check both dark and light mode contrast for every edited page.
3. If `@nuxt/content` throws `no such table` or icons fail in dev after switching branches, clear caches with `rm -rf .nuxt .data && pnpm dev`.

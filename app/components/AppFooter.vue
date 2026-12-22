<script setup lang="ts">
const socials = [
  { label: 'GitHub', to: 'https://github.com/rahuldhole', icon: 'i-simple-icons-github' },
  { label: 'LinkedIn', to: 'https://linkedin.com/in/dholerahul', icon: 'i-simple-icons-linkedin' },
  { label: 'YouTube', to: 'https://www.youtube.com/@rahuldhole-official', icon: 'i-simple-icons-youtube' },
  { label: 'Instagram', to: 'https://www.instagram.com/rahul_dhole_/', icon: 'i-simple-icons-instagram' },
  { label: 'X', to: 'https://x.com/rahul_dhole_', icon: 'i-simple-icons-x' },
  { label: 'Dev.to', to: 'https://dev.to/rahuldhole', icon: 'i-simple-icons-devdotto' },
  { label: 'Facebook', to: 'https://www.facebook.com/rahuldhole.official', icon: 'i-simple-icons-facebook' },
  { label: 'TikTok', to: 'https://www.tiktok.com/@rahul_dhole_', icon: 'i-simple-icons-tiktok' },
  { label: 'Threads', to: 'https://www.threads.com/@rahul_dhole_', icon: 'i-simple-icons-threads' },
  { label: 'RSS', to: '/rss.xml', icon: 'i-lucide-rss' }
]
</script>

<template>
  <footer class="mt-16 border-t border-[var(--rd-glass-border)] py-14">
    <div class="rd-container">
      <div class="mb-10 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 class="mb-1.5 text-2xl font-bold tracking-tight text-[var(--rd-text)] sm:text-3xl">
            Let’s build something worth shipping.
          </h2>
          <p class="text-sm text-[var(--rd-text-secondary)]">
            Open for select product engineering, consulting, and ambitious collaborations.
          </p>
        </div>
        <div class="flex flex-wrap gap-2.5">
          <a
            href="mailto:mail@rahuldhole.com"
            class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--rd-accent-ink)] transition hover:-translate-y-0.5 hover:opacity-90"
          >
            mail@rahuldhole.com
          </a>
          <a
            href="https://calendly.com/rahuldhole/rdv"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:-translate-y-0.5 hover:bg-[var(--rd-surface-hover)]"
          >
            Schedule a Call
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4"
            />
          </a>
        </div>
      </div>

      <div class="mb-8 grid grid-cols-2 gap-8 border-t border-[var(--rd-glass-border)] pt-8 text-sm sm:grid-cols-4">
        <div>
          <div class="mb-3 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
            Navigate
          </div>
          <ul class="space-y-2 text-[var(--rd-text-secondary)]">
            <li>
              <NuxtLink
                to="/"
                class="hover:text-[var(--rd-text)]"
              >Home</NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/projects"
                class="hover:text-[var(--rd-text)]"
              >Projects</NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/watch"
                class="hover:text-[var(--rd-text)]"
              >Watch</NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/blog"
                class="hover:text-[var(--rd-text)]"
              >Blog</NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/about"
                class="hover:text-[var(--rd-text)]"
              >About</NuxtLink>
            </li>
            <li>
              <a
                href="https://github.com/users/rahuldhole/projects/20"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >OSS Roadmap</a>
            </li>
          </ul>
        </div>
        <div>
          <div class="mb-3 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
            Featured
          </div>
          <ul class="space-y-2 text-[var(--rd-text-secondary)]">
            <li>
              <a
                href="https://neoncv.ai"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >NeonCV.ai</a>
            </li>
            <li>
              <a
                href="https://gathajewels.com"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >Gatha Jewels</a>
            </li>
            <li>
              <a
                href="https://karyasutra.rahuldhole.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >Karya Sutra</a>
            </li>
            <li>
              <a
                href="https://html-playground.rahuldhole.com"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >HTML Playground</a>
            </li>
            <li>
              <NuxtLink
                to="/projects#micro-apps"
                class="hover:text-[var(--rd-text)]"
              >Micro Apps</NuxtLink>
            </li>
            <li>
              <a
                href="https://marketplace.visualstudio.com/items?itemName=RahulDhole.untangled-html"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >Untangled HTML</a>
            </li>
            <li>
              <a
                href="https://prepajs.rahuldhole.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >PrepaJS</a>
            </li>
            <li>
              <a
                href="https://quizya.rahuldhole.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >Quizya</a>
            </li>
          </ul>
        </div>
        <div>
          <div class="mb-3 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
            Connect
          </div>
          <ul class="space-y-2 text-[var(--rd-text-secondary)]">
            <li>
              <a
                href="https://linkedin.com/in/dholerahul"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >LinkedIn</a>
            </li>
            <li>
              <a
                href="https://x.com/rahul_dhole_"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >X</a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/rahul_dhole_/"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >Instagram</a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/@rahuldhole-official"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >YouTube</a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/rahul_pulse_/"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[var(--rd-text)]"
              >Dance (@rahul_pulse_)</a>
            </li>
          </ul>
        </div>
        <div>
          <div class="mb-3 font-mono text-[10.5px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
            Legal
          </div>
          <ul class="space-y-2 text-[var(--rd-text-secondary)]">
            <li>
              <NuxtLink
                to="/privacy"
                class="hover:text-[var(--rd-text)]"
              >Privacy Policy</NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/terms"
                class="hover:text-[var(--rd-text)]"
              >Terms of Service</NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/contact"
                class="hover:text-[var(--rd-text)]"
              >Contact</NuxtLink>
            </li>
            <li>
              <a
                href="/rss.xml"
                target="_blank"
                class="hover:text-[var(--rd-text)]"
              >RSS Feed</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rd-glass-border)] pt-6 text-xs text-[var(--rd-text-tertiary)]">
        <span>© {{ new Date().getFullYear() }} Rahul Dhole · Paris, FR</span>
        <div class="flex flex-wrap items-center gap-1">
          <a
            v-for="social in socials"
            :key="social.label"
            :href="social.to"
            :target="social.to.startsWith('http') ? '_blank' : undefined"
            :rel="social.to.startsWith('http') ? 'noopener noreferrer' : undefined"
            :aria-label="social.label"
            class="grid size-8 place-items-center rounded-full text-[var(--rd-text-tertiary)] transition hover:bg-[var(--rd-pill-bg)] hover:text-[var(--rd-text)]"
          >
            <UIcon
              :name="social.icon"
              class="size-4"
            />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

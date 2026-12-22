<script setup lang="ts">
useSeoMeta({
  title: 'Contact Me | Rahul Dhole - Full-Stack Engineer',
  description: 'Get in touch with Rahul Dhole for business inquiries, collaborations, or freelance opportunities. Full-Stack Engineer based in Paris.',
  keywords: 'contact Rahul Dhole, hire full-stack engineer, freelance Ruby on Rails, hire Vue developer Paris'
})

const socials = [
  { icon: 'i-simple-icons-linkedin', title: 'LinkedIn', description: 'Let’s connect', to: 'https://linkedin.com/in/dholerahul' },
  { icon: 'i-simple-icons-github', title: 'GitHub', description: 'View my code', to: 'https://github.com/rahuldhole' },
  { icon: 'i-simple-icons-youtube', title: 'YouTube', description: '@rahuldhole-official', to: 'https://www.youtube.com/@rahuldhole-official' },
  { icon: 'i-simple-icons-instagram', title: 'Instagram', description: '@rahul_dhole_', to: 'https://www.instagram.com/rahul_dhole_/' },
  { icon: 'i-simple-icons-x', title: 'X', description: '@rahul_dhole_', to: 'https://x.com/rahul_dhole_' },
  { icon: 'i-simple-icons-facebook', title: 'Facebook', description: 'rahuldhole.official', to: 'https://www.facebook.com/rahuldhole.official' },
  { icon: 'i-simple-icons-tiktok', title: 'TikTok', description: '@rahul_dhole_', to: 'https://www.tiktok.com/@rahul_dhole_' },
  { icon: 'i-simple-icons-threads', title: 'Threads', description: '@rahul_dhole_', to: 'https://www.threads.com/@rahul_dhole_' }
]
</script>

<template>
  <section class="py-16 sm:py-20">
    <div class="rd-container max-w-4xl">
      <div class="mb-12 max-w-2xl">
        <div class="mb-3 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
          Contact · Paris, France
        </div>
        <h1 class="mb-4 text-4xl font-bold tracking-[-0.04em] text-[var(--rd-text)] sm:text-5xl">
          Get in Touch
        </h1>
        <p class="text-base leading-relaxed text-[var(--rd-text-secondary)]">
          I'm available for select freelance work, product engineering, and new opportunities. Reach out directly below or connect across platforms.
        </p>
      </div>

      <!-- Primary Actions -->
      <div class="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href="mailto:mail@rahuldhole.com"
          class="rd-glass group flex items-center justify-between gap-4 rounded-[24px] p-6 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
        >
          <div class="flex items-center gap-4">
            <div class="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--rd-accent)] text-[var(--rd-accent-ink)]">
              <UIcon
                name="i-lucide-mail"
                class="size-5"
              />
            </div>
            <div>
              <div class="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--rd-text-tertiary)] uppercase">Direct Email</div>
              <div class="text-base font-semibold text-[var(--rd-text)]">mail@rahuldhole.com</div>
            </div>
          </div>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-4 text-[var(--rd-text-tertiary)] transition group-hover:text-[var(--rd-text)]"
          />
        </a>

        <a
          href="https://calendly.com/rahuldhole/rdv"
          target="_blank"
          rel="noopener noreferrer"
          class="rd-glass group flex items-center justify-between gap-4 rounded-[24px] p-6 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
        >
          <div class="flex items-center gap-4">
            <div class="grid size-12 shrink-0 place-items-center rounded-2xl border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)]">
              <UIcon
                name="i-lucide-calendar"
                class="size-5"
              />
            </div>
            <div>
              <div class="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--rd-text-tertiary)] uppercase">Meeting</div>
              <div class="text-base font-semibold text-[var(--rd-text)]">Schedule a Call</div>
            </div>
          </div>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-4 text-[var(--rd-text-tertiary)] transition group-hover:text-[var(--rd-text)]"
          />
        </a>
      </div>

      <!-- Social Channels -->
      <div class="mb-4 font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
        Elsewhere Online
      </div>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <a
          v-for="item in socials"
          :key="item.title"
          :href="item.to"
          target="_blank"
          rel="noopener noreferrer"
          class="rd-glass group flex items-center gap-3 rounded-[18px] p-4 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
        >
          <div class="grid size-9 shrink-0 place-items-center rounded-xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)]">
            <UIcon
              :name="item.icon"
              class="size-4"
            />
          </div>
          <div class="min-w-0 flex-1">
            <div class="truncate text-sm font-semibold text-[var(--rd-text)]">{{ item.title }}</div>
            <div class="truncate text-xs text-[var(--rd-text-tertiary)]">{{ item.description }}</div>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

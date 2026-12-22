<script setup lang="ts">
const { data: page } = await useAsyncData('about', () => {
  return queryCollection('about').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description,
  keywords: page.value?.seo?.keywords as string | undefined
})
</script>

<template>
  <section
    v-if="page"
    class="py-16 sm:py-20"
  >
    <div class="rd-container max-w-4xl">
      <div class="mb-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div class="max-w-2xl">
          <div class="mb-3 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
            About · Paris, France
          </div>
          <h1 class="mb-3 text-4xl font-bold tracking-[-0.04em] text-[var(--rd-text)] sm:text-5xl">
            {{ page.title }}
          </h1>
          <p class="text-base leading-relaxed text-[var(--rd-text-secondary)]">
            {{ page.description }}
          </p>
        </div>
        <img
          src="/profile.png"
          alt="Rahul Dhole"
          class="size-28 shrink-0 rounded-full border-2 border-[var(--rd-glass-border-strong)] object-cover shadow-xl sm:size-32"
        >
      </div>

      <div class="rd-glass prose prose-zinc dark:prose-invert max-w-none rounded-[28px] p-6 sm:p-10">
        <MDC
          :value="page.content"
          unwrap="p"
        />
      </div>

      <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div class="rd-glass flex flex-col justify-between gap-4 rounded-[24px] p-6">
          <div>
            <div class="mb-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
              Hardware Lab
            </div>
            <h2 class="mb-2 text-lg font-bold tracking-tight text-[var(--rd-text)]">
              1U Dell PowerEdge R630
            </h2>
            <p class="text-sm leading-relaxed text-[var(--rd-text-secondary)]">
              Running self-hosted services, Proxmox GPU passthrough, Tesla T4 power tuning, and local LLM experiments.
            </p>
          </div>
          <NuxtLink
            to="/blog/adding-nvidia-gpu-to-dell-r630-poweredge"
            class="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
          >
            Read Homelab Logs
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5"
            />
          </NuxtLink>
        </div>

        <div
          class="rd-glass flex flex-col justify-between gap-4 rounded-[24px] p-6"
          style="background: radial-gradient(circle at 85% 15%, rgba(236,72,153,0.13), transparent 55%), radial-gradient(circle at 10% 90%, rgba(168,85,247,0.11), transparent 55%), var(--rd-glass-bg)"
        >
          <div>
            <div class="mb-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
              Off-Duty · Movement
            </div>
            <h2 class="mb-2 text-lg font-bold tracking-tight text-[var(--rd-text)]">
              Beyond the Keyboard
            </h2>
            <p class="text-sm leading-relaxed text-[var(--rd-text-secondary)]">
              Outside engineering and visual essays, I share dance reels on a separate page—keeping the personal side distinct from the work.
            </p>
          </div>
          <a
            href="https://www.instagram.com/rahul_pulse_/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
          >
            @rahul_pulse_
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

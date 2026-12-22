<script setup lang="ts">
import { VIDEO_CATEGORIES, VIDEO_ESSAYS, type VideoCategory, type VideoEssay } from '~/data/videos'

const route = useRoute()
const router = useRouter()

useSeoMeta({
  title: '60-Second Visual Essays',
  ogTitle: '60-Second Visual Essays | Rahul Dhole',
  description: 'Curated short-form visual essays by Rahul Dhole on AI, philosophy, science myths, technology evolution, and shipped software products.',
  ogDescription: 'Curated short-form visual essays by Rahul Dhole on AI, philosophy, science myths, technology evolution, and shipped software products.',
  keywords: 'Rahul Dhole videos, AI endgame short, philosophy reels, science myths shorts, visual essays, Karya Sutra'
})

defineOgImageComponent('Saas')

const initialCat = VIDEO_CATEGORIES.includes(route.query.cat as VideoCategory)
  ? (route.query.cat as VideoCategory)
  : 'All'

const selectedCat = ref<VideoCategory>(initialCat)
const activeVideo = ref<VideoEssay | null>(
  VIDEO_ESSAYS.find(v => v.id === route.query.v) || null
)

watch(selectedCat, (cat) => {
  const query = { ...route.query }
  if (cat === 'All') delete query.cat
  else query.cat = cat
  router.replace({ query })
})

watch(activeVideo, (video) => {
  const query = { ...route.query }
  if (video) query.v = video.id
  else delete query.v
  router.replace({ query })
})

const filteredVideos = computed(() => {
  if (selectedCat.value === 'All') return VIDEO_ESSAYS
  return VIDEO_ESSAYS.filter(v => v.cat === selectedCat.value)
})
</script>

<template>
  <section class="py-16 sm:py-20">
    <div class="rd-container">
      <div class="mb-10 max-w-2xl">
        <div class="mb-3 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
          Visual Essays · Reels &amp; Shorts
        </div>
        <h1 class="mb-4 text-4xl font-bold tracking-[-0.04em] text-[var(--rd-text)] sm:text-5xl">
          60-Second Visual Essays
        </h1>
        <p class="text-base leading-relaxed text-[var(--rd-text-secondary)]">
          Curated, non-duplicate explainers on AI, philosophy, science myths, evolution, and products. Plays lazily via privacy-enhanced YouTube embeds with direct Instagram links—zero bloated iframes on load.
        </p>
      </div>

      <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div class="rd-scrollbar-none max-w-full overflow-x-auto">
          <div class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-seg-bg)] p-1 whitespace-nowrap">
            <button
              v-for="cat in VIDEO_CATEGORIES"
              :key="cat"
              type="button"
              class="rounded-full px-3.5 py-1.5 text-xs font-medium transition"
              :class="selectedCat === cat
                ? 'bg-[var(--rd-seg-active)] font-semibold text-[var(--rd-text)] shadow-sm'
                : 'text-[var(--rd-text-secondary)] hover:text-[var(--rd-text)]'"
              @click="selectedCat = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>
        <span class="font-mono text-xs text-[var(--rd-text-tertiary)]">
          {{ filteredVideos.length }} {{ filteredVideos.length === 1 ? 'essay' : 'essays' }}
        </span>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <button
          v-for="video in filteredVideos"
          :key="video.id"
          type="button"
          class="group relative flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 p-4 text-left text-white transition duration-300 hover:-translate-y-1 hover:border-white/35 hover:shadow-2xl"
          @click="activeVideo = video"
        >
          <div
            class="absolute inset-0 z-0 transition duration-500 group-hover:scale-105"
            :style="{ background: video.gradient }"
          />
          <div class="pointer-events-none absolute top-[18%] -right-3 z-0 text-[88px] leading-none font-extrabold tracking-tighter opacity-15">
            {{ video.glyph }}
          </div>
          <div class="absolute inset-0 z-[1]" style="background: linear-gradient(180deg, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.08) 42%, rgba(0,0,0,0.82) 100%)" />

          <div class="relative z-[2] flex items-center justify-between gap-2">
            <span class="rounded-full border border-white/20 bg-zinc-950/45 px-2 py-1 font-mono text-[9.5px] font-semibold tracking-wider uppercase backdrop-blur-md">
              {{ video.cat }}
            </span>
            <span class="grid size-8 place-items-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white group-hover:text-zinc-950">
              <UIcon name="i-lucide-play" class="size-3.5 fill-current" />
            </span>
          </div>

          <div class="relative z-[2]">
            <h2 class="mb-1.5 text-[15.5px] leading-snug font-bold tracking-tight">
              {{ video.title }}
            </h2>
            <p class="mb-2.5 text-[11.5px] leading-relaxed text-white/75">
              {{ video.hook }}
            </p>
            <div class="flex items-center justify-between font-mono text-[10px] text-white/75">
              <span>{{ video.ytId ? 'YouTube · IG' : 'IG Reel' }}</span>
              <span v-if="video.companionLabel" class="rounded-full bg-white/15 px-2 py-0.5 font-semibold text-white">
                {{ video.companionType === 'essay' ? 'Essay' : 'App' }}
              </span>
              <span v-else>60s</span>
            </div>
          </div>
        </button>
      </div>

      <div class="rd-glass mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
        <div>
          <h2 class="text-base font-semibold text-[var(--rd-text)]">Want more?</h2>
          <p class="text-sm text-[var(--rd-text-secondary)]">Follow along on YouTube Shorts and Instagram Reels for new explainers.</p>
        </div>
        <div class="flex flex-wrap gap-2.5">
          <a
            href="https://www.youtube.com/@rahuldhole-official"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-4 py-2 text-xs font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
          >
            <UIcon name="i-simple-icons-youtube" class="size-3.5" />
            YouTube Shorts
          </a>
          <a
            href="https://www.instagram.com/rahul_dhole_/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-4 py-2 text-xs font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
          >
            <UIcon name="i-simple-icons-instagram" class="size-3.5" />
            Instagram Reels
          </a>
        </div>
      </div>
    </div>

    <VideoTheaterModal :video="activeVideo" @close="activeVideo = null" />
  </section>
</template>

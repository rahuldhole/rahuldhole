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

const selectedCat = ref<VideoCategory>('All')
const activeVideo = ref<VideoEssay | null>(null)

function syncFromQuery() {
  const catParam = route.query.cat as VideoCategory
  selectedCat.value = VIDEO_CATEGORIES.includes(catParam) ? catParam : 'All'

  const videoParam = typeof route.query.v === 'string' ? route.query.v : null
  activeVideo.value = videoParam ? (VIDEO_ESSAYS.find(v => v.id === videoParam) || null) : null
}

onMounted(() => {
  syncFromQuery()
})

watch(() => route.query, () => {
  syncFromQuery()
})

watch(selectedCat, (cat) => {
  const currentCat = typeof route.query.cat === 'string' ? route.query.cat : 'All'
  if (cat === currentCat) return
  const query = { ...route.query }
  if (cat === 'All') delete query.cat
  else query.cat = cat
  router.replace({ query })
})

watch(activeVideo, (video) => {
  const currentV = typeof route.query.v === 'string' ? route.query.v : null
  const nextV = video ? video.id : null
  if (nextV === currentV) return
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
        <VideoEssayCard
          v-for="video in filteredVideos"
          :key="video.id"
          :video="video"
          heading-tag="h2"
          class="w-full"
          @select="activeVideo = $event"
        />
      </div>

      <div class="rd-glass mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
        <div>
          <h2 class="text-base font-semibold text-[var(--rd-text)]">
            Want more?
          </h2>
          <p class="text-sm text-[var(--rd-text-secondary)]">
            Follow along on YouTube Shorts and Instagram Reels for new explainers.
          </p>
        </div>
        <div class="flex flex-wrap gap-2.5">
          <a
            href="https://www.youtube.com/@rahuldhole-official"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-4 py-2 text-xs font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
          >
            <UIcon
              name="i-simple-icons-youtube"
              class="size-3.5"
            />
            YouTube Shorts
          </a>
          <a
            href="https://www.instagram.com/rahul_dhole_/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-4 py-2 text-xs font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
          >
            <UIcon
              name="i-simple-icons-instagram"
              class="size-3.5"
            />
            Instagram Reels
          </a>
        </div>
      </div>
    </div>

    <VideoTheaterModal
      :video="activeVideo"
      @close="activeVideo = null"
    />
  </section>
</template>

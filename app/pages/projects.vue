<script setup lang="ts">
import {
  getCompanionVideoForProject,
  getFlagshipStudyByTitle,
  type FlagshipCaseStudy,
  type VideoEssay
} from '~/data/videos'

const route = useRoute()
const router = useRouter()

const { data: page } = await useAsyncData('projects-page', () => {
  return queryCollection('projectsPage').path('/projects').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: projects } = await useAsyncData('projects', () => {
  return queryCollection('projects').all()
})

const PROJECT_FILTERS = ['All', 'Flagships', 'Active Tools', 'More Builds', 'Micro Apps'] as const
type ProjectFilter = typeof PROJECT_FILTERS[number]

function isSpotlightProject(title: string) {
  const lower = title.toLowerCase()
  return lower.includes('karya sutra') || lower.includes('html playground')
}

const initialFilter = PROJECT_FILTERS.includes(route.query.filter as ProjectFilter)
  ? (route.query.filter as ProjectFilter)
  : 'All'

const selectedFilter = ref<ProjectFilter>(initialFilter)

watch(selectedFilter, (filter) => {
  const query = { ...route.query }
  if (filter === 'All') delete query.filter
  else query.filter = filter
  router.replace({ query })
})

const sortedProjects = computed(() => {
  return [...(projects.value || [])].sort((a, b) => (a.rank || 99) - (b.rank || 99))
})

const flagshipGroups = computed(() => {
  const categories = ['Commercial Products', 'Client Projects']
  return categories.map(cat => ({
    name: cat,
    items: sortedProjects.value
      .filter(p => p.category === cat)
      .map(p => ({
        ...p,
        study: getFlagshipStudyByTitle(p.title)
      }))
  })).filter(g => g.items.length > 0)
})

const spotlightProjects = computed(() => {
  return sortedProjects.value
    .filter(p => isSpotlightProject(p.title))
    .sort((a, b) => {
      const aKarya = a.title.toLowerCase().includes('karya sutra') ? 0 : 1
      const bKarya = b.title.toLowerCase().includes('karya sutra') ? 0 : 1
      return aKarya - bKarya
    })
})

const activeTools = computed(() => {
  return sortedProjects.value.filter(p => p.category === 'Actively Maintained' && !isSpotlightProject(p.title))
})

const moreBuildsProjects = computed(() => {
  return sortedProjects.value.filter(
    p => (p.category === 'Maintenance Mode' || p.category === 'Archived') && !isSpotlightProject(p.title)
  )
})

const showFlagships = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Flagships')
const showSpotlight = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Flagships')
const showActiveTools = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Active Tools')
const showMicroApps = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Micro Apps')
const showMoreBuilds = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'More Builds')

const visibleCountLabel = computed(() => {
  if (selectedFilter.value === 'Flagships') {
    const count = flagshipGroups.value.reduce((acc, g) => acc + g.items.length, 0) + spotlightProjects.value.length
    return `${count} featured builds`
  }
  if (selectedFilter.value === 'Active Tools') {
    const count = activeTools.value.length
    return `${count} active ${count === 1 ? 'tool' : 'tools'}`
  }
  if (selectedFilter.value === 'Micro Apps') {
    return 'Live from gist.rahuldhole.com'
  }
  if (selectedFilter.value === 'More Builds') {
    const count = moreBuildsProjects.value.length
    return `${count} stable & classic builds`
  }
  return `${sortedProjects.value.length} projects + micro apps`
})

const activeStudy = ref<FlagshipCaseStudy | null>(null)
const activeVideo = ref<VideoEssay | null>(null)

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description,
  keywords: page.value?.seo?.keywords as string | undefined
})

defineOgImageComponent('Saas')
</script>

<template>
  <section
    v-if="page"
    class="py-16 sm:py-20"
  >
    <div class="rd-container">
      <div class="mb-10 max-w-3xl">
        <div class="mb-3 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
          Selected Work · Portfolio
        </div>
        <h1 class="mb-4 text-4xl font-bold tracking-[-0.04em] text-[var(--rd-text)] sm:text-5xl">
          {{ page.title }}
        </h1>
        <p class="mb-7 max-w-2xl text-base leading-relaxed text-[var(--rd-text-secondary)]">
          {{ page.description }}
        </p>
        <div class="flex flex-wrap gap-3">
          <a
            href="mailto:mail@rahuldhole.com"
            class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--rd-accent-ink)] transition hover:-translate-y-0.5 hover:opacity-90"
          >
            Get in touch
          </a>
          <a
            href="https://github.com/rahuldhole"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:-translate-y-0.5 hover:bg-[var(--rd-surface-hover)]"
          >
            View on GitHub
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4"
            />
          </a>
        </div>
      </div>

      <!-- Segmented Filter Bar -->
      <div class="mb-12 flex flex-wrap items-center justify-between gap-4">
        <div class="rd-scrollbar-none max-w-full overflow-x-auto">
          <div class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-seg-bg)] p-1 whitespace-nowrap">
            <button
              v-for="filter in PROJECT_FILTERS"
              :key="filter"
              type="button"
              class="rounded-full px-3.5 py-1.5 text-xs font-medium transition"
              :class="selectedFilter === filter
                ? 'bg-[var(--rd-seg-active)] font-semibold text-[var(--rd-text)] shadow-sm'
                : 'text-[var(--rd-text-secondary)] hover:text-[var(--rd-text)]'"
              @click="selectedFilter = filter"
            >
              {{ filter }}
            </button>
          </div>
        </div>
        <span class="font-mono text-xs text-[var(--rd-text-tertiary)]">
          {{ visibleCountLabel }}
        </span>
      </div>

      <div
        v-if="projects"
        class="flex flex-col gap-16 sm:gap-20"
      >
        <!-- Flagships: Commercial Products & Client Projects -->
        <template v-if="showFlagships && flagshipGroups.length > 0">
          <div
            v-for="group in flagshipGroups"
            :key="group.name"
            class="flex flex-col gap-6"
          >
            <div class="flex items-center gap-4">
              <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
                {{ group.name }}
              </h2>
              <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
            </div>

            <div class="grid grid-cols-1 gap-5">
              <article
                v-for="project in group.items"
                :key="project.title"
                class="rd-glass group grid grid-cols-1 gap-6 overflow-hidden rounded-[28px] p-6 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-stretch lg:gap-8"
              >
                <div class="flex flex-col justify-center">
                  <div class="mb-4 flex items-center gap-3.5">
                    <img
                      v-if="project.image"
                      :src="project.image"
                      :alt="`${project.title} logo`"
                      class="h-10 w-auto max-w-[140px] object-contain"
                    >
                    <h3 class="text-2xl font-bold tracking-tight text-[var(--rd-text)] sm:text-4xl">
                      {{ project.title }}
                    </h3>
                  </div>

                  <p class="mb-5 text-[15px] leading-relaxed text-[var(--rd-text-secondary)]">
                    {{ project.study?.description || project.description }}
                  </p>

                  <div class="mb-6 flex flex-wrap gap-2">
                    <span
                      v-for="tag in project.tags?.filter(Boolean).slice(0, 4)"
                      :key="tag"
                      class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-3 py-1 text-xs font-medium text-[var(--rd-text-secondary)]"
                    >
                      {{ tag }}
                    </span>
                  </div>

                  <div class="flex flex-wrap items-center gap-3">
                    <a
                      :href="project.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
                    >
                      Visit Product
                      <UIcon
                        name="i-lucide-arrow-up-right"
                        class="size-4"
                      />
                    </a>

                    <button
                      v-if="project.study"
                      type="button"
                      class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
                      @click="activeStudy = project.study"
                    >
                      Case Study
                      <UIcon
                        name="i-lucide-arrow-right"
                        class="size-4"
                      />
                    </button>

                    <a
                      v-if="project.study?.socialUrl"
                      :href="project.study.socialUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border)] px-3.5 py-2 text-xs font-medium text-[var(--rd-text-secondary)] transition hover:border-[var(--rd-glass-border-strong)] hover:text-[var(--rd-text)]"
                    >
                      <UIcon
                        name="i-simple-icons-instagram"
                        class="size-3.5"
                      />
                      {{ project.study.socialLabel }}
                    </a>
                  </div>
                </div>

                <!-- Right-hand Showcase Panel -->
                <div
                  class="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 p-5 text-white shadow-lg"
                  :style="project.study?.bannerStyle || 'background: linear-gradient(135deg, #111827 0%, #1f2937 100%)'"
                >
                  <div class="mb-5 flex items-center justify-between gap-3">
                    <img
                      v-if="project.study?.logo || project.image"
                      :src="project.study?.logo || project.image"
                      :alt="`${project.title} emblem`"
                      class="h-7 w-auto max-w-[120px] object-contain"
                    >
                    <span class="rounded-full border border-white/25 bg-black/30 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
                      {{ group.name === 'Commercial Products' ? 'Founder' : 'Client' }}
                    </span>
                  </div>

                  <div>
                    <div class="mb-3 text-lg leading-snug font-bold tracking-tight">
                      {{ project.study?.subtitle || project.title }}
                    </div>
                    <ul
                      v-if="project.study?.highlights?.length"
                      class="space-y-2 text-[12px] leading-relaxed text-white/85"
                    >
                      <li
                        v-for="item in project.study.highlights.slice(0, 3)"
                        :key="item"
                        class="flex items-start gap-2"
                      >
                        <span class="mt-0.5 font-mono text-white/60">→</span>
                        <span>{{ item }}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </template>

        <!-- Spotlight Builds: Promoted Second to Flagships -->
        <div
          v-if="showSpotlight && spotlightProjects.length > 0"
          class="flex flex-col gap-6"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Featured Builds
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <article
              v-for="project in spotlightProjects"
              :key="project.title"
              class="rd-glass group flex flex-col overflow-hidden rounded-[24px] p-5 transition hover:-translate-y-1 hover:border-[var(--rd-glass-border-strong)] sm:p-6"
            >
              <a
                v-if="project.imageComponent || project.image"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="relative mb-5 block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)]"
              >
                <ProjectImageComponent
                  v-if="project.imageComponent"
                  :image-component="project.imageComponent"
                  :fallback-title="project.title"
                  :fallback-description="project.description"
                  class="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  v-else-if="project.image"
                  class="flex size-full flex-col items-center justify-center gap-3 p-6 text-white transition-transform duration-500 group-hover:scale-105"
                  style="background: linear-gradient(145deg, #052e16 0%, #065f46 55%, #10b981 100%)"
                >
                  <img
                    :src="project.image"
                    :alt="`${project.title} icon`"
                    class="size-14 rounded-2xl border border-white/20 bg-white/10 p-2 object-contain shadow-lg backdrop-blur-md"
                  >
                  <span class="font-mono text-xs font-semibold tracking-wide text-white/85">
                    karyasutra.rahuldhole.com
                  </span>
                </div>
              </a>

              <div class="flex flex-1 flex-col">
                <div class="mb-2 flex items-center justify-between gap-2">
                  <h3 class="text-xl font-bold tracking-tight text-[var(--rd-text)] sm:text-2xl">
                    {{ project.title }}
                  </h3>
                  <span class="shrink-0 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--rd-text-secondary)] uppercase">
                    Featured
                  </span>
                </div>

                <p class="mb-5 flex-1 text-sm leading-relaxed text-[var(--rd-text-secondary)]">
                  {{ project.description }}
                </p>

                <div class="mb-5 flex flex-wrap gap-1.5">
                  <span
                    v-for="tag in project.tags?.filter(Boolean).slice(0, 3)"
                    :key="tag"
                    class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--rd-text-secondary)]"
                  >
                    {{ tag }}
                  </span>
                </div>

                <div class="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rd-glass-border)] pt-4">
                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 rounded-full bg-[var(--rd-accent)] px-4 py-2 text-xs font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
                  >
                    Open App
                    <UIcon
                      name="i-lucide-arrow-up-right"
                      class="size-3.5"
                    />
                  </a>

                  <button
                    v-if="getCompanionVideoForProject(project.title)"
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
                    @click="activeVideo = getCompanionVideoForProject(project.title)"
                  >
                    <UIcon
                      name="i-lucide-play"
                      class="size-3.5 fill-current"
                    />
                    Watch Reel
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Actively Maintained Tools -->
        <div
          v-if="showActiveTools && activeTools.length > 0"
          class="flex flex-col gap-6"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Actively Maintained
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="project in activeTools"
              :key="project.title"
              class="rd-glass group flex flex-col overflow-hidden rounded-[22px] p-4 transition hover:-translate-y-1 hover:border-[var(--rd-glass-border-strong)]"
            >
              <a
                v-if="project.imageComponent || project.image"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="relative mb-4 block aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)]"
              >
                <ProjectImageComponent
                  v-if="project.imageComponent"
                  :image-component="project.imageComponent"
                  :fallback-title="project.title"
                  :fallback-description="project.description"
                  class="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  v-else-if="project.image"
                  :src="project.image"
                  :alt="project.title"
                  class="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                >
              </a>

              <div class="flex flex-1 flex-col px-1 pb-1">
                <div class="mb-2 flex items-start justify-between gap-2">
                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-lg font-bold tracking-tight text-[var(--rd-text)] transition hover:underline"
                  >
                    {{ project.title }}
                  </a>
                  <UIcon
                    v-if="project.pinned"
                    name="i-lucide-pin"
                    class="mt-1 size-4 shrink-0 text-[var(--rd-text-tertiary)]"
                  />
                </div>

                <p class="mb-5 flex-1 text-[13.5px] leading-relaxed text-[var(--rd-text-secondary)]">
                  {{ project.description }}
                </p>

                <div class="mt-auto flex items-center justify-between gap-2 border-t border-[var(--rd-glass-border)] pt-3">
                  <div class="flex flex-wrap gap-1.5">
                    <span
                      v-for="tag in project.tags?.filter(Boolean).slice(0, 2)"
                      :key="tag"
                      class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--rd-text-secondary)]"
                    >
                      {{ tag }}
                    </span>
                  </div>

                  <button
                    v-if="getCompanionVideoForProject(project.title)"
                    type="button"
                    class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
                    @click="activeVideo = getCompanionVideoForProject(project.title)"
                  >
                    <UIcon
                      name="i-lucide-play"
                      class="size-3 fill-current"
                    />
                    Watch Reel
                  </button>
                  <a
                    v-else
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-medium text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
                  >
                    Visit <UIcon
                      name="i-lucide-arrow-up-right"
                      class="size-3.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Building Next · Open Source -->
        <div
          v-if="showActiveTools"
          class="flex flex-col gap-5"
        >
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex flex-1 items-center gap-4">
              <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
                Building Next · Open Source
              </h2>
              <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
            </div>
            <a
              href="https://github.com/users/rahuldhole/projects/20"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
            >
              <UIcon
                name="i-simple-icons-github"
                class="size-3.5"
              />
              OSS Roadmap &amp; Feature Requests
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-3.5 text-[var(--rd-text-tertiary)]"
              />
            </a>
          </div>

          <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
            <a
              href="https://github.com/rahuldhole/usp"
              target="_blank"
              rel="noopener noreferrer"
              class="rd-glass group flex items-start gap-4 rounded-[20px] p-4 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-5"
            >
              <div class="grid size-11 shrink-0 place-items-center rounded-[12px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text-tertiary)]">
                <UIcon
                  name="i-lucide-hammer"
                  class="size-4.5"
                />
              </div>
              <div class="min-w-0 flex-1">
                <div class="mb-1 flex items-center justify-between gap-2">
                  <h3 class="truncate text-[15px] font-semibold tracking-tight text-[var(--rd-text)]">
                    Unified State Protocol (USP)
                  </h3>
                  <span class="shrink-0 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--rd-text-tertiary)] uppercase">
                    In Progress
                  </span>
                </div>
                <p class="mb-2 text-[13px] leading-relaxed text-[var(--rd-text-secondary)]">
                  Language-agnostic real-time bi-directional state sync protocol powered by a Rust/WASM CRDT &amp; HLC engine.
                </p>
                <div class="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--rd-text-tertiary)]">
                  <span>Rust · WASM · Distributed Systems</span>
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-3.5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--rd-text)]"
                  />
                </div>
              </div>
            </a>

            <a
              href="https://github.com/rahuldhole/vsa"
              target="_blank"
              rel="noopener noreferrer"
              class="rd-glass group flex items-start gap-4 rounded-[20px] p-4 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-5"
            >
              <div class="grid size-11 shrink-0 place-items-center rounded-[12px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text-tertiary)]">
                <UIcon
                  name="i-lucide-hammer"
                  class="size-4.5"
                />
              </div>
              <div class="min-w-0 flex-1">
                <div class="mb-1 flex items-center justify-between gap-2">
                  <h3 class="truncate text-[15px] font-semibold tracking-tight text-[var(--rd-text)]">
                    Vue Server Actions (VSA)
                  </h3>
                  <span class="shrink-0 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--rd-text-tertiary)] uppercase">
                    In Progress
                  </span>
                </div>
                <p class="mb-2 text-[13px] leading-relaxed text-[var(--rd-text-secondary)]">
                  Experimental Vue &amp; Nuxt plugin for &lt;script server&gt; blocks that compiles server exports into reactive RPC actions.
                </p>
                <div class="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--rd-text-tertiary)]">
                  <span>TypeScript · Vue · Nuxt</span>
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-3.5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--rd-text)]"
                  />
                </div>
              </div>
            </a>
          </div>
        </div>

        <!-- More Builds & Utilities (Compact Quieter Index) -->
        <div
          v-if="showMoreBuilds && moreBuildsProjects.length > 0"
          class="flex flex-col gap-5"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              More Builds &amp; Utilities
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
            <a
              v-for="project in moreBuildsProjects"
              :key="project.title"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="rd-glass group flex items-start gap-4 rounded-[20px] p-4 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-5"
            >
              <div
                v-if="project.image"
                class="grid size-11 shrink-0 place-items-center overflow-hidden rounded-[12px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] p-1.5"
              >
                <img
                  :src="project.image"
                  :alt="`${project.title} logo`"
                  class="size-full object-contain"
                >
              </div>
              <div
                v-else
                class="grid size-11 shrink-0 place-items-center rounded-[12px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text-tertiary)]"
              >
                <UIcon
                  name="i-lucide-box"
                  class="size-4.5"
                />
              </div>

              <div class="min-w-0 flex-1">
                <div class="mb-1 flex items-center justify-between gap-2">
                  <h3 class="truncate text-[15px] font-semibold tracking-tight text-[var(--rd-text)]">
                    {{ project.title }}
                  </h3>
                  <span class="shrink-0 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--rd-text-tertiary)] uppercase">
                    {{ project.category === 'Maintenance Mode' ? 'Stable' : 'Classic' }}
                  </span>
                </div>
                <p class="mb-2 line-clamp-2 text-[13px] leading-relaxed text-[var(--rd-text-secondary)]">
                  {{ project.description }}
                </p>
                <div class="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--rd-text-tertiary)]">
                  <span class="truncate">{{ project.tags?.filter(Boolean).slice(0, 3).join(' · ') }}</span>
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-3.5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--rd-text)]"
                  />
                </div>
              </div>
            </a>
          </div>
        </div>

        <!-- Gist Micro Apps ("Software Reels") -->
        <div v-if="showMicroApps">
          <Gist />
        </div>
      </div>
    </div>

    <ProjectCaseSheet
      :study="activeStudy"
      @close="activeStudy = null"
    />
    <VideoTheaterModal
      :video="activeVideo"
      @close="activeVideo = null"
    />
  </section>
</template>

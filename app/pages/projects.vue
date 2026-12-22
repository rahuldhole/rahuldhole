<script setup lang="ts">
import {
  DEV_PLUGIN_ORDER,
  FLAGSHIP_ROW_ORDER,
  FRIENDS_ORDER,
  LEARNING_INFRA_ORDER,
  RD_PROJECTS
} from '~/data/projects'
import {
  FLAGSHIP_STUDIES,
  getCompanionVideoForProject,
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

const PROJECT_FILTERS = ['All', 'Flagships', 'R&D', 'Client', 'Dev Tools', 'Micro Apps'] as const
type ProjectFilter = typeof PROJECT_FILTERS[number]

const selectedFilter = ref<ProjectFilter>('All')

function syncFilterFromQuery() {
  const filterParam = route.query.filter as ProjectFilter
  selectedFilter.value = PROJECT_FILTERS.includes(filterParam) ? filterParam : 'All'
}

onMounted(() => {
  syncFilterFromQuery()
})

watch(() => route.query.filter, () => {
  syncFilterFromQuery()
})

watch(selectedFilter, (filter) => {
  const currentFilter = typeof route.query.filter === 'string' ? route.query.filter : 'All'
  if (filter === currentFilter) return
  const query = { ...route.query }
  if (filter === 'All') delete query.filter
  else query.filter = filter
  router.replace({ query })
})

const allProjects = computed(() => projects.value || [])

function findProject(match: string) {
  const needle = match.toLowerCase()
  return allProjects.value.find(p => p.title.toLowerCase().includes(needle))
}

const neoncvProject = computed(() => {
  const p = findProject('neoncv')
  return p ? { ...p, study: FLAGSHIP_STUDIES.neoncv } : null
})

const gathaProject = computed(() => {
  const p = findProject('gatha')
  return p ? { ...p, study: FLAGSHIP_STUDIES.gatha } : null
})

const flagshipRowProjects = computed(() => {
  return FLAGSHIP_ROW_ORDER
    .map(key => findProject(key))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})

const learningAndInfraProjects = computed(() => {
  return LEARNING_INFRA_ORDER
    .map((item) => {
      const project = findProject(item.match)
      if (!project) return null
      return {
        ...project,
        eyebrow: item.eyebrow,
        fallbackIcon: item.icon
      }
    })
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})

const devPluginProjects = computed(() => {
  return DEV_PLUGIN_ORDER
    .map(key => findProject(key))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})

const friendProjects = computed(() => {
  return FRIENDS_ORDER
    .map(key => findProject(key))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})

function getPluginIcon(title: string) {
  const t = title.toLowerCase()
  if (t.includes('openapi')) return 'i-lucide-braces'
  if (t.includes('untangled') || t.includes('html')) return 'i-lucide-code-2'
  if (t.includes('menuonboard')) return 'i-lucide-list-tree'
  if (t.includes('shipguard')) return 'i-lucide-shield-check'
  if (t.includes('context bar')) return 'i-lucide-panel-top'
  if (t.includes('xenv')) return 'i-lucide-terminal'
  return 'i-lucide-box'
}

const showFlagships = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Flagships')
const showRd = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'R&D')
const showClient = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Client')
const showLearningAndInfra = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Dev Tools')
const showDevPlugins = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Dev Tools')
const showMicroApps = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Micro Apps')
const showFriends = computed(() => selectedFilter.value === 'All' || selectedFilter.value === 'Dev Tools')

const visibleCountLabel = computed(() => {
  if (selectedFilter.value === 'Flagships') {
    const count = (neoncvProject.value ? 1 : 0) + flagshipRowProjects.value.length
    return `${count} flagship builds`
  }
  if (selectedFilter.value === 'R&D') {
    return `${RD_PROJECTS.length} R&D projects`
  }
  if (selectedFilter.value === 'Client') {
    return `${gathaProject.value ? 1 : 0} client project`
  }
  if (selectedFilter.value === 'Dev Tools') {
    const count = learningAndInfraProjects.value.length + devPluginProjects.value.length + friendProjects.value.length
    return `${count} tools, plugins & builds`
  }
  if (selectedFilter.value === 'Micro Apps') {
    return 'Live from gist.rahuldhole.com'
  }
  return `${allProjects.value.length + RD_PROJECTS.length} projects + micro apps`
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
          <a
            href="https://github.com/users/rahuldhole/projects/20"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:-translate-y-0.5 hover:bg-[var(--rd-surface-hover)]"
          >
            <UIcon
              name="i-simple-icons-github"
              class="size-3.5"
            />
            OSS Roadmap
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5 text-[var(--rd-text-tertiary)]"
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
        <!-- Tier 1 · Flagships -->
        <div
          v-if="showFlagships && (neoncvProject || flagshipRowProjects.length > 0)"
          class="flex flex-col gap-6"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Flagships
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <!-- Lead Hero Card: NeonCV.ai -->
          <article
            v-if="neoncvProject"
            class="rd-glass group grid grid-cols-1 gap-6 overflow-hidden rounded-[28px] p-6 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-stretch lg:gap-8"
          >
            <div class="flex flex-col justify-center">
              <div class="mb-4 flex items-center gap-3.5">
                <img
                  v-if="neoncvProject.image"
                  :src="neoncvProject.image"
                  :alt="`${neoncvProject.title} logo`"
                  class="h-10 w-auto max-w-[140px] rounded-xl border border-white/10 bg-zinc-950/90 object-contain px-2.5 py-1.5"
                >
                <h3 class="text-2xl font-bold tracking-tight text-[var(--rd-text)] sm:text-4xl">
                  {{ neoncvProject.title }}
                </h3>
              </div>

              <p class="mb-5 text-[15px] leading-relaxed text-[var(--rd-text-secondary)]">
                {{ neoncvProject.study?.description || neoncvProject.description }}
              </p>

              <div class="mb-6 flex flex-wrap gap-2">
                <span
                  v-for="tag in neoncvProject.tags?.filter(Boolean).slice(0, 4)"
                  :key="tag"
                  class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-3 py-1 text-xs font-medium text-[var(--rd-text-secondary)]"
                >
                  {{ tag }}
                </span>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <a
                  :href="neoncvProject.url"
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
                  v-if="neoncvProject.study"
                  type="button"
                  class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
                  @click="activeStudy = neoncvProject.study"
                >
                  Case Study
                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4"
                  />
                </button>

                <a
                  v-if="neoncvProject.study?.socialUrl"
                  :href="neoncvProject.study.socialUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border)] px-3.5 py-2 text-xs font-medium text-[var(--rd-text-secondary)] transition hover:border-[var(--rd-glass-border-strong)] hover:text-[var(--rd-text)]"
                >
                  <UIcon
                    name="i-simple-icons-instagram"
                    class="size-3.5"
                  />
                  {{ neoncvProject.study.socialLabel }}
                </a>
              </div>
            </div>

            <div
              class="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 p-5 text-white shadow-lg"
              :style="neoncvProject.study?.bannerStyle || 'background: linear-gradient(135deg, #111827 0%, #1f2937 100%)'"
            >
              <div class="mb-5 flex items-center justify-between gap-3">
                <img
                  v-if="neoncvProject.study?.logo || neoncvProject.image"
                  :src="neoncvProject.study?.logo || neoncvProject.image"
                  :alt="`${neoncvProject.title} emblem`"
                  class="h-7 w-auto max-w-[120px] object-contain"
                >
                <span class="rounded-full border border-white/25 bg-black/30 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
                  Founder
                </span>
              </div>

              <div>
                <div class="mb-3 text-lg leading-snug font-bold tracking-tight">
                  {{ neoncvProject.study?.subtitle || neoncvProject.title }}
                </div>
                <ul
                  v-if="neoncvProject.study?.highlights?.length"
                  class="space-y-2 text-[12px] leading-relaxed text-white/85"
                >
                  <li
                    v-for="item in neoncvProject.study.highlights.slice(0, 3)"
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

          <!-- 3-Column Flagship Row: Github Streak, Karya Sutra, HTML Playground -->
          <div
            v-if="flagshipRowProjects.length > 0"
            class="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            <article
              v-for="project in flagshipRowProjects"
              :key="project.title"
              class="rd-glass group flex flex-col overflow-hidden rounded-[24px] p-5 transition hover:-translate-y-1 hover:border-[var(--rd-glass-border-strong)]"
            >
              <a
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="relative mb-5 block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)]"
              >
                <ProjectImageComponent
                  v-if="project.imageComponent"
                  :image-component="project.imageComponent"
                  :fallback-title="project.title"
                  class="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  v-else-if="project.title.toLowerCase().includes('karya sutra')"
                  class="flex size-full flex-col items-center justify-center gap-3 p-6 text-white transition-transform duration-500 group-hover:scale-105"
                  style="background: linear-gradient(145deg, #052e16 0%, #065f46 55%, #10b981 100%)"
                >
                  <img
                    v-if="project.image"
                    :src="project.image"
                    :alt="`${project.title} icon`"
                    class="size-12 rounded-2xl border border-white/20 bg-white/10 p-2 object-contain shadow-lg backdrop-blur-md"
                  >
                  <span class="font-mono text-[11px] font-semibold tracking-wide text-white/85">
                    karyasutra.rahuldhole.com
                  </span>
                </div>
                <div
                  v-else-if="project.image"
                  class="flex size-full items-center justify-center bg-[#0d1117] p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                >
                  <img
                    :src="project.image"
                    :alt="`${project.title} preview`"
                    class="max-h-full max-w-full object-contain"
                  >
                </div>
              </a>

              <div class="flex flex-1 flex-col">
                <div class="mb-2 flex items-center justify-between gap-2">
                  <h3 class="text-lg font-bold tracking-tight text-[var(--rd-text)] sm:text-xl">
                    {{ project.title }}
                  </h3>
                  <span class="shrink-0 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--rd-text-secondary)] uppercase">
                    Flagship
                  </span>
                </div>

                <p class="mb-5 flex-1 text-[13.5px] leading-relaxed text-[var(--rd-text-secondary)]">
                  {{ project.description }}
                </p>

                <div class="mb-5 flex flex-wrap gap-1.5">
                  <span
                    v-for="tag in project.tags?.filter(Boolean).slice(0, 3)"
                    :key="tag"
                    class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--rd-text-secondary)]"
                  >
                    {{ tag }}
                  </span>
                </div>

                <div class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rd-glass-border)] pt-3.5">
                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 rounded-full bg-[var(--rd-accent)] px-4 py-1.5 text-xs font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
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
                    class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
                    @click="activeVideo = getCompanionVideoForProject(project.title)"
                  >
                    <UIcon
                      name="i-lucide-play"
                      class="size-3 fill-current"
                    />
                    Watch Reel
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Systems & Language R&D -->
        <div
          v-if="showRd"
          class="flex flex-col gap-6"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Systems &amp; Language R&amp;D
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <a
              v-for="item in RD_PROJECTS"
              :key="item.id"
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
              class="rd-glass group flex items-start gap-4 rounded-[22px] p-5 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-6"
            >
              <div class="grid size-12 shrink-0 place-items-center rounded-[14px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)]">
                <UIcon
                  :name="item.icon"
                  class="size-5"
                />
              </div>
              <div class="min-w-0 flex-1">
                <div class="mb-1.5 flex items-center justify-between gap-2">
                  <h3 class="truncate text-base font-bold tracking-tight text-[var(--rd-text)] sm:text-lg">
                    {{ item.title }}
                  </h3>
                  <span class="shrink-0 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--rd-text-secondary)] uppercase">
                    {{ item.badge }}
                  </span>
                </div>
                <p class="mb-3 text-[13.5px] leading-relaxed text-[var(--rd-text-secondary)]">
                  {{ item.description }}
                </p>
                <div class="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--rd-text-tertiary)]">
                  <span class="truncate">{{ item.tags.join(' · ') }}</span>
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-3.5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--rd-text)]"
                  />
                </div>
              </div>
            </a>
          </div>
        </div>

        <!-- Client Work: Gatha Jewels -->
        <div
          v-if="showClient && gathaProject"
          class="flex flex-col gap-6"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Client Work
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <article class="rd-glass group grid grid-cols-1 gap-6 overflow-hidden rounded-[28px] p-6 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-stretch lg:gap-8">
            <div class="flex flex-col justify-center">
              <div class="mb-4 flex items-center gap-3.5">
                <img
                  v-if="gathaProject.image"
                  :src="gathaProject.image"
                  :alt="`${gathaProject.title} logo`"
                  class="h-10 w-auto max-w-[140px] rounded-xl border border-white/10 bg-zinc-950/90 object-contain px-2.5 py-1.5"
                >
                <h3 class="text-2xl font-bold tracking-tight text-[var(--rd-text)] sm:text-4xl">
                  {{ gathaProject.title }}
                </h3>
              </div>

              <p class="mb-5 text-[15px] leading-relaxed text-[var(--rd-text-secondary)]">
                {{ gathaProject.study?.description || gathaProject.description }}
              </p>

              <div class="mb-6 flex flex-wrap gap-2">
                <span
                  v-for="tag in gathaProject.tags?.filter(Boolean).slice(0, 4)"
                  :key="tag"
                  class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-3 py-1 text-xs font-medium text-[var(--rd-text-secondary)]"
                >
                  {{ tag }}
                </span>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <a
                  :href="gathaProject.url"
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
                  v-if="gathaProject.study"
                  type="button"
                  class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
                  @click="activeStudy = gathaProject.study"
                >
                  Case Study
                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4"
                  />
                </button>
              </div>
            </div>

            <div
              class="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 p-5 text-white shadow-lg"
              :style="gathaProject.study?.bannerStyle || 'background: linear-gradient(135deg, #1c1917 0%, #422006 100%)'"
            >
              <div class="mb-5 flex items-center justify-between gap-3">
                <img
                  v-if="gathaProject.study?.logo || gathaProject.image"
                  :src="gathaProject.study?.logo || gathaProject.image"
                  :alt="`${gathaProject.title} emblem`"
                  class="h-7 w-auto max-w-[120px] object-contain"
                >
                <span class="rounded-full border border-white/25 bg-black/30 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
                  Client
                </span>
              </div>

              <div>
                <div class="mb-3 text-lg leading-snug font-bold tracking-tight">
                  {{ gathaProject.study?.subtitle || gathaProject.title }}
                </div>
                <ul
                  v-if="gathaProject.study?.highlights?.length"
                  class="space-y-2 text-[12px] leading-relaxed text-white/85"
                >
                  <li
                    v-for="item in gathaProject.study.highlights.slice(0, 3)"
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

        <!-- Tier 3 · Learning & Dev Environments -->
        <div
          v-if="showLearningAndInfra && learningAndInfraProjects.length > 0"
          class="flex flex-col gap-6"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Learning &amp; Dev Environments
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
            <article
              v-for="project in learningAndInfraProjects"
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
                  class="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  v-else-if="project.image"
                  :src="project.image"
                  :alt="project.title"
                  class="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                >
              </a>
              <a
                v-else
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="relative mb-4 flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text-secondary)] transition group-hover:text-[var(--rd-text)]"
              >
                <div class="grid size-12 place-items-center rounded-2xl border border-[var(--rd-glass-border)] bg-[var(--rd-surface-hover)]">
                  <UIcon
                    :name="project.fallbackIcon"
                    class="size-6"
                  />
                </div>
              </a>

              <div class="flex flex-1 flex-col px-1 pb-1">
                <div class="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
                  {{ project.eyebrow }}
                </div>
                <a
                  :href="project.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mb-2 text-lg font-bold tracking-tight text-[var(--rd-text)] transition hover:underline"
                >
                  {{ project.title }}
                </a>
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

                  <a
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-medium text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
                  >
                    Visit
                    <UIcon
                      name="i-lucide-arrow-up-right"
                      class="size-3.5"
                    />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Tier 4 · Developer Plugins & Packages (Symmetrical 2×3 Grid) -->
        <div
          v-if="showDevPlugins && devPluginProjects.length > 0"
          class="flex flex-col gap-6"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Developer Plugins &amp; Packages
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="project in devPluginProjects"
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
                  class="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105"
                />
                <img
                  v-else-if="project.image"
                  :src="project.image"
                  :alt="project.title"
                  class="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                >
              </a>
              <a
                v-else
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="relative mb-4 flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text-secondary)] transition group-hover:text-[var(--rd-text)]"
              >
                <div class="grid size-12 place-items-center rounded-2xl border border-[var(--rd-glass-border)] bg-[var(--rd-surface-hover)]">
                  <UIcon
                    :name="getPluginIcon(project.title)"
                    class="size-6"
                  />
                </div>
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

                  <div class="flex shrink-0 items-center gap-2">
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
                      {{ getCompanionVideoForProject(project.title)?.isLongForm ? 'Watch Video' : 'Watch Reel' }}
                    </button>
                    <a
                      :href="project.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1 text-xs font-medium text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
                    >
                      Visit
                      <UIcon
                        name="i-lucide-arrow-up-right"
                        class="size-3.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tier 5a · Gist Micro Apps ("Software Reels") -->
        <div v-if="showMicroApps">
          <Gist />
        </div>

        <!-- Tier 5b · Built for Friends -->
        <div
          v-if="showFriends && friendProjects.length > 0"
          class="flex flex-col gap-5"
        >
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
              Built for Friends
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
            <a
              v-for="project in friendProjects"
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
                  :name="project.imageComponent?.icon || 'i-lucide-heart'"
                  class="size-4.5"
                />
              </div>

              <div class="min-w-0 flex-1">
                <div class="mb-1 flex items-center justify-between gap-2">
                  <h3 class="truncate text-[15px] font-semibold tracking-tight text-[var(--rd-text)]">
                    {{ project.title }}
                  </h3>
                  <span class="shrink-0 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--rd-text-tertiary)] uppercase">
                    For Friends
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

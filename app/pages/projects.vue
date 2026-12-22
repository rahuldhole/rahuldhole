<script setup lang="ts">
import {
  getCompanionVideoForProject,
  getFlagshipStudyByTitle,
  type FlagshipCaseStudy,
  type VideoEssay
} from '~/data/videos'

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

const categories = [
  'Commercial Products',
  'Client Projects',
  'Actively Maintained',
  'Maintenance Mode',
  'Archived'
]

const groupedProjects = computed(() => {
  const currentProjects = projects.value
  if (!currentProjects) return []

  return categories.map((cat) => {
    return {
      name: cat,
      items: currentProjects
        .filter(p => p.category === cat)
        .sort((a, b) => (a.rank || 99) - (b.rank || 99))
    }
  }).filter(c => c.items.length > 0)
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
</script>

<template>
  <section v-if="page" class="py-16 sm:py-20">
    <div class="rd-container">
      <div class="mb-14 max-w-3xl">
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
            <UIcon name="i-lucide-arrow-up-right" class="size-4" />
          </a>
        </div>
      </div>

      <div v-if="projects" class="flex flex-col gap-16 sm:gap-20">
        <div v-for="category in groupedProjects" :key="category.name" class="flex flex-col gap-6">
          <div class="flex items-center gap-4">
            <h2 class="font-mono text-xs font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
              {{ category.name }}
            </h2>
            <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
          </div>

          <div v-if="category.name === 'Commercial Products' || category.name === 'Client Projects'" class="grid grid-cols-1 gap-5">
            <div
              v-for="project in category.items"
              :key="project.title"
              class="rd-glass group relative overflow-hidden rounded-[28px] p-6 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-9"
            >
              <div class="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div class="max-w-2xl flex-1">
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
                    {{ getFlagshipStudyByTitle(project.title)?.description || project.description }}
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
                      <UIcon name="i-lucide-arrow-up-right" class="size-4" />
                    </a>

                    <button
                      v-if="getFlagshipStudyByTitle(project.title)"
                      type="button"
                      class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
                      @click="activeStudy = getFlagshipStudyByTitle(project.title)"
                    >
                      Case Study
                      <UIcon name="i-lucide-arrow-right" class="size-4" />
                    </button>

                    <a
                      v-if="getFlagshipStudyByTitle(project.title)?.socialUrl"
                      :href="getFlagshipStudyByTitle(project.title)?.socialUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border)] px-3.5 py-2 text-xs font-medium text-[var(--rd-text-secondary)] transition hover:border-[var(--rd-glass-border-strong)] hover:text-[var(--rd-text)]"
                    >
                      <UIcon name="i-simple-icons-instagram" class="size-3.5" />
                      {{ getFlagshipStudyByTitle(project.title)?.socialLabel }}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="project in category.items"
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
                  <UIcon v-if="project.pinned" name="i-lucide-pin" class="mt-1 size-4 shrink-0 text-[var(--rd-text-tertiary)]" />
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
                    <UIcon name="i-lucide-play" class="size-3 fill-current" />
                    Watch Reel
                  </button>
                  <a
                    v-else
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-medium text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
                  >
                    Visit <UIcon name="i-lucide-arrow-up-right" class="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-4">
          <Gist />
        </div>
      </div>
    </div>

    <ProjectCaseSheet :study="activeStudy" @close="activeStudy = null" />
    <VideoTheaterModal :video="activeVideo" @close="activeVideo = null" />
  </section>
</template>

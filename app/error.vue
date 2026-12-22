<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true
  }
})

useHead({
  htmlAttrs: {
    lang: 'en'
  }
})

useSeoMeta({
  title: 'Page not found - Rahul Dhole',
  description: 'We are sorry but this page could not be found.',
  robots: 'noindex, follow'
})

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('posts'))
const { data: files } = useLazyAsyncData('search', () => Promise.all([
  queryCollectionSearchSections('posts'),
  queryCollectionSearchSections('index'),
  queryCollectionSearchSections('about'),
  queryCollectionSearchSections('blog'),
  queryCollectionSearchSections('projectsPage')
]).then(r => r.flat()), {
  server: false
})

const links = [{
  label: 'Projects',
  icon: 'i-lucide-folder',
  to: '/projects'
}, {
  label: 'Watch',
  icon: 'i-lucide-play-circle',
  to: '/watch'
}, {
  label: 'Blog',
  icon: 'i-lucide-pencil',
  to: '/blog'
}, {
  label: 'About',
  icon: 'i-lucide-user',
  to: '/about'
}, {
  label: 'Contact',
  icon: 'i-lucide-mail',
  to: '/contact'
}]

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="rd-ambient flex flex-col">
    <AppHeader />

    <main class="flex flex-1 items-center justify-center px-6 py-20">
      <div class="rd-glass w-full max-w-md rounded-[28px] p-8 text-center sm:p-10">
        <div class="mb-3 font-mono text-xs font-semibold tracking-[0.12em] text-[var(--rd-text-tertiary)] uppercase">
          Error {{ error.statusCode || 404 }}
        </div>
        <h1 class="mb-3 text-3xl font-bold tracking-[-0.03em] text-[var(--rd-text)]">
          {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
        </h1>
        <p class="mb-7 text-sm leading-relaxed text-[var(--rd-text-secondary)]">
          {{ error.statusMessage || 'The page you are looking for does not exist or may have moved.' }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
            @click="handleError"
          >
            Back to Home
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
            @click="clearError({ redirect: '/projects' })"
          >
            Browse Projects
          </button>
        </div>
      </div>
    </main>

    <AppFooter />

    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        shortcut="meta_k"
        :navigation="navigation"
        :links="links"
        :fuse="{ resultLimit: 42 }"
      />
    </ClientOnly>

    <UToaster />
  </div>
</template>

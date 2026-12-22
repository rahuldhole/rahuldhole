<script setup lang="ts">
import { resolveCompanionVideoForPost, type VideoEssay } from '~/data/videos'

const route = useRoute()

const { data: page } = await useAsyncData('blog', () => queryCollection('blog').first())
const { data: posts } = await useAsyncData(route.path, () => queryCollection('posts').all(), {
  transform: (data) => {
    return [...data].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
  }
})

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  keywords: page.value?.seo?.keywords as string | undefined
})

defineOgImageComponent('Saas')

const BLOG_FILTERS = ['All', 'Postmortems', 'Bloopers', 'Cloud & DevOps', 'Homelab', 'AI & Economy', 'Other'] as const
type BlogFilter = typeof BLOG_FILTERS[number]
const selectedFilter = ref<BlogFilter>('All')
const activeVideo = ref<VideoEssay | null>(null)

function getFilterGroup(badgeLabel?: string): Exclude<BlogFilter, 'All'> {
  const label = (badgeLabel || '').toLowerCase()
  if (label.includes('postmortem')) return 'Postmortems'
  if (label.includes('blooper')) return 'Bloopers'
  if (label.includes('homelab') || label.includes('proxmox') || label.includes('linux')) return 'Homelab'
  if (label.includes('cloud') || label.includes('devops') || label.includes('git') || label.includes('security') || label.includes('network')) return 'Cloud & DevOps'
  if (/\bai\b|economy/.test(label)) return 'AI & Economy'
  return 'Other'
}

const filteredPosts = computed(() => {
  const list = posts.value || []
  if (selectedFilter.value === 'All') return list
  return list.filter(p => getFilterGroup(p.badge?.label) === selectedFilter.value)
})

const featuredPost = computed(() => filteredPosts.value[0] || null)
const remainingPosts = computed(() => filteredPosts.value.slice(1))
</script>

<template>
  <section class="py-16 sm:py-20">
    <div class="rd-container">
      <div class="mb-10 max-w-2xl">
        <div class="mb-3 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
          Writing · Technical Archive
        </div>
        <h1 class="mb-4 text-4xl font-bold tracking-[-0.04em] text-[var(--rd-text)] sm:text-5xl">
          {{ page?.title || 'Blog' }}
        </h1>
        <p class="text-base leading-relaxed text-[var(--rd-text-secondary)]">
          {{ page?.description || 'Postmortems, infrastructure deep dives, cloud traps, and essays on AI and engineering.' }}
        </p>
      </div>

      <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div class="rd-scrollbar-none max-w-full overflow-x-auto">
          <div class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-seg-bg)] p-1 whitespace-nowrap">
            <button
              v-for="cat in BLOG_FILTERS"
              :key="cat"
              type="button"
              class="rounded-full px-3.5 py-1.5 text-xs font-medium transition"
              :class="selectedFilter === cat
                ? 'bg-[var(--rd-seg-active)] font-semibold text-[var(--rd-text)] shadow-sm'
                : 'text-[var(--rd-text-secondary)] hover:text-[var(--rd-text)]'"
              @click="selectedFilter = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>
        <span class="font-mono text-xs text-[var(--rd-text-tertiary)]">
          {{ filteredPosts.length }} {{ filteredPosts.length === 1 ? 'article' : 'articles' }}
        </span>
      </div>

      <div
        v-if="featuredPost"
        class="space-y-6"
      >
        <!-- Featured Article Card -->
        <div class="rd-glass group relative overflow-hidden rounded-[28px] p-7 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)] sm:p-10">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <span class="rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--rd-text-secondary)] uppercase">
                Featured · {{ featuredPost.badge?.label || 'Essay' }}
              </span>
              <span class="font-mono text-xs text-[var(--rd-text-tertiary)]">
                {{ new Date(featuredPost.date).toLocaleDateString('en', { month: 'long', year: 'numeric' }) }}
              </span>
            </div>
            <button
              v-if="resolveCompanionVideoForPost(featuredPost)"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
              @click="activeVideo = resolveCompanionVideoForPost(featuredPost)"
            >
              <UIcon
                name="i-lucide-play"
                class="size-3.5 fill-current"
              />
              Watch 60s Short
            </button>
          </div>

          <NuxtLink
            :to="featuredPost.path"
            class="mt-5 block"
          >
            <h2 class="mb-3 max-w-3xl text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[var(--rd-text)] transition group-hover:underline sm:text-4xl">
              {{ featuredPost.title }}
            </h2>
            <p class="mb-6 max-w-2xl text-[15px] leading-relaxed text-[var(--rd-text-secondary)] sm:text-base">
              {{ featuredPost.description }}
            </p>
            <span class="inline-flex items-center gap-2 text-sm font-semibold text-[var(--rd-text)]">
              Read article
              <UIcon
                name="i-lucide-arrow-right"
                class="size-4 transition group-hover:translate-x-1"
              />
            </span>
          </NuxtLink>
        </div>

        <!-- Scannable List of Remaining Posts -->
        <div
          v-if="remainingPosts.length"
          class="rd-glass overflow-hidden rounded-[26px]"
        >
          <div
            v-for="post in remainingPosts"
            :key="post.path"
            class="grid grid-cols-1 items-center gap-2 border-b border-[var(--rd-glass-border)] px-5 py-4.5 transition last:border-b-0 hover:bg-[var(--rd-pill-bg)] sm:grid-cols-[100px_minmax(0,1fr)_auto] sm:gap-5 sm:px-6"
          >
            <span class="font-mono text-[11.5px] whitespace-nowrap text-[var(--rd-text-tertiary)]">
              {{ new Date(post.date).toLocaleDateString('en', { month: 'short', year: 'numeric' }) }}
            </span>

            <div class="min-w-0">
              <NuxtLink
                :to="post.path"
                class="block"
              >
                <h3 class="mb-0.5 text-[15.5px] font-semibold tracking-tight text-[var(--rd-text)] hover:underline">
                  {{ post.title }}
                </h3>
              </NuxtLink>
              <p class="line-clamp-1 text-[13px] text-[var(--rd-text-secondary)]">
                {{ post.description }}
              </p>
            </div>

            <div class="mt-1 flex shrink-0 flex-wrap items-center gap-2 sm:mt-0">
              <button
                v-if="resolveCompanionVideoForPost(post)"
                type="button"
                class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
                @click="activeVideo = resolveCompanionVideoForPost(post)"
              >
                <UIcon
                  name="i-lucide-play"
                  class="size-3 fill-current"
                />
                Watch 60s Short
              </button>
              <span class="rounded-full border border-[var(--rd-glass-border)] px-2.5 py-1 font-mono text-[10.5px] whitespace-nowrap text-[var(--rd-text-tertiary)]">
                {{ post.badge?.label || 'Article' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <VideoTheaterModal
      :video="activeVideo"
      @close="activeVideo = null"
    />
  </section>
</template>

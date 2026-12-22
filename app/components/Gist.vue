<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
interface GistApp {
  title: string
  description: string
  icon?: string
  category?: string
  path?: string
}

const props = withDefaults(defineProps<{
  maxItems?: number
}>(), {
  maxItems: 0
})

const { data: gistApps } = await useAsyncData('gist-apps', async () => {
  try {
    const apps = await $fetch<GistApp[]>('https://gist.rahuldhole.com/apps.json', { timeout: 5000 })
    return Array.isArray(apps) ? apps : []
  } catch (error) {
    console.error('Failed to fetch gist apps:', error)
    return []
  }
})

const faToLucideOverrides: Record<string, string> = {
  'compress': 'archive',
  'tree': 'tree-deciduous',
  'robot': 'bot',
  'table-columns': 'columns-3',
  'volume-high': 'volume-2',
  'chart-line': 'trending-up',
  'clock-rotate-left': 'history',
  'earth-americas': 'globe',
  'file-shield': 'shield-check',
  'pen-to-square': 'square-pen'
}

function getLucideIcon(faClass?: string) {
  if (!faClass) return 'i-lucide-rocket'

  const match = faClass.match(/fa-([a-z0-9-]+)/g)
  if (!match) return 'i-lucide-rocket'

  const iconPart = match.find(m => m !== 'fa-solid' && m !== 'fa-regular' && m !== 'fa-brands')
  if (!iconPart) return 'i-lucide-rocket'

  const iconName = iconPart.replace('fa-', '')
  const lucideName = faToLucideOverrides[iconName] || iconName

  return `i-lucide-${lucideName}`
}

const allApps = computed(() => {
  if (!gistApps.value) return []
  return gistApps.value.map(app => ({
    title: app.title,
    description: app.description,
    icon: getLucideIcon(app.icon),
    category: app.category || 'Gist Apps',
    url: `https://gist.rahuldhole.com/${app.path || ''}`
  }))
})

const apps = computed(() => {
  if (props.maxItems > 0) return allApps.value.slice(0, props.maxItems)
  return allApps.value
})

const hasMore = computed(() => props.maxItems > 0 && allApps.value.length > props.maxItems)
</script>

<template>
  <div
    v-if="apps.length > 0 || props.maxItems === 0"
    :id="props.maxItems === 0 ? 'micro-apps' : undefined"
    class="scroll-mt-24"
  >
    <div class="mb-5 flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-1 items-center gap-4">
        <h2 class="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase whitespace-nowrap">
          Micro Apps · Software Reels
        </h2>
        <div class="h-px flex-1 bg-[var(--rd-glass-border)]" />
      </div>
      <NuxtLink
        v-if="hasMore"
        to="/projects#micro-apps"
        class="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
      >
        All {{ allApps.length }} micro apps
        <UIcon
          name="i-lucide-arrow-right"
          class="size-3.5"
        />
      </NuxtLink>
    </div>

    <div
      v-if="apps.length > 0"
      class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      <a
        v-for="app in apps"
        :key="app.title"
        :href="app.url"
        target="_blank"
        rel="noopener noreferrer"
        class="rd-glass group flex items-start gap-3.5 rounded-[18px] p-4 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
      >
        <div class="grid size-10 shrink-0 place-items-center rounded-[12px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)] transition group-hover:scale-105">
          <UIcon
            :name="app.icon"
            class="size-4.5"
          />
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-1.5">
            <h3 class="truncate text-[13.5px] font-semibold tracking-tight text-[var(--rd-text)]">
              {{ app.title }}
            </h3>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5 shrink-0 text-[var(--rd-text-tertiary)] opacity-0 transition group-hover:opacity-100"
            />
          </div>
          <p class="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[var(--rd-text-secondary)]">
            {{ app.description }}
          </p>
        </div>
      </a>
    </div>

    <div
      v-else
      class="rd-glass flex flex-wrap items-center justify-between gap-4 rounded-[18px] p-5"
    >
      <p class="text-sm text-[var(--rd-text-secondary)]">
        Micro apps are temporarily unavailable — visit gist.rahuldhole.com directly.
      </p>
      <a
        href="https://gist.rahuldhole.com"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-4 py-2 text-xs font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
      >
        Open gist.rahuldhole.com
        <UIcon
          name="i-lucide-arrow-up-right"
          class="size-3.5"
        />
      </a>
    </div>
  </div>
</template>

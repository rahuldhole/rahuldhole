<script setup lang="ts">
const route = useRoute()
const { open } = useContentSearch()
const mobileOpen = ref(false)

const items = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Watch', to: '/watch' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' }
]

function isActive(to: string) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

function openSearch() {
  mobileOpen.value = false
  open.value = true
}

watch(() => route.path, () => {
  mobileOpen.value = false
})

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && mobileOpen.value) {
    mobileOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header class="pointer-events-none sticky top-4 z-50 flex flex-col items-center px-4">
    <nav
      class="rd-nav-pill pointer-events-auto flex max-w-full items-center gap-1 rounded-full p-1.5 sm:gap-1.5 sm:px-2"
      aria-label="Primary navigation"
    >
      <NuxtLink
        to="/"
        class="flex shrink-0 items-center gap-2 rounded-full py-1 pr-2.5 pl-1 text-[13px] font-semibold tracking-tight text-[var(--rd-text)]"
      >
        <img
          src="/profile.png"
          alt="Rahul Dhole"
          class="size-7 rounded-full border border-[var(--rd-glass-border-strong)] object-cover"
        >
        <span class="hidden whitespace-nowrap sm:inline">Rahul Dhole</span>
      </NuxtLink>

      <div class="hidden items-center gap-0.5 md:flex">
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors"
          :class="isActive(item.to)
            ? 'bg-[var(--rd-pill-bg)] text-[var(--rd-text)]'
            : 'text-[var(--rd-text-secondary)] hover:bg-[var(--rd-pill-bg)] hover:text-[var(--rd-text)]'"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <div class="mx-1 h-4 w-px bg-[var(--rd-glass-border)]" />

      <div class="flex items-center gap-1">
        <button
          type="button"
          class="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2.5 text-xs font-medium whitespace-nowrap text-[var(--rd-text-secondary)] transition hover:border-[var(--rd-glass-border-strong)] hover:text-[var(--rd-text)]"
          aria-label="Open search"
          @click="openSearch"
        >
          <UIcon
            name="i-lucide-search"
            class="size-3.5"
          />
          <span class="hidden sm:inline">Search</span>
          <kbd class="hidden rounded bg-zinc-500/15 px-1.5 py-0.5 font-mono text-[10px] text-[var(--rd-text)] sm:inline">⌘K</kbd>
        </button>

        <UColorModeButton class="rounded-full" />

        <button
          type="button"
          class="grid size-8 place-items-center rounded-full text-[var(--rd-text-secondary)] transition hover:bg-[var(--rd-pill-bg)] hover:text-[var(--rd-text)] md:hidden"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <UIcon
            :name="mobileOpen ? 'i-lucide-x' : 'i-lucide-menu'"
            class="size-4"
          />
        </button>
      </div>
    </nav>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-2 scale-95"
    >
      <div
        v-if="mobileOpen"
        class="rd-nav-pill pointer-events-auto mt-2 w-full max-w-xs rounded-2xl p-2 md:hidden"
      >
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors"
          :class="isActive(item.to)
            ? 'bg-[var(--rd-pill-bg)] text-[var(--rd-text)]'
            : 'text-[var(--rd-text-secondary)] hover:bg-[var(--rd-pill-bg)] hover:text-[var(--rd-text)]'"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </Transition>
  </header>
</template>

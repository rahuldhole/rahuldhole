<script setup lang="ts">
import type { FlagshipCaseStudy } from '~/data/videos'

const props = defineProps<{
  study: FlagshipCaseStudy | null
}>()

const emit = defineEmits<{
  close: []
}>()

const closeBtnRef = ref<HTMLButtonElement | null>(null)
let isLocked = false
let lastFocusedElement: HTMLElement | null = null

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.study) {
    emit('close')
  }
}

watch(() => props.study, (val, oldVal) => {
  if (!import.meta.client) return
  if (val && !oldVal) {
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (!isLocked) {
      lockBodyScroll()
      isLocked = true
    }
    nextTick(() => closeBtnRef.value?.focus())
  } else if (!val && oldVal) {
    if (isLocked) {
      unlockBodyScroll()
      isLocked = false
    }
    nextTick(() => lastFocusedElement?.focus())
    lastFocusedElement = null
  }
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (isLocked) {
    unlockBodyScroll()
    isLocked = false
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="study"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xl sm:p-6"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`sheet-title-${study.id}`"
        @click.self="emit('close')"
      >
        <div
          class="relative max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-[28px] border border-[var(--rd-glass-border-strong)] bg-[var(--rd-sheet-bg)] p-6 shadow-2xl sm:p-8"
        >
          <button
            ref="closeBtnRef"
            type="button"
            class="absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)] transition hover:scale-105 hover:bg-[var(--rd-surface-hover)]"
            aria-label="Close case study sheet"
            @click="emit('close')"
          >
            <UIcon
              name="i-lucide-x"
              class="size-4"
            />
          </button>

          <div
            class="mb-6 flex h-36 flex-col justify-between rounded-[18px] border border-white/15 p-5 text-white sm:h-40"
            :style="study.bannerStyle"
          >
            <img
              v-if="study.logo"
              :src="study.logo"
              :alt="`${study.title} logo`"
              class="h-8 w-auto self-start object-contain"
            >
            <div v-else />
            <div>
              <span class="font-mono text-[10.5px] font-semibold tracking-[0.08em] uppercase opacity-85">
                {{ study.badge }}
              </span>
              <div class="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                {{ study.subtitle }}
              </div>
            </div>
          </div>

          <h2
            :id="`sheet-title-${study.id}`"
            class="mb-2 text-2xl font-bold tracking-tight text-[var(--rd-text)] sm:text-3xl"
          >
            {{ study.title }}
          </h2>
          <p class="mb-5 text-[15px] leading-relaxed text-[var(--rd-text-secondary)]">
            {{ study.description }}
          </p>

          <div class="mb-5 flex flex-wrap gap-2">
            <span
              v-for="tag in study.tags"
              :key="tag"
              class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-3 py-1 text-xs font-medium text-[var(--rd-text-secondary)]"
            >
              {{ tag }}
            </span>
          </div>

          <ul class="mb-6 flex flex-col gap-2.5 rounded-2xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] p-4 sm:p-5">
            <li
              v-for="item in study.highlights"
              :key="item"
              class="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--rd-text)]"
            >
              <span class="mt-0.5 font-mono text-[var(--rd-text-tertiary)]">→</span>
              <span>{{ item }}</span>
            </li>
          </ul>

          <div class="flex flex-wrap gap-3 border-t border-[var(--rd-glass-border)] pt-5">
            <a
              :href="study.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
            >
              {{ study.urlLabel }}
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4"
              />
            </a>

            <a
              v-if="study.socialUrl"
              :href="study.socialUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
            >
              <UIcon
                name="i-simple-icons-instagram"
                class="size-4"
              />
              {{ study.socialLabel || 'Instagram' }}
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

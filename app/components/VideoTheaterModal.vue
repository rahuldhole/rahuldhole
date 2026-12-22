<script setup lang="ts">
import type { VideoEssay } from '~/data/videos'

const props = defineProps<{
  video: VideoEssay | null
}>()

const emit = defineEmits<{
  close: []
}>()

const closeBtnRef = ref<HTMLButtonElement | null>(null)
let isLocked = false
let lastFocusedElement: HTMLElement | null = null

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.video) {
    emit('close')
  }
}

watch(() => props.video, (val, oldVal) => {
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
  if (props.video) {
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (!isLocked) {
      lockBodyScroll()
      isLocked = true
    }
    nextTick(() => closeBtnRef.value?.focus())
  }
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
        v-if="video"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xl sm:p-6"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`theater-title-${video.id}`"
        @click.self="emit('close')"
      >
        <div
          class="relative max-h-[92vh] w-full max-w-[780px] overflow-y-auto rounded-[28px] border border-[var(--rd-glass-border-strong)] bg-[var(--rd-sheet-bg)] p-5 shadow-2xl"
          :class="video.isLongForm ? 'flex flex-col gap-5' : 'grid grid-cols-1 gap-6 md:grid-cols-[310px_minmax(0,1fr)]'"
        >
          <button
            ref="closeBtnRef"
            type="button"
            class="absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)] transition hover:scale-105 hover:bg-[var(--rd-surface-hover)]"
            aria-label="Close video player"
            @click="emit('close')"
          >
            <UIcon
              name="i-lucide-x"
              class="size-4"
            />
          </button>

          <div
            class="mx-auto w-full overflow-hidden rounded-[18px] border border-white/15 bg-black"
            :class="video.isLongForm ? 'aspect-video' : 'aspect-[9/16] max-w-[310px]'"
          >
            <iframe
              v-if="video.ytId"
              :src="`https://www.youtube-nocookie.com/embed/${video.ytId}?autoplay=1&rel=0&modestbranding=1`"
              :title="video.title"
              class="size-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            />
            <div
              v-else-if="video.igUrl"
              class="flex size-full flex-col justify-between p-6 text-white"
              :style="{ background: video.gradient }"
            >
              <span class="self-start rounded-full border border-white/25 bg-black/40 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md">
                {{ video.cat }}
              </span>
              <div>
                <h3 class="mb-2 text-2xl leading-tight font-bold tracking-tight">
                  {{ video.title }}
                </h3>
                <p class="mb-5 text-sm leading-relaxed text-white/85">
                  {{ video.hook }}
                </p>
                <a
                  :href="video.igUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:opacity-90"
                >
                  Play Reel on Instagram
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-4"
                  />
                </a>
              </div>
              <span class="font-mono text-[10px] text-white/70">Instagram-only Reel · No heavy embed</span>
            </div>
          </div>

          <div
            class="flex flex-col justify-center py-2 pr-2"
            :class="video.isLongForm ? '' : 'md:pr-8'"
          >
            <span class="mb-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
              {{ video.cat }} · {{ video.isLongForm ? 'Full Video' : (video.cat === 'Evolution in 10s' ? '10-Second Visual Essay' : 'Short Visual Essay') }}
            </span>
            <h2
              :id="`theater-title-${video.id}`"
              class="mb-3 text-2xl leading-tight font-bold tracking-tight text-[var(--rd-text)] sm:text-3xl"
            >
              {{ video.title }}
            </h2>
            <p class="mb-5 text-sm leading-relaxed text-[var(--rd-text-secondary)] sm:text-[15px]">
              {{ video.hook }}
            </p>
            <div class="mb-6 rounded-xl border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] p-3.5 text-xs leading-relaxed text-[var(--rd-text-tertiary)]">
              <template v-if="video.ytId">
                Streaming lazily via privacy-enhanced YouTube embed (<code class="font-mono text-[var(--rd-text-secondary)]">youtube-nocookie.com</code>). Zero initial page weight.
              </template>
              <template v-else>
                This reel is Instagram-only right now. Rather than embedding a heavy iframe, it opens cleanly with one tap.
              </template>
            </div>
            <div class="flex flex-wrap gap-2.5">
              <a
                v-if="video.ytId"
                :href="`https://www.youtube.com/${video.isLongForm ? 'watch?v=' : 'shorts/'}${video.ytId}`"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition"
                :class="!video.igUrl
                  ? 'bg-[var(--rd-accent)] font-semibold text-[var(--rd-accent-ink)] hover:opacity-90'
                  : 'border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] font-medium text-[var(--rd-text)] hover:bg-[var(--rd-surface-hover)]'"
              >
                Watch on YouTube
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4"
                />
              </a>

              <a
                v-if="video.igUrl"
                :href="video.igUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
              >
                Watch on Instagram
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4"
                />
              </a>

              <NuxtLink
                v-if="video.companionType === 'essay' && video.companionTarget"
                :to="video.companionTarget"
                class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
                @click="emit('close')"
              >
                {{ video.companionLabel || 'Read Essay' }}
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-4"
                />
              </NuxtLink>

              <a
                v-else-if="video.companionType === 'link' && video.companionTarget"
                :href="video.companionTarget"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-2.5 text-sm font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
              >
                {{ video.companionLabel || 'Open App' }}
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

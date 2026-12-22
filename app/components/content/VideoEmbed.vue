<script setup lang="ts">
import { getVideoById } from '~/data/videos'

const props = defineProps<{
  id?: string
  ytId?: string
  igUrl?: string
  title?: string
  hook?: string
  aspect?: '9/16' | '16/9'
}>()

const isPlaying = ref(false)

const preset = computed(() => (props.id ? getVideoById(props.id) : null))

const resolvedYtId = computed(() => props.ytId || preset.value?.ytId || null)
const resolvedIgUrl = computed(() => props.igUrl || preset.value?.igUrl || null)
const resolvedTitle = computed(() => props.title || preset.value?.title || 'Watch Video')
const resolvedHook = computed(() => props.hook || preset.value?.hook || '')
const resolvedCat = computed(() => preset.value?.cat || 'Visual Essay')
const resolvedGradient = computed(
  () => preset.value?.gradient || 'linear-gradient(155deg, #090d16 0%, #1d4ed8 55%, #0ea5e9 100%)'
)
const thumbnailUrl = computed(() =>
  resolvedYtId.value ? `https://i.ytimg.com/vi/${resolvedYtId.value}/hqdefault.jpg` : null
)
const isPortrait = computed(() => (props.aspect ?? (preset.value?.isLongForm ? '16/9' : '9/16')) === '9/16')
</script>

<template>
  <div
    v-if="resolvedYtId || resolvedIgUrl"
    class="rd-glass not-prose my-8 rounded-[24px] p-4 sm:p-5"
  >
    <div
      :class="isPortrait
        ? 'grid grid-cols-1 gap-5 sm:grid-cols-[240px_minmax(0,1fr)] sm:items-center'
        : 'flex flex-col gap-4'"
    >
      <!-- Player / Facade -->
      <div
        class="relative mx-auto w-full overflow-hidden rounded-[18px] border border-[var(--rd-glass-border-strong)] bg-black"
        :class="isPortrait ? 'aspect-[9/16] max-w-[240px]' : 'aspect-video'"
      >
        <iframe
          v-if="isPlaying && resolvedYtId"
          :src="`https://www.youtube-nocookie.com/embed/${resolvedYtId}?autoplay=1&rel=0&modestbranding=1`"
          :title="resolvedTitle"
          class="size-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        />

        <button
          v-else-if="resolvedYtId"
          type="button"
          class="group relative flex size-full items-center justify-center text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          :style="{ background: resolvedGradient }"
          :aria-label="`Play ${resolvedTitle}`"
          @click="isPlaying = true"
        >
          <img
            v-if="thumbnailUrl"
            :src="thumbnailUrl"
            :alt="resolvedTitle"
            loading="lazy"
            class="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
          >
          <div class="absolute inset-0 bg-black/35 transition group-hover:bg-black/25" />
          <span class="relative z-10 grid size-14 place-items-center rounded-full border border-white/30 bg-black/55 text-white shadow-xl backdrop-blur-md transition group-hover:scale-110">
            <UIcon
              name="i-lucide-play"
              class="ml-0.5 size-6 fill-current"
            />
          </span>
        </button>

        <a
          v-else-if="resolvedIgUrl"
          :href="resolvedIgUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative flex size-full flex-col items-center justify-center gap-3 p-5 text-center text-white"
          :style="{ background: resolvedGradient }"
          :aria-label="`Watch ${resolvedTitle} on Instagram`"
        >
          <span class="grid size-14 place-items-center rounded-full border border-white/30 bg-black/45 backdrop-blur-md transition group-hover:scale-110">
            <UIcon
              name="i-simple-icons-instagram"
              class="size-6"
            />
          </span>
          <span class="font-mono text-[11px] font-semibold tracking-wider uppercase opacity-90">
            Watch on Instagram
          </span>
        </a>
      </div>

      <!-- Details & Actions -->
      <div class="flex min-w-0 flex-col gap-3">
        <span class="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
          {{ resolvedCat }}
        </span>
        <h3 class="text-xl leading-snug font-bold tracking-tight text-[var(--rd-text)] sm:text-2xl">
          {{ resolvedTitle }}
        </h3>
        <p
          v-if="resolvedHook"
          class="text-sm leading-relaxed text-[var(--rd-text-secondary)]"
        >
          {{ resolvedHook }}
        </p>

        <div class="mt-1 flex flex-wrap items-center gap-2.5">
          <button
            v-if="resolvedYtId && !isPlaying"
            type="button"
            class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-4 py-2 text-xs font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
            @click="isPlaying = true"
          >
            <UIcon
              name="i-lucide-play"
              class="size-3.5 fill-current"
            />
            Play Inline
          </button>

          <a
            v-if="resolvedIgUrl"
            :href="resolvedIgUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-4 py-2 text-xs font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
          >
            <UIcon
              name="i-simple-icons-instagram"
              class="size-3.5"
            />
            Instagram
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5 text-[var(--rd-text-tertiary)]"
            />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

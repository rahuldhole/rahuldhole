<script setup lang="ts">
import type { VideoEssay } from '~/data/videos'

const props = withDefaults(defineProps<{
  video: VideoEssay
  headingTag?: 'h2' | 'h3'
}>(), {
  headingTag: 'h3'
})

const emit = defineEmits<{
  select: [video: VideoEssay]
}>()

const imgRef = ref<HTMLImageElement | null>(null)
const thumbnailLoaded = ref(false)
const thumbnailFailed = ref(false)

const thumbnailUrl = computed(() => {
  if (!props.video.ytId || thumbnailFailed.value) return null
  return `https://i.ytimg.com/vi/${props.video.ytId}/hqdefault.jpg`
})

onMounted(() => {
  if (imgRef.value?.complete && imgRef.value.naturalWidth > 0) {
    thumbnailLoaded.value = true
  }
})

watch(() => props.video.ytId, () => {
  thumbnailLoaded.value = false
  thumbnailFailed.value = false
})

function onLoad(event: Event) {
  const img = event.target as HTMLImageElement | null
  if (img && img.naturalWidth > 0) {
    thumbnailLoaded.value = true
  } else {
    thumbnailFailed.value = true
  }
}

function onError() {
  thumbnailFailed.value = true
}
</script>

<template>
  <button
    type="button"
    class="group relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 p-4 text-left text-white transition duration-300 hover:-translate-y-1 hover:border-white/35 hover:shadow-2xl"
    @click="emit('select', video)"
  >
    <div
      class="absolute inset-0 z-0 transition duration-500 group-hover:scale-105"
      :style="{ background: video.gradient }"
    />

    <img
      v-if="thumbnailUrl"
      ref="imgRef"
      :src="thumbnailUrl"
      :alt="video.title"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 z-0 size-full object-cover transition duration-500 group-hover:scale-105"
      :class="thumbnailLoaded ? 'opacity-100' : 'opacity-0'"
      @load="onLoad"
      @error="onError"
    >

    <div
      v-if="!thumbnailUrl || !thumbnailLoaded"
      class="pointer-events-none absolute top-[18%] -right-3 z-0 text-[88px] leading-none font-extrabold tracking-tighter opacity-15"
    >
      {{ video.glyph }}
    </div>

    <div
      class="absolute inset-0 z-[1]"
      style="background: linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.08) 42%, rgba(0,0,0,0.84) 100%)"
    />

    <div class="relative z-[2] flex w-full items-center justify-between gap-2">
      <span class="rounded-full border border-white/20 bg-zinc-950/50 px-2 py-1 font-mono text-[9.5px] font-semibold tracking-wider uppercase backdrop-blur-md">
        {{ video.cat }}
      </span>
      <span class="grid size-8 place-items-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white group-hover:text-zinc-950">
        <UIcon
          name="i-lucide-play"
          class="size-3.5 fill-current"
        />
      </span>
    </div>

    <div class="relative z-[2] w-full">
      <component
        :is="headingTag"
        class="mb-1.5 text-[15.5px] leading-snug font-bold tracking-tight"
      >
        {{ video.title }}
      </component>
      <p class="mb-2.5 text-[11.5px] leading-relaxed text-white/80">
        {{ video.hook }}
      </p>
      <div class="flex items-center justify-between font-mono text-[10px] text-white/80">
        <span>{{ video.ytId && video.igUrl ? 'YouTube · IG' : (video.ytId ? 'YouTube' : 'IG Reel') }}</span>
        <span
          v-if="video.companionLabel"
          class="rounded-full bg-white/15 px-2 py-0.5 font-semibold text-white backdrop-blur-sm"
        >
          {{ video.companionType === 'essay' ? 'Essay' : 'App' }}
        </span>
        <span v-else>{{ video.duration || (video.cat === 'Evolution in 10s' ? '10s' : (video.isLongForm ? 'Video' : 'Short')) }}</span>
      </div>
    </div>
  </button>
</template>

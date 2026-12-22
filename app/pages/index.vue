<script setup lang="ts">
import {
  FLAGSHIP_STUDIES,
  VIDEO_CATEGORIES,
  VIDEO_ESSAYS,
  resolveCompanionVideoForPost,
  getCompanionVideoForProject,
  type FlagshipCaseStudy,
  type VideoCategory,
  type VideoEssay
} from '~/data/videos'

const { data: page } = await useAsyncData('index', () => queryCollection('index').first())
const { data: projects } = await useAsyncData('home-projects', () =>
  queryCollection('projects').order('category_rank', 'ASC').order('rank', 'ASC').all()
)
const { data: posts } = await useAsyncData('home-posts', () => queryCollection('posts').all(), {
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
const keywords = page.value?.seo?.keywords

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  keywords: keywords as string | undefined
})

const activeStudy = ref<FlagshipCaseStudy | null>(null)
const activeVideo = ref<VideoEssay | null>(null)

const selectedVideoCat = ref<VideoCategory>('All')
const filteredVideos = computed(() => {
  if (selectedVideoCat.value === 'All') return VIDEO_ESSAYS
  return VIDEO_ESSAYS.filter(v => v.cat === selectedVideoCat.value)
})

const shelfRef = ref<HTMLElement | null>(null)
function scrollShelf(delta: number) {
  shelfRef.value?.scrollBy({ left: delta, behavior: 'smooth' })
}

function isSpotlightTool(title: string) {
  const lower = title.toLowerCase()
  return lower.includes('karya sutra') || lower.includes('html playground')
}

const toolProjects = computed(() => {
  const list = (projects.value || [])
    .filter(p => !p.title.toLowerCase().includes('neoncv') && !p.title.toLowerCase().includes('gatha'))
  return [...list]
    .sort((a, b) => {
      const aPri = a.title.toLowerCase().includes('karya sutra') ? 0 : (a.title.toLowerCase().includes('html playground') ? 1 : 2)
      const bPri = b.title.toLowerCase().includes('karya sutra') ? 0 : (b.title.toLowerCase().includes('html playground') ? 1 : 2)
      return aPri - bPri
    })
    .slice(0, 6)
})

const WRITING_TRACKS = ['Featured', 'Postmortems', 'Homelab', 'Cloud & DevOps', 'AI & Economy', 'Bloopers'] as const
type WritingTrack = typeof WRITING_TRACKS[number]
const selectedTrack = ref<WritingTrack>('Featured')

function matchesTrack(badgeLabel: string | undefined, track: WritingTrack) {
  const label = (badgeLabel || '').toLowerCase()
  if (track === 'Postmortems') return label.includes('postmortem')
  if (track === 'Homelab') return label.includes('homelab') || label.includes('proxmox') || label.includes('linux')
  if (track === 'Cloud & DevOps') return label.includes('cloud') || label.includes('devops') || label.includes('git') || label.includes('security') || label.includes('network')
  if (track === 'AI & Economy') return /\bai\b|economy/.test(label)
  if (track === 'Bloopers') return label.includes('blooper')
  return true
}

const filteredPosts = computed(() => {
  const list = posts.value || []
  if (selectedTrack.value === 'Featured') {
    const pinned = list.filter(p => p.pinned)
    return (pinned.length >= 4 ? pinned : list).slice(0, 6)
  }
  return list.filter(p => matchesTrack(p.badge?.label, selectedTrack.value)).slice(0, 8)
})

function openVideoById(id: string) {
  const found = VIDEO_ESSAYS.find(v => v.id === id)
  if (found) activeVideo.value = found
}

function getToolIcon(title: string) {
  const t = title.toLowerCase()
  if (t.includes('streak')) return 'i-lucide-flame'
  if (t.includes('openapi')) return 'i-lucide-braces'
  if (t.includes('html')) return 'i-lucide-code-2'
  if (t.includes('karya')) return 'i-lucide-compass'
  if (t.includes('http') || t.includes('file')) return 'i-lucide-folder-sync'
  if (t.includes('xenv')) return 'i-lucide-terminal'
  return 'i-lucide-box'
}
</script>

<template>
  <div v-if="page">
    <!-- Hero + Spotify-style 2×3 Quick-Jump Shelf -->
    <section class="pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div class="rd-container">
        <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-3.5 py-1.5 text-xs text-[var(--rd-text-secondary)]">
          <span class="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)]" />
          <span>Available for select projects · Paris, FR</span>
        </div>

        <div class="max-w-3xl">
          <h1 class="mb-5 text-4xl leading-[1.03] font-bold tracking-[-0.04em] text-[var(--rd-text)] sm:text-6xl">
            Rahul Dhole<br>
            <span class="font-medium text-[var(--rd-text-secondary)]">Full-Stack Generalist, Product Builder &amp; Systems Engineer.</span>
          </h1>
          <p class="mb-8 max-w-[600px] text-base leading-relaxed text-[var(--rd-text-secondary)] sm:text-lg">
            I ship AI products, resilient full-stack platforms, and developer tools—and distill big ideas in AI, science, and philosophy into 60-second visual essays.
          </p>
          <div class="mb-12 flex flex-wrap items-center gap-3">
            <a
              href="https://calendly.com/rahuldhole/rdv"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full bg-[var(--rd-accent)] px-6 py-3 text-sm font-semibold text-[var(--rd-accent-ink)] shadow-lg transition hover:-translate-y-0.5 hover:opacity-90"
            >
              Book a Call
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4"
              />
            </a>
            <NuxtLink
              to="/projects"
              class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-5 py-3 text-sm font-medium text-[var(--rd-text)] transition hover:-translate-y-0.5 hover:bg-[var(--rd-surface-hover)]"
            >
              Explore Work
            </NuxtLink>
          </div>
        </div>

        <div class="mb-3 flex items-center justify-between font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
          <span>Quick Jump</span>
          <span>6 Highlights</span>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            class="rd-glass group flex items-center gap-3 rounded-[14px] p-2.5 pr-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
            @click="activeStudy = FLAGSHIP_STUDIES.neoncv"
          >
            <div
              class="grid size-12 shrink-0 place-items-center rounded-[10px] text-sm font-bold text-white"
              style="background:linear-gradient(135deg,#2563eb,#7c3aed)"
            >
              N
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[13.5px] font-semibold tracking-tight text-[var(--rd-text)]">
                NeonCV.ai
              </div>
              <div class="truncate text-[11.5px] text-[var(--rd-text-secondary)]">
                AI SaaS · Flagship
              </div>
            </div>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 shrink-0 text-[var(--rd-text-tertiary)] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </button>

          <button
            type="button"
            class="rd-glass group flex items-center gap-3 rounded-[14px] p-2.5 pr-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
            @click="activeStudy = FLAGSHIP_STUDIES.gatha"
          >
            <div
              class="grid size-12 shrink-0 place-items-center rounded-[10px] text-sm font-bold text-white"
              style="background:linear-gradient(135deg,#b45309,#451a03)"
            >
              G
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[13.5px] font-semibold tracking-tight text-[var(--rd-text)]">
                Gatha Jewels
              </div>
              <div class="truncate text-[11.5px] text-[var(--rd-text-secondary)]">
                Luxury E-Commerce · VTO
              </div>
            </div>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 shrink-0 text-[var(--rd-text-tertiary)] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </button>

          <button
            type="button"
            class="rd-glass group flex items-center gap-3 rounded-[14px] p-2.5 pr-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
            @click="openVideoById('ai-endgame')"
          >
            <div
              class="grid size-12 shrink-0 place-items-center rounded-[10px] text-white"
              style="background:linear-gradient(135deg,#0f172a,#38bdf8)"
            >
              <UIcon
                name="i-lucide-play"
                class="size-4 fill-current"
              />
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[13.5px] font-semibold tracking-tight text-[var(--rd-text)]">
                The AI Endgame
              </div>
              <div class="truncate text-[11.5px] text-[var(--rd-text-secondary)]">
                Essay + 60s Short
              </div>
            </div>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 shrink-0 text-[var(--rd-text-tertiary)] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </button>

          <NuxtLink
            to="/blog/adding-nvidia-gpu-to-dell-r630-poweredge"
            class="rd-glass group flex items-center gap-3 rounded-[14px] p-2.5 pr-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
          >
            <div
              class="grid size-12 shrink-0 place-items-center rounded-[10px] text-xs font-bold text-white"
              style="background:linear-gradient(135deg,#065f46,#022c22)"
            >
              R6
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[13.5px] font-semibold tracking-tight text-[var(--rd-text)]">1U Dell R630 Homelab</div>
              <div class="truncate text-[11.5px] text-[var(--rd-text-secondary)]">GPU · Proxmox · LLMs</div>
            </div>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 shrink-0 text-[var(--rd-text-tertiary)] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </NuxtLink>

          <NuxtLink
            to="/watch"
            class="rd-glass group flex items-center gap-3 rounded-[14px] p-2.5 pr-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
          >
            <div
              class="grid size-12 shrink-0 place-items-center rounded-[10px] font-mono text-[11px] font-bold text-white"
              style="background:linear-gradient(135deg,#4f46e5,#db2777)"
            >
              9:16
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[13.5px] font-semibold tracking-tight text-[var(--rd-text)]">60-Second Visual Essays</div>
              <div class="truncate text-[11.5px] text-[var(--rd-text-secondary)]">Curated Reels &amp; Shorts</div>
            </div>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 shrink-0 text-[var(--rd-text-tertiary)] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </NuxtLink>

          <NuxtLink
            to="/about"
            class="rd-glass group flex items-center gap-3 rounded-[14px] p-2.5 pr-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
          >
            <div
              class="grid size-12 shrink-0 place-items-center rounded-[10px] text-white"
              style="background:linear-gradient(135deg,#7c2d12,#be185d)"
            >
              <UIcon
                name="i-lucide-sparkles"
                class="size-4"
              />
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[13.5px] font-semibold tracking-tight text-[var(--rd-text)]">Beyond the Keyboard</div>
              <div class="truncate text-[11.5px] text-[var(--rd-text-secondary)]">Dance @rahul_pulse_ · Paris</div>
            </div>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 shrink-0 text-[var(--rd-text-tertiary)] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 01 · Flagship Work -->
    <section
      id="work"
      class="py-16"
    >
      <div class="rd-container">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div class="mb-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
              01 · Selected Work
            </div>
            <h2 class="text-3xl font-bold tracking-[-0.03em] text-[var(--rd-text)] sm:text-4xl">
              Flagships &amp; Craft
            </h2>
            <p class="mt-1.5 max-w-lg text-sm text-[var(--rd-text-secondary)]">
              Click a flagship to open its case-study sheet without leaving the page.
            </p>
          </div>
          <NuxtLink
            to="/projects"
            class="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
          >
            View all {{ projects?.length || 14 }} projects
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5"
            />
          </NuxtLink>
        </div>

        <div class="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <button
            type="button"
            class="rd-glass group flex min-h-[340px] flex-col justify-between rounded-[28px] p-6 text-left transition hover:-translate-y-1 hover:border-[var(--rd-glass-border-strong)] sm:p-7"
            @click="activeStudy = FLAGSHIP_STUDIES.neoncv"
          >
            <div>
              <div
                class="mb-6 flex h-40 items-center justify-center overflow-hidden rounded-[18px] border border-white/10"
                style="background: radial-gradient(circle at 20% 20%, rgba(56,189,248,0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.32), transparent 52%), linear-gradient(145deg,#0b1120,#111827 60%,#1e1b4b)"
              >
                <div class="w-[82%] rounded-xl border border-white/15 bg-zinc-950/65 p-3.5 text-white shadow-xl backdrop-blur-md transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
                  <div class="mb-2.5 flex items-center justify-between text-[10.5px] text-white/65">
                    <div class="flex gap-1">
                      <span class="size-1.5 rounded-full bg-white/30" />
                      <span class="size-1.5 rounded-full bg-white/30" />
                      <span class="size-1.5 rounded-full bg-white/30" />
                    </div>
                    <span class="flex items-center gap-2 font-mono">
                      <img
                        v-if="FLAGSHIP_STUDIES.neoncv.logo"
                        :src="FLAGSHIP_STUDIES.neoncv.logo"
                        alt="NeonCV.ai logo"
                        class="h-4 w-auto object-contain"
                      >
                      <span>neoncv.ai</span>
                    </span>
                  </div>
                  <div class="mb-2 text-[13px] font-bold tracking-tight">
                    AI Resume · Auto Tracker · Huddle
                  </div>
                  <div class="space-y-1.5">
                    <div
                      class="h-1.5 w-[92%] rounded-full"
                      style="background:linear-gradient(90deg,rgba(56,189,248,0.7),rgba(168,85,247,0.5))"
                    />
                    <div class="h-1.5 w-[74%] rounded-full bg-white/15" />
                    <div class="h-1.5 w-[56%] rounded-full bg-white/15" />
                  </div>
                </div>
              </div>

              <div class="mb-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
                Commercial Product · Founder
              </div>
              <h3 class="mb-2 text-2xl font-bold tracking-tight text-[var(--rd-text)]">
                NeonCV.ai
              </h3>
              <p class="mb-4 text-sm leading-relaxed text-[var(--rd-text-secondary)]">
                An end-to-end AI career copilot: tailored resume generation, automated job tracking, company-specific Huddle chats, and an AI interview assistant.
              </p>
              <div class="mb-5 flex flex-wrap gap-1.5">
                <span
                  v-for="tag in ['AI SaaS', 'Full-Stack', 'cvbuilder.io', '@neoncv.ai_']"
                  :key="tag"
                  class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--rd-text-secondary)]"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            <div class="flex items-center justify-between border-t border-[var(--rd-glass-border)] pt-3.5 text-[13px] font-semibold text-[var(--rd-text)]">
              <span class="font-medium text-[var(--rd-text-secondary)]">Product Case Study</span>
              <span class="inline-flex items-center gap-1.5 transition-all group-hover:gap-2.5">
                Open Sheet <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5"
                />
              </span>
            </div>
          </button>

          <button
            type="button"
            class="rd-glass group flex min-h-[340px] flex-col justify-between rounded-[28px] p-6 text-left transition hover:-translate-y-1 hover:border-[var(--rd-glass-border-strong)] sm:p-7"
            @click="activeStudy = FLAGSHIP_STUDIES.gatha"
          >
            <div>
              <div
                class="mb-6 flex h-40 items-center justify-center overflow-hidden rounded-[18px] border border-white/10"
                style="background: radial-gradient(circle at 25% 25%, rgba(245,158,11,0.3), transparent 48%), radial-gradient(circle at 78% 75%, rgba(217,119,6,0.22), transparent 52%), linear-gradient(145deg,#1c1917,#292524 60%,#422006)"
              >
                <div class="w-[82%] rounded-xl border border-white/15 bg-zinc-950/65 p-3.5 text-white shadow-xl backdrop-blur-md transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
                  <div class="mb-2.5 flex items-center justify-between text-[10.5px] text-white/65">
                    <div class="flex gap-1">
                      <span class="size-1.5 rounded-full bg-white/30" />
                      <span class="size-1.5 rounded-full bg-white/30" />
                      <span class="size-1.5 rounded-full bg-white/30" />
                    </div>
                    <span class="flex items-center gap-2 font-mono">
                      <img
                        v-if="FLAGSHIP_STUDIES.gatha.logo"
                        :src="FLAGSHIP_STUDIES.gatha.logo"
                        alt="Gatha Jewels logo"
                        class="h-4 w-auto object-contain"
                      >
                      <span>gathajewels.com</span>
                    </span>
                  </div>
                  <div class="mb-2 text-[13px] font-bold tracking-tight">
                    Luxury Storefront · Video Try-On
                  </div>
                  <div class="space-y-1.5">
                    <div
                      class="h-1.5 w-[88%] rounded-full"
                      style="background:linear-gradient(90deg,rgba(245,158,11,0.75),rgba(217,119,6,0.35))"
                    />
                    <div class="h-1.5 w-[66%] rounded-full bg-white/15" />
                    <div class="h-1.5 w-[48%] rounded-full bg-white/15" />
                  </div>
                </div>
              </div>

              <div class="mb-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
                Client Project · End-to-End
              </div>
              <h3 class="mb-2 text-2xl font-bold tracking-tight text-[var(--rd-text)]">
                Gatha Jewels
              </h3>
              <p class="mb-4 text-sm leading-relaxed text-[var(--rd-text-secondary)]">
                A bespoke luxury e-commerce experience built from the ground up with custom WooCommerce architecture and an immersive Video Try-On (VTO) flow.
              </p>
              <div class="mb-5 flex flex-wrap gap-1.5">
                <span
                  v-for="tag in ['WooCommerce', 'Custom Theme', 'Video Try-On', 'Luxury Retail']"
                  :key="tag"
                  class="rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--rd-text-secondary)]"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
            <div class="flex items-center justify-between border-t border-[var(--rd-glass-border)] pt-3.5 text-[13px] font-semibold text-[var(--rd-text)]">
              <span class="font-medium text-[var(--rd-text-secondary)]">Client Case Study</span>
              <span class="inline-flex items-center gap-1.5 transition-all group-hover:gap-2.5">
                Open Sheet <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5"
                />
              </span>
            </div>
          </button>
        </div>

        <div class="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase">
            Open-Source &amp; Developer Tools
          </span>
          <a
            href="https://github.com/users/rahuldhole/projects/20"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
          >
            <UIcon
              name="i-simple-icons-github"
              class="size-3"
            />
            OSS Roadmap
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3 text-[var(--rd-text-tertiary)]"
            />
          </a>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="tool in toolProjects"
            :key="tool.title"
            class="rd-glass flex flex-col gap-2.5 rounded-[20px] p-4.5 transition hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
          >
            <div class="flex items-center justify-between gap-2">
              <div
                v-if="tool.image"
                class="grid size-8 place-items-center overflow-hidden rounded-[10px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] p-1"
              >
                <img
                  :src="tool.image"
                  :alt="`${tool.title} icon`"
                  class="size-full object-contain"
                >
              </div>
              <div
                v-else
                class="grid size-8 place-items-center rounded-[10px] border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)]"
              >
                <UIcon
                  :name="getToolIcon(tool.title)"
                  class="size-4"
                />
              </div>
              <span
                class="rounded-full border px-2 py-0.5 font-mono text-[10px]"
                :class="isSpotlightTool(tool.title)
                  ? 'border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] font-semibold text-[var(--rd-text)]'
                  : 'border-[var(--rd-glass-border)] text-[var(--rd-text-tertiary)]'"
              >
                {{ getCompanionVideoForProject(tool.title)
                  ? 'Featured · Reel'
                  : (isSpotlightTool(tool.title)
                    ? 'Featured'
                    : (tool.category === 'Actively Maintained' ? 'Active' : 'Tool')) }}
              </span>
            </div>
            <h4 class="text-[15px] font-semibold tracking-tight text-[var(--rd-text)]">
              {{ tool.title }}
            </h4>
            <p class="line-clamp-2 flex-1 text-[13px] leading-relaxed text-[var(--rd-text-secondary)]">
              {{ tool.description }}
            </p>
            <div class="flex items-center justify-between gap-2 border-t border-[var(--rd-glass-border)] pt-2.5 text-xs font-medium">
              <a
                :href="tool.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
              >
                Visit <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-3.5"
                />
              </a>
              <button
                v-if="getCompanionVideoForProject(tool.title)"
                type="button"
                class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
                @click="activeVideo = getCompanionVideoForProject(tool.title)"
              >
                <UIcon
                  name="i-lucide-play"
                  class="size-3 fill-current"
                />
                Watch Reel
              </button>
              <span
                v-else
                class="font-mono text-[10.5px] text-[var(--rd-text-tertiary)]"
              >
                {{ tool.tags?.filter(Boolean).slice(0, 2).join(' · ') }}
              </span>
            </div>
          </div>
        </div>

        <div class="mt-12">
          <Gist :max-items="4" />
        </div>
      </div>
    </section>

    <!-- 02 · 60-Second Visual Essays -->
    <section
      id="watch"
      class="py-16"
    >
      <div class="rd-container">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div class="mb-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
              02 · Watch
            </div>
            <h2 class="text-3xl font-bold tracking-[-0.03em] text-[var(--rd-text)] sm:text-4xl">
              60-Second Visual Essays
            </h2>
            <p class="mt-1.5 max-w-lg text-sm text-[var(--rd-text-secondary)]">
              Curated explainers on AI, philosophy, science myths, and shipped products. Zero heavy embeds—plays lazily in a theater modal.
            </p>
          </div>
          <div class="rd-scrollbar-none max-w-full overflow-x-auto">
            <div class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-seg-bg)] p-1 whitespace-nowrap">
              <button
                v-for="cat in VIDEO_CATEGORIES"
                :key="cat"
                type="button"
                class="rounded-full px-3.5 py-1.5 text-xs font-medium transition"
                :class="selectedVideoCat === cat
                  ? 'bg-[var(--rd-seg-active)] font-semibold text-[var(--rd-text)] shadow-sm'
                  : 'text-[var(--rd-text-secondary)] hover:text-[var(--rd-text)]'"
                @click="selectedVideoCat = cat"
              >
                {{ cat }}
              </button>
            </div>
          </div>
        </div>

        <div
          ref="shelfRef"
          :class="selectedVideoCat === 'All'
            ? 'rd-scrollbar-thin flex gap-3.5 overflow-x-auto pb-4 pt-1 snap-x snap-proximity'
            : 'grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'"
        >
          <VideoEssayCard
            v-for="video in filteredVideos"
            :key="video.id"
            :video="video"
            :class="selectedVideoCat === 'All' ? 'w-[218px] shrink-0 snap-start' : 'w-full'"
            @select="activeVideo = $event"
          />
        </div>

        <div class="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--rd-text-tertiary)]">
          <div class="flex items-center gap-3">
            <span class="font-mono">{{ filteredVideos.length }} curated essays</span>
            <NuxtLink
              to="/watch"
              class="inline-flex items-center gap-1 font-medium text-[var(--rd-text-secondary)] hover:text-[var(--rd-text)]"
            >
              Open full gallery <UIcon
                name="i-lucide-arrow-right"
                class="size-3"
              />
            </NuxtLink>
          </div>
          <div
            v-if="selectedVideoCat === 'All'"
            class="flex gap-1.5"
          >
            <button
              type="button"
              class="grid size-8 place-items-center rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)] transition hover:border-[var(--rd-glass-border-strong)]"
              aria-label="Scroll left"
              @click="scrollShelf(-460)"
            >
              <UIcon
                name="i-lucide-arrow-left"
                class="size-3.5"
              />
            </button>
            <button
              type="button"
              class="grid size-8 place-items-center rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] text-[var(--rd-text)] transition hover:border-[var(--rd-glass-border-strong)]"
              aria-label="Scroll right"
              @click="scrollShelf(460)"
            >
              <UIcon
                name="i-lucide-arrow-right"
                class="size-3.5"
              />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 · Deep Writing -->
    <section
      id="writing"
      class="py-16"
    >
      <div class="rd-container">
        <div class="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div class="mb-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
              03 · Writing
            </div>
            <h2 class="text-3xl font-bold tracking-[-0.03em] text-[var(--rd-text)] sm:text-4xl">
              Postmortems, Essays &amp; Hard Lessons
            </h2>
            <p class="mt-1.5 max-w-lg text-sm text-[var(--rd-text-secondary)]">
              Curated from {{ posts?.length || 39 }} published articles. Filter by track—or jump straight to companion 60-second explainers.
            </p>
          </div>
          <div class="rd-scrollbar-none max-w-full overflow-x-auto">
            <div class="inline-flex items-center gap-1 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-seg-bg)] p-1 whitespace-nowrap">
              <button
                v-for="track in WRITING_TRACKS"
                :key="track"
                type="button"
                class="rounded-full px-3.5 py-1.5 text-xs font-medium transition"
                :class="selectedTrack === track
                  ? 'bg-[var(--rd-seg-active)] font-semibold text-[var(--rd-text)] shadow-sm'
                  : 'text-[var(--rd-text-secondary)] hover:text-[var(--rd-text)]'"
                @click="selectedTrack = track"
              >
                {{ track }}
              </button>
            </div>
          </div>
        </div>

        <div class="rd-glass overflow-hidden rounded-[26px]">
          <div
            v-for="post in filteredPosts"
            :key="post.path"
            class="grid grid-cols-1 items-center gap-2 border-b border-[var(--rd-glass-border)] px-5 py-4.5 transition last:border-b-0 hover:bg-[var(--rd-pill-bg)] sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:gap-5 sm:px-6"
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

        <div class="mt-5 flex justify-end">
          <NuxtLink
            to="/blog"
            class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-4 py-2 text-xs font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
          >
            Browse all {{ posts?.length || 39 }} articles
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5"
            />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 04 · About & Off-Duty Bento -->
    <section
      id="about"
      class="py-16"
    >
      <div class="rd-container">
        <div class="mb-7">
          <div class="mb-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--rd-text-tertiary)] uppercase">
            04 · About
          </div>
          <h2 class="text-3xl font-bold tracking-[-0.03em] text-[var(--rd-text)] sm:text-4xl">
            Engineer First. Polymath Always.
          </h2>
        </div>

        <div class="grid grid-cols-1 gap-4 lg:grid-cols-[1.45fr_1fr_1fr]">
          <div class="rd-glass flex flex-col justify-between gap-5 rounded-[26px] p-6">
            <div>
              <div class="mb-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
                Paris, France · M.Sc. Computer Science
              </div>
              <h3 class="mb-2.5 text-lg font-bold tracking-tight text-[var(--rd-text)]">
                Turning complex systems into calm software.
              </h3>
              <p class="text-[13.5px] leading-relaxed text-[var(--rd-text-secondary)]">
                I'm a stack-agnostic generalist—shipping across TypeScript (React/Next.js, Vue/Nuxt), Ruby on Rails, Python, PHP, and Cloud/Linux infrastructure—with a bias toward API-first design, sharp developer experience, and owning systems end-to-end from bare metal to UI polish.
              </p>
            </div>
            <div class="space-y-2.5">
              <div
                v-for="item in (page.experience?.items || [])"
                :key="item.company.name"
                class="flex items-baseline justify-between gap-3 border-t border-[var(--rd-glass-border)] pt-2.5 text-[13px]"
              >
                <strong class="font-semibold text-[var(--rd-text)]">{{ item.company.name }} · {{ item.position }}</strong>
                <span class="shrink-0 font-mono text-[11px] text-[var(--rd-text-tertiary)]">{{ item.date }}</span>
              </div>
            </div>
          </div>

          <div class="rd-glass flex flex-col justify-between gap-5 rounded-[26px] p-6">
            <div>
              <div class="mb-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
                Hardware Lab
              </div>
              <h3 class="mb-2.5 text-lg font-bold tracking-tight text-[var(--rd-text)]">
                1U Dell R630 &amp; Local LLMs
              </h3>
              <p class="text-[13.5px] leading-relaxed text-[var(--rd-text-secondary)]">
                I run a self-hosted homelab rack for experiments in Proxmox GPU passthrough, Tesla T4 thermals, self-hosted services, and cutting cloud bills down to earth.
              </p>
            </div>
            <NuxtLink
              to="/blog/adding-nvidia-gpu-to-dell-r630-poweredge"
              class="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
            >
              Read Homelab Logs
              <UIcon
                name="i-lucide-arrow-right"
                class="size-3"
              />
            </NuxtLink>
          </div>

          <div
            class="rd-glass flex flex-col justify-between gap-5 rounded-[26px] p-6"
            style="background: radial-gradient(circle at 85% 15%, rgba(236,72,153,0.13), transparent 55%), radial-gradient(circle at 10% 90%, rgba(168,85,247,0.11), transparent 55%), var(--rd-glass-bg)"
          >
            <div>
              <div class="mb-2 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-tertiary)] uppercase">
                Off-Duty · Movement
              </div>
              <h3 class="mb-2.5 text-lg font-bold tracking-tight text-[var(--rd-text)]">
                When the terminal closes.
              </h3>
              <p class="text-[13.5px] leading-relaxed text-[var(--rd-text-secondary)]">
                Outside engineering and essays, I share dance reels on a separate corner of the internet. Not the primary headline—just proof there’s a human behind the code.
              </p>
            </div>
            <a
              href="https://www.instagram.com/rahul_pulse_/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--rd-text)] transition hover:bg-[var(--rd-accent)] hover:text-[var(--rd-accent-ink)]"
            >
              @rahul_pulse_
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-3"
              />
            </a>
          </div>
        </div>
      </div>
    </section>

    <ProjectCaseSheet
      :study="activeStudy"
      @close="activeStudy = null"
    />
    <VideoTheaterModal
      :video="activeVideo"
      @close="activeVideo = null"
    />
  </div>
</template>

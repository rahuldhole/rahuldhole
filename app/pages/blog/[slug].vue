<script setup lang="ts">
import { resolveCompanionVideoForPost, type VideoEssay } from '~/data/videos'

const route = useRoute()
const colorMode = useColorMode()
const activeVideo = ref<VideoEssay | null>(null)
const companionVideo = computed(() => resolveCompanionVideoForPost(post.value))

const giscusTheme = computed(() => colorMode.value === 'dark' ? 'dark' : 'light')

const { data: post } = await useAsyncData(route.path, () => queryCollection('posts').path(route.path).first())
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const { data: surround } = await useAsyncData(`surround-${route.params.slug}`, () => {
  return queryCollectionItemSurroundings('posts', route.path, {
    fields: ['description', 'imageComponent', 'seoImage']
  })
})

const title = post.value.seo?.title || post.value.title
const description = post.value.seo?.description || post.value.description

const seoImageUrl = (typeof post.value.seoImage === 'string' ? post.value.seoImage : post.value.seoImage?.src) as string | undefined
const imageUrl = (typeof post.value.image === 'string' ? post.value.image : post.value.image?.src) as string | undefined

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  keywords: (post.value.seo as { keywords?: string } | undefined)?.keywords || post.value.badge?.label,
  ogImage: seoImageUrl || imageUrl || 'https://rahuldhole.com/profile.png',
  twitterImage: seoImageUrl || imageUrl || 'https://rahuldhole.com/profile.png'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': title,
        'description': description,
        'image': seoImageUrl || imageUrl || 'https://rahuldhole.com/profile.png',
        'datePublished': post.value.date,
        'author': {
          '@type': 'Person',
          'name': post.value.authors?.[0]?.name || 'Rahul Dhole'
        }
      })
    }
  ]
})

if (seoImageUrl) {
  defineOgImage({
    url: seoImageUrl
  })
} else if (imageUrl) {
  defineOgImage({
    url: imageUrl
  })
} else {
  defineOgImageComponent('Saas', {
    headline: 'Blog'
  })
}
</script>

<template>
  <section
    v-if="post"
    class="py-14 sm:py-20"
  >
    <div class="rd-container max-w-5xl">
      <div class="mb-8">
        <NuxtLink
          to="/blog"
          class="mb-6 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--rd-text-secondary)] transition hover:text-[var(--rd-text)]"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-3.5"
          />
          Back to Writing
        </NuxtLink>

        <div class="mb-4 flex flex-wrap items-center gap-2.5">
          <span
            v-if="post.badge?.label"
            class="rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[var(--rd-text-secondary)] uppercase"
          >
            {{ post.badge.label }}
          </span>
          <time class="font-mono text-xs text-[var(--rd-text-tertiary)]">
            {{ new Date(post.date).toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric' }) }}
          </time>
        </div>

        <h1 class="mb-4 text-3xl leading-tight font-bold tracking-[-0.035em] text-[var(--rd-text)] sm:text-5xl">
          {{ post.title }}
        </h1>
        <p class="max-w-3xl text-base leading-relaxed text-[var(--rd-text-secondary)] sm:text-lg">
          {{ post.description }}
        </p>

        <div class="mt-6 flex flex-wrap items-center gap-2.5">
          <a
            v-for="(author, index) in post.authors"
            :key="index"
            :href="author.to"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)] py-1 pr-3 pl-1 text-xs font-medium text-[var(--rd-text)] transition hover:border-[var(--rd-glass-border-strong)] hover:bg-[var(--rd-surface-hover)]"
          >
            <UAvatar
              v-bind="author.avatar"
              alt="Author avatar"
              size="2xs"
            />
            <span>{{ author.name }}</span>
          </a>

          <button
            v-if="companionVideo"
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full bg-[var(--rd-accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--rd-accent-ink)] transition hover:opacity-90"
            @click="activeVideo = companionVideo"
          >
            <UIcon
              name="i-lucide-play"
              class="size-3.5 fill-current"
            />
            {{ post.video?.label || 'Watch 60s Short' }}
          </button>

          <a
            v-for="ext in post.externalLinks"
            :key="ext.url"
            :href="ext.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-full border border-[var(--rd-glass-border-strong)] bg-[var(--rd-pill-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--rd-text)] transition hover:bg-[var(--rd-surface-hover)]"
          >
            <UIcon
              v-if="ext.icon"
              :name="ext.icon"
              class="size-3.5"
            />
            <span>{{ ext.label }}</span>
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5 text-[var(--rd-text-tertiary)]"
            />
          </a>
        </div>
      </div>

      <VideoTheaterModal
        :video="activeVideo"
        @close="activeVideo = null"
      />

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div class="min-w-0">
          <article class="rd-glass prose prose-zinc dark:prose-invert max-w-none rounded-[28px] p-6 sm:p-10">
            <ContentRenderer
              v-if="post"
              :value="post"
            />
          </article>

          <section class="rd-glass giscus-section rounded-[24px] p-6 sm:p-8">
            <h2 class="giscus-heading">
              <UIcon
                name="i-lucide-message-circle"
                class="giscus-heading-icon"
              />
              Comments
            </h2>
            <Giscus
              repo="rahuldhole/rahuldhole"
              repo-id="MDEwOlJlcG9zaXRvcnkzNTY4NDAyMDM="
              category="rahuldhole.com"
              category-id="DIC_kwDOFUTzC84C4BDB"
              mapping="pathname"
              strict="0"
              reactions-enabled="1"
              emit-metadata="1"
              input-position="top"
              :theme="giscusTheme"
              lang="en"
              loading="lazy"
            />
          </section>

          <div
            v-if="surround?.length"
            class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6"
          >
            <template
              v-for="(link, index) in surround"
              :key="index"
            >
              <NuxtLink
                v-if="link"
                :to="link.path"
                class="rd-glass group flex h-full flex-col overflow-hidden rounded-[22px] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--rd-glass-border-strong)]"
              >
                <div class="relative aspect-[16/9] overflow-hidden border-b border-[var(--rd-glass-border)] bg-[var(--rd-pill-bg)]">
                  <BlogImageComponent
                    v-if="(link as any).imageComponent"
                    :image-component="(link as any).imageComponent"
                    :fallback-title="link.title"
                    :fallback-description="link.description"
                    class="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <img
                    v-else-if="(link as any).seoImage"
                    :src="(link as any).seoImage?.src || (link as any).seoImage"
                    :alt="link.title"
                    class="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  >
                  <img
                    v-else-if="link.image"
                    :src="(link as any).image?.src || link.image"
                    :alt="link.title"
                    class="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  >
                </div>
                <div class="flex flex-1 flex-col justify-center gap-1.5 p-5">
                  <div
                    class="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--rd-text-tertiary)] uppercase"
                    :class="index === 0 ? '' : 'justify-end'"
                  >
                    <UIcon
                      v-if="index === 0"
                      name="i-lucide-arrow-left"
                      class="size-3.5"
                    />
                    <span>{{ index === 0 ? 'Previous' : 'Next' }}</span>
                    <UIcon
                      v-if="index === 1"
                      name="i-lucide-arrow-right"
                      class="size-3.5"
                    />
                  </div>
                  <h3
                    class="line-clamp-2 text-base font-bold tracking-tight text-[var(--rd-text)]"
                    :class="index === 0 ? '' : 'text-right'"
                  >{{ link.title }}</h3>
                  <p
                    class="line-clamp-2 text-xs leading-relaxed text-[var(--rd-text-secondary)]"
                    :class="index === 0 ? '' : 'text-right'"
                  >{{ link.description }}</p>
                </div>
              </NuxtLink>
              <div
                v-else
                class="hidden sm:block"
              />
            </template>
          </div>
        </div>

        <aside
          v-if="post?.body?.toc?.links?.length"
          class="hidden lg:block"
        >
          <div class="sticky top-24">
            <UContentToc :links="post.body.toc.links" />
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.giscus-section {
  margin-top: 2rem;
}

.giscus-heading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
  color: var(--rd-text);
}

.giscus-heading-icon {
  width: 1.125rem;
  height: 1.125rem;
  color: var(--rd-text-secondary);
}

:deep(a code) {
  color: var(--ui-primary);
  background-color: color-mix(in srgb, var(--ui-primary) 10%, transparent);
  border: 1px dashed color-mix(in srgb, var(--ui-primary) 40%, transparent);
  border-radius: 0.375rem;
  padding: 0.125rem 0.375rem;
  transition: all 0.2s ease;
}

:deep(a:hover code) {
  background-color: var(--ui-primary);
  color: white;
  border-style: solid;
}
</style>

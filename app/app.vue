<script setup lang="ts">
const route = useRoute()
const colorMode = useColorMode()

const color = computed(() => colorMode.value === 'dark' ? '#09090b' : '#faf9f6')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/profile.png' },
    { rel: 'alternate', type: 'application/rss+xml', title: 'RSS Feed', href: '/rss.xml' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

useSeoMeta({
  titleTemplate: '%s - Rahul Dhole',
  ogImage: '/profile.png',
  twitterImage: '/profile.png',
  twitterCard: 'summary_large_image',
  author: 'Rahul Dhole',
  ogType: 'website',
  ogSiteName: 'Rahul Dhole',
  twitterCreator: '@dholerahul',
  twitterSite: '@dholerahul'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://rahuldhole.com' + route.path }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        'name': 'Rahul Dhole',
        'url': 'https://rahuldhole.com',
        'jobTitle': 'Full-Stack Generalist & Systems Engineer',
        'sameAs': [
          'https://linkedin.com/in/dholerahul',
          'https://github.com/rahuldhole',
          'https://www.youtube.com/@rahuldhole-official',
          'https://www.instagram.com/rahul_dhole_/'
        ],
        'image': 'https://rahuldhole.com/profile.png'
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'Rahul Dhole',
        'url': 'https://rahuldhole.com',
        'author': 'Rahul Dhole',
        'description': 'Portfolio of Rahul Dhole, showcasing modern web applications and tools.'
      })
    }
  ]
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

const { open } = useContentSearch()

provide('navigation', navigation)
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <ClientOnly>
      <LazyUContentSearch
        v-model:open="open"
        :files="files"
        shortcut="meta_k"
        :navigation="navigation"
        :links="links"
        :fuse="{ resultLimit: 42 }"
      />
    </ClientOnly>
  </UApp>
</template>

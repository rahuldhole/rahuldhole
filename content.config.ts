import { defineCollection, z } from '@nuxt/content'

const variantEnum = z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link'])
const colorEnum = z.enum(['primary', 'secondary', 'neutral', 'error', 'warning', 'success', 'info'])
const sizeEnum = z.enum(['xs', 'sm', 'md', 'lg', 'xl'])
const orientationEnum = z.enum(['vertical', 'horizontal'])

const createBaseSchema = () => z.object({
  title: z.string().nonempty(),
  description: z.string().nonempty()
})

const createFeatureItemSchema = () => createBaseSchema().extend({
  icon: z.string().nonempty().editor({ input: 'icon' })
})

const createLinkSchema = () => z.object({
  label: z.string().nonempty(),
  to: z.string().nonempty(),
  icon: z.string().optional().editor({ input: 'icon' }),
  size: sizeEnum.optional(),
  trailing: z.boolean().optional(),
  target: z.string().optional(),
  color: colorEnum.optional(),
  variant: variantEnum.optional()
})

const createImageSchema = () => z.object({
  src: z.string().nonempty().editor({ input: 'media' }),
  alt: z.string().optional(),
  loading: z.enum(['lazy', 'eager']).optional(),
  srcset: z.string().optional()
})

const createImageComponentSchema = () => z.object({
  title: z.string().optional(),
  subtitle: z.string().optional(),
  icon: z.string().optional().editor({ input: 'icon' }),
  type: z.string().optional(),
  bgClass: z.string().optional(),
  textClass: z.string().optional()
})

export const collections = {
  index: defineCollection({
    source: '0.index.yml',
    type: 'page',
    schema: z.object({
      hero: z.object({
        links: z.array(createLinkSchema()),
        images: z.array(createImageSchema()).optional()
      }),
      about: createBaseSchema().optional(),
      experience: createBaseSchema().extend({
        items: z.array(z.object({
          date: z.string(),
          position: z.string(),
          company: z.object({
            name: z.string(),
            url: z.string(),
            logo: z.string().editor({ input: 'icon' }),
            color: z.string().optional()
          })
        }))
      }).optional(),
      projects: createBaseSchema().optional(),
      blog: createBaseSchema().optional(),
      faq: z.object({
        title: z.string(),
        description: z.string(),
        categories: z.array(z.object({
          title: z.string(),
          questions: z.array(z.object({
            label: z.string(),
            content: z.string()
          }))
        }))
      }).optional(),
      testimonials: z.array(z.object({
        quote: z.string(),
        author: z.object({
          name: z.string(),
          description: z.string(),
          avatar: z.object({ src: z.string() })
        })
      })).optional()
    })
  }),
  docs: defineCollection({
    source: 'docs/**',
    type: 'page'
  }),

  blog: defineCollection({
    source: '3.blog.yml',
    type: 'page'
  }),
  posts: defineCollection({
    source: 'blog/**/*',
    type: 'page',
    schema: z.object({
      image: z.object({ src: z.string().nonempty().editor({ input: 'media' }) }).optional(),
      seoImage: z.object({ src: z.string().nonempty().editor({ input: 'media' }) }).optional(),
      imageComponent: createImageComponentSchema().optional(),
      authors: z.array(
        z.object({
          name: z.string().nonempty(),
          to: z.string().nonempty(),
          avatar: z.object({ src: z.string().nonempty().editor({ input: 'media' }) })
        })
      ),
      date: z.date(),
      badge: z.object({ label: z.string().nonempty() }),
      pinned: z.boolean().optional(),
      video: z.object({
        id: z.string().optional(),
        ytId: z.string().optional(),
        igUrl: z.string().optional(),
        title: z.string().optional(),
        hook: z.string().optional(),
        label: z.string().optional()
      }).optional(),
      externalLinks: z.array(z.object({
        label: z.string().nonempty(),
        url: z.string().nonempty(),
        icon: z.string().optional()
      })).optional()
    })
  }),

  projects: defineCollection({
    source: 'projects/*.yml',
    type: 'data',
    schema: z.object({
      title: z.string().nonempty(),
      description: z.string().nonempty(),
      image: z.string().nonempty().editor({ input: 'media' }).optional(),
      seoImage: z.string().nonempty().editor({ input: 'media' }).optional(),
      imageComponent: createImageComponentSchema().optional(),
      url: z.string().nonempty(),
      tags: z.array(z.string()),
      date: z.string(),
      pinned: z.boolean().optional(),
      category: z.string().optional(),
      category_rank: z.number().optional(),
      rank: z.number().optional()
    })
  }),
  projectsPage: defineCollection({
    source: '5.projects.yml',
    type: 'page',
    schema: z.object({
      links: z.array(createLinkSchema())
    })
  }),
  about: defineCollection({
    source: '6.about.yml',
    type: 'page',
    schema: z.object({
      content: z.string(),
      images: z.array(createImageSchema())
    })
  })
}

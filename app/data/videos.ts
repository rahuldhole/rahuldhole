export const VIDEO_CATEGORIES = [
  'All',
  'AI & Future',
  'Mind & Philosophy',
  'Science Myths',
  'Evolution in 10s',
  'Products'
] as const

export type VideoCategory = typeof VIDEO_CATEGORIES[number]

export interface VideoEssay {
  id: string
  title: string
  hook: string
  cat: Exclude<VideoCategory, 'All'>
  ytId: string | null
  igUrl: string
  gradient: string
  glyph: string
  companionType?: 'essay' | 'link'
  companionTarget?: string
  companionLabel?: string
}

export const VIDEO_ESSAYS: VideoEssay[] = [
  {
    id: 'ai-endgame',
    title: 'The AI Endgame: Only 3 Jobs Survive',
    hook: 'Why AI compresses the cognitive stack from top to bottom at once.',
    cat: 'AI & Future',
    ytId: 'iKpD4A_qNu0',
    igUrl: 'https://www.instagram.com/reel/DgY3kKSDElq/',
    gradient: 'linear-gradient(155deg, #090d16 0%, #1d4ed8 55%, #0ea5e9 100%)',
    glyph: 'AI',
    companionType: 'essay',
    companionTarget: '/blog/the-ai-endgame',
    companionLabel: 'Read Deep Dive'
  },
  {
    id: 'conscious',
    title: 'What Makes You Conscious?',
    hook: 'Three competing theories scientists still cannot prove.',
    cat: 'Mind & Philosophy',
    ytId: 'EROOsyXPbYU',
    igUrl: 'https://www.instagram.com/reel/Dgu8NddCR7v/',
    gradient: 'linear-gradient(155deg, #1e1b4b 0%, #6d28d9 60%, #c026d3 100%)',
    glyph: '∞'
  },
  {
    id: 'karya-sutra',
    title: 'Karya Sutra: Stop Freezing, Let the Sutra Pick',
    hook: 'Picking your next task based on urgency and emotional bandwidth.',
    cat: 'Products',
    ytId: null,
    igUrl: 'https://www.instagram.com/reel/Dg-EwYcFmLG/',
    gradient: 'linear-gradient(155deg, #052e16 0%, #047857 58%, #10b981 100%)',
    glyph: 'KS',
    companionType: 'link',
    companionTarget: 'https://karyasutra.rahuldhole.com/',
    companionLabel: 'Try Karya Sutra'
  },
  {
    id: 'growth-ledger',
    title: 'The Growth Ledger: Why Everything Must Grow',
    hook: 'Even $160B cannot buy a pause button in a compounding economy.',
    cat: 'AI & Future',
    ytId: 'oT3JxlE2-UA',
    igUrl: 'https://www.instagram.com/reel/DgbYuZViRZI/',
    gradient: 'linear-gradient(155deg, #0f172a 0%, #0f766e 60%, #2dd4bf 100%)',
    glyph: '↗'
  },
  {
    id: 'kafka-trap',
    title: 'The Kafka Trap: Every Defense Is Proof',
    hook: 'Deny, explain, stay silent—every response is framed as guilt.',
    cat: 'Mind & Philosophy',
    ytId: 'A1ty7TVi2kE',
    igUrl: 'https://www.instagram.com/reel/DgPn2PtDf09/',
    gradient: 'linear-gradient(155deg, #18181b 0%, #7f1d1d 55%, #dc2626 100%)',
    glyph: '§'
  },
  {
    id: 'math-universe',
    title: 'Mathematics Is Not the Language of the Universe',
    hook: 'Wait—is math a discovery, or the sharpest map we invented?',
    cat: 'Science Myths',
    ytId: 'hg1mZHAriM4',
    igUrl: 'https://www.instagram.com/reel/DgORLy9EQEi/',
    gradient: 'linear-gradient(155deg, #0c1220 0%, #3730a3 58%, #818cf8 100%)',
    glyph: '∑'
  },
  {
    id: 'meditation',
    title: 'Why Meditation Is Outdated',
    hook: 'The definitive cut on modern attention vs ancient stillness tools.',
    cat: 'Mind & Philosophy',
    ytId: 'XEYfVox3nmU',
    igUrl: 'https://www.instagram.com/reel/Df2Xwv4B8XY/',
    gradient: 'linear-gradient(155deg, #27160c 0%, #b45309 60%, #f59e0b 100%)',
    glyph: '◎'
  },
  {
    id: 'schrodinger',
    title: 'Schrödinger\'s Cat Was Just a Joke',
    hook: 'Not a quantum zombie—a thought experiment built to mock confusion.',
    cat: 'Science Myths',
    ytId: 'Z6Y6Cfx8o-0',
    igUrl: 'https://www.instagram.com/reel/DfkU_ATChA-/',
    gradient: 'linear-gradient(155deg, #111827 0%, #4338ca 55%, #06b6d4 100%)',
    glyph: 'ψ'
  },
  {
    id: 'quantum',
    title: 'Quantum Physics Is Not Magic',
    hook: 'Separating real wave mechanics from pop-science mysticism.',
    cat: 'Science Myths',
    ytId: 'G3XBzYTKKxI',
    igUrl: 'https://www.instagram.com/reel/DelKldllJ_n/',
    gradient: 'linear-gradient(155deg, #0a192f 0%, #0284c7 58%, #38bdf8 100%)',
    glyph: 'ħ'
  },
  {
    id: 'gravity',
    title: 'Gravity Isn\'t Pulling You Down',
    hook: 'Why general relativity flips what school diagrams taught you.',
    cat: 'Science Myths',
    ytId: 'dOjSZgUfUGI',
    igUrl: 'https://www.instagram.com/reel/DeaY7Ljs8y8/',
    gradient: 'linear-gradient(155deg, #09090b 0%, #334155 55%, #94a3b8 100%)',
    glyph: 'G'
  },
  {
    id: 'happiness',
    title: 'Happiness Is Not Real (Schopenhauer)',
    hook: 'Twenty-five seconds on desire, boredom, and the pendulum.',
    cat: 'Mind & Philosophy',
    ytId: 'wxDzC128Pwo',
    igUrl: 'https://www.instagram.com/reel/DezRebwiq1Y/',
    gradient: 'linear-gradient(155deg, #1f1121 0%, #9d174d 60%, #ec4899 100%)',
    glyph: 'Φ'
  },
  {
    id: 'evolution-transport',
    title: 'Evolution of Transportation (10s)',
    hook: 'Footsteps to rockets compressed into ten rapid seconds.',
    cat: 'Evolution in 10s',
    ytId: '_OSqWUois04',
    igUrl: 'https://www.instagram.com/reel/De7BobEETeb/',
    gradient: 'linear-gradient(155deg, #0f172a 0%, #ea580c 58%, #fb923c 100%)',
    glyph: '10s'
  },
  {
    id: 'evolution-phones',
    title: 'Brick Phone → Smartphone (10s)',
    hook: 'Decades of communication hardware morphed in one breath.',
    cat: 'Evolution in 10s',
    ytId: 'ayBjRxOpTQU',
    igUrl: 'https://www.instagram.com/reel/De2BkjulcQz/',
    gradient: 'linear-gradient(155deg, #022c22 0%, #0d9488 58%, #5eead4 100%)',
    glyph: '10s'
  }
]

export interface FlagshipCaseStudy {
  id: 'neoncv' | 'gatha'
  badge: string
  title: string
  subtitle: string
  description: string
  logo?: string
  bannerStyle: string
  tags: string[]
  highlights: string[]
  url: string
  urlLabel: string
  socialUrl?: string
  socialLabel?: string
}

export const FLAGSHIP_STUDIES: Record<'neoncv' | 'gatha', FlagshipCaseStudy> = {
  neoncv: {
    id: 'neoncv',
    badge: 'Commercial Product · Founder',
    title: 'NeonCV.ai',
    subtitle: 'AI Career Copilot & Resume Platform',
    logo: 'https://neoncv.ai/logo.svg',
    description:
      'NeonCV.ai turns a tedious job hunt into a streamlined workflow. Generate tailored, ATS-ready resumes, auto-track every application the moment a CV is built, connect with aspirants targeting the same role through Huddle, and prepare with an AI interview assistant.',
    bannerStyle: 'background: linear-gradient(135deg, #0b1120 0%, #1d4ed8 55%, #6d28d9 100%)',
    tags: ['AI SaaS', 'Resume Builder', 'Auto Job Tracker', 'Huddle', 'Interview Copilot'],
    highlights: [
      'End-to-end resume generation linked directly to an automatic job application tracker.',
      'Huddle rooms connect candidates applying to the same companies and roles.',
      'Roadmap includes deep job-position intelligence and an MCP app for ChatGPT & Claude.',
      'Product updates and demos live on a dedicated Instagram page (@neoncv.ai_)—kept separate from personal branding.'
    ],
    url: 'https://neoncv.ai',
    urlLabel: 'Launch NeonCV.ai',
    socialUrl: 'https://www.instagram.com/neoncv.ai_/',
    socialLabel: 'Follow @neoncv.ai_'
  },
  gatha: {
    id: 'gatha',
    badge: 'Client Project · End-to-End',
    title: 'Gatha Jewels',
    subtitle: 'Luxury Jewellery Storefront & Video Try-On',
    logo: 'https://gathajewels.com/wp-content/themes/gatha-jewellery/assets/logo-dark.png',
    description:
      'A bespoke, high-end e-commerce platform engineered from the ground up for Gatha Jewels. Built on WooCommerce with a custom luxury theme, tailored plugins, and an immersive Video Try-On (VTO) experience designed to showcase traditional Indian craftsmanship online.',
    bannerStyle: 'background: linear-gradient(135deg, #1c1917 0%, #78350f 60%, #b45309 100%)',
    tags: ['WooCommerce', 'Custom Theme', 'Video Try-On (VTO)', 'Luxury E-Commerce'],
    highlights: [
      'Bespoke design system calibrated for high-trust luxury presentation and fast browsing.',
      'Immersive Video Try-On (VTO) flow bringing fine jewellery motion to mobile shoppers.',
      'Custom plugin architecture tailored for catalog richness and editorial storytelling.'
    ],
    url: 'https://gathajewels.com',
    urlLabel: 'Visit GathaJewels.com'
  }
}

export function getVideoById(id: string): VideoEssay | null {
  return VIDEO_ESSAYS.find(v => v.id === id) || null
}

export function getFlagshipStudyByTitle(title: string): FlagshipCaseStudy | null {
  const lower = title.toLowerCase()
  if (lower.includes('neoncv')) return FLAGSHIP_STUDIES.neoncv
  if (lower.includes('gatha')) return FLAGSHIP_STUDIES.gatha
  return null
}

export interface PostVideoFrontmatter {
  id?: string
  ytId?: string
  igUrl?: string
  title?: string
  hook?: string
  label?: string
}

export function getCompanionVideoForPost(path: string): VideoEssay | null {
  return VIDEO_ESSAYS.find(v => v.companionType === 'essay' && v.companionTarget === path) || null
}

export function resolveCompanionVideoForPost(
  post: {
    path: string
    title?: string
    description?: string
    video?: PostVideoFrontmatter | null
  } | null | undefined
): VideoEssay | null {
  if (!post) return null

  if (post.video?.id) {
    const matched = getVideoById(post.video.id)
    if (matched) return matched
  }

  if (post.video && (post.video.ytId || post.video.igUrl)) {
    return {
      id: post.path.replace(/^\/blog\//, '') || 'video',
      title: post.video.title || post.title || 'Companion Video',
      hook: post.video.hook || post.description || '',
      cat: 'AI & Future',
      ytId: post.video.ytId || null,
      igUrl: post.video.igUrl || 'https://www.instagram.com/rahul_dhole_/',
      gradient: 'linear-gradient(155deg, #090d16 0%, #1d4ed8 55%, #0ea5e9 100%)',
      glyph: '▶'
    }
  }

  return getCompanionVideoForPost(post.path)
}

export function getCompanionVideoForProject(title: string): VideoEssay | null {
  if (title.toLowerCase().includes('karya sutra')) {
    return getVideoById('karya-sutra')
  }
  return null
}

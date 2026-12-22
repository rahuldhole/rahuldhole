export interface RdProject {
  id: 'usp' | 'vsa'
  title: string
  shortTitle: string
  description: string
  url: string
  tags: string[]
  badge: string
  icon: string
}

export const RD_PROJECTS: RdProject[] = [
  {
    id: 'usp',
    title: 'Unified State Protocol (USP)',
    shortTitle: 'Unified State Protocol (USP)',
    description: 'Language-agnostic real-time bi-directional state sync protocol powered by a Rust/WASM CRDT & HLC engine.',
    url: 'https://github.com/rahuldhole/usp',
    tags: ['Rust', 'WASM', 'Distributed Systems'],
    badge: 'R&D',
    icon: 'i-lucide-cpu'
  },
  {
    id: 'vsa',
    title: 'Vue Server Actions (VSA)',
    shortTitle: 'Vue Server Actions (VSA)',
    description: 'Experimental Vue & Nuxt plugin for <script server> blocks that compiles server exports into reactive RPC actions.',
    url: 'https://github.com/rahuldhole/vsa',
    tags: ['TypeScript', 'Vue', 'Nuxt'],
    badge: 'R&D',
    icon: 'i-lucide-sparkles'
  }
]

export const FLAGSHIP_ROW_ORDER = [
  'github streak',
  'karya sutra',
  'html playground'
] as const

export const LEARNING_INFRA_ORDER = [
  { match: 'prepajs', eyebrow: 'Learning · DS & Algo', icon: 'i-lucide-braces' },
  { match: 'quizya', eyebrow: 'Learning · Practice', icon: 'i-lucide-brain' },
  { match: 'openbox/xrdp', eyebrow: 'Dev Infra · Ephemeral Containers', icon: 'i-lucide-monitor' }
] as const

export const DEV_PLUGIN_ORDER = [
  'simple openapi viewer',
  'untangled html',
  'menuonboard',
  'shipguard mcp',
  'context bar',
  'xenv'
] as const

export const FRIENDS_ORDER = [
  'rdcad express',
  'http file server'
] as const

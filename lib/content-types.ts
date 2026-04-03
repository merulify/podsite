export interface Episode {
  slug: string
  episodeNumber: number
  title: string
  publishDate: string
  duration: string
  summary: string
  coverImage: string
  isFeatured: boolean
}

export interface FeaturedEpisodeView {
  episode: Episode
  highlightLabel: string
  primaryActionLabel: string
  primaryActionHref: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  order: number
}

export interface AboutSection {
  heading: string
  body: string
}

export interface AboutContent {
  headline: string
  mission: string
  audience: string
  hostBio: string
  supportingSections?: AboutSection[]
}

export interface NavItem {
  label: string
  href: string
}

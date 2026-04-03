import type { Episode, FeaturedEpisodeView, FaqItem, AboutContent } from './content-types'

/** Returns the single featured episode, falling back to the first episode if none is flagged. */
export function getFeaturedEpisode(episodes: Episode[]): Episode {
  const featured = episodes.find((ep) => ep.isFeatured)
  if (featured) return featured
  if (episodes.length === 0) throw new Error('Episode catalog is empty — cannot resolve featured episode.')
  return episodes[0]
}

/** Builds the full featured-episode view model for the landing page. */
export function buildFeaturedEpisodeView(episodes: Episode[]): FeaturedEpisodeView {
  return {
    episode: getFeaturedEpisode(episodes),
    highlightLabel: 'Featured Episode',
    primaryActionLabel: 'Browse All Episodes',
    primaryActionHref: '/episodes',
  }
}

/** Returns all episodes ordered by episode number descending (newest first). */
export function getSortedEpisodes(episodes: Episode[]): Episode[] {
  return [...episodes].sort((a, b) => b.episodeNumber - a.episodeNumber)
}

/** Returns FAQ items ordered by their `order` field. */
export function getSortedFaq(items: FaqItem[]): FaqItem[] {
  return [...items].sort((a, b) => a.order - b.order)
}

/** Runtime validation — throws if catalog invariants are violated. */
export function validateEpisodeCatalog(episodes: Episode[]): void {
  if (episodes.length !== 20) {
    throw new Error(`Expected exactly 20 episodes, found ${episodes.length}.`)
  }
  const featuredCount = episodes.filter((ep) => ep.isFeatured).length
  if (featuredCount !== 1) {
    throw new Error(`Expected exactly 1 featured episode, found ${featuredCount}.`)
  }
  const slugs = episodes.map((ep) => ep.slug)
  const uniqueSlugs = new Set(slugs)
  if (uniqueSlugs.size !== slugs.length) {
    throw new Error('Duplicate slugs found in episode catalog.')
  }
}

/** Runtime validation — throws if FAQ invariants are violated. */
export function validateFaq(items: FaqItem[]): void {
  if (items.length < 5) {
    throw new Error(`Expected at least 5 FAQ items, found ${items.length}.`)
  }
}

/** Runtime validation — throws if required About fields are missing. */
export function validateAbout(about: AboutContent): void {
  const required: (keyof AboutContent)[] = ['headline', 'mission', 'audience', 'hostBio']
  for (const field of required) {
    if (!about[field]) throw new Error(`About content is missing required field: ${field}`)
  }
}

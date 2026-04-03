import type { Metadata } from 'next'
import FeaturedEpisode from '@/components/featured-episode'
import PageHero from '@/components/page-hero'
import { buildFeaturedEpisodeView } from '@/lib/content-utils'
import { episodes } from '@/content/episodes'

export const metadata: Metadata = {
  title: 'Signal & Noise — A podcast about the craft of building',
  description:
    'Signal & Noise is a podcast about software, product, and the craft of building things that matter. Hosted by Alex Mercer.',
}

export default function HomePage() {
  const featured = buildFeaturedEpisodeView(episodes)

  return (
    <>
      <PageHero
        variant="landing"
        eyebrow="A podcast by Alex Mercer"
        title="Signal & Noise"
        description="Deep conversations about software, product, and the craft of building things that matter."
      />
      <FeaturedEpisode episode={featured} />
      <section className="page-section">
        <div className="container">
          <p className="section-heading">Latest episodes</p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
            Browse the full catalogue on the{' '}
            <a href="/episodes" style={{ color: 'var(--color-accent)' }}>
              episodes page
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}

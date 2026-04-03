import type { Metadata } from 'next'
import EpisodeCard from '@/components/episode-card'
import PageHero from '@/components/page-hero'
import { getSortedEpisodes } from '@/lib/content-utils'
import { episodes } from '@/content/episodes'

export const metadata: Metadata = {
  title: 'Episodes',
  description:
    'Browse all Signal & Noise episodes — in-depth conversations about software, product, and craft.',
}

export default function EpisodesPage() {
  const sorted = getSortedEpisodes(episodes)

  return (
    <>
      <PageHero
        eyebrow="All episodes"
        title="The full catalogue"
        description={`${sorted.length} episodes and counting. Deep dives into software, product, and the craft of building things that matter.`}
      />
      <section className="page-section">
        <div className="container">
          <div className="episode-grid">
            {sorted.map((ep) => (
              <EpisodeCard key={ep.slug} episode={ep} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import type { Metadata } from 'next'
import PageHero from '@/components/page-hero'
import { about } from '@/content/about'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Signal & Noise — who makes it, why it exists, and what you can expect.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the show"
        title={about.headline}
        description={about.mission}
      />
      <div className="container">
        <div className="about-layout">
          <div className="about-main">
            <div>
              <p className="about-audience-label">Who it&apos;s for</p>
              <p className="about-audience">{about.audience}</p>
            </div>
            {about.supportingSections?.map((section) => (
              <div key={section.heading} className="about-section">
                <h2 className="about-section__title">{section.heading}</h2>
                <p className="about-section__body">{section.body}</p>
              </div>
            ))}
          </div>
          <aside className="about-sidebar">
            <div className="host-card">
              <p className="host-card__label">Your host</p>
              <h2 className="host-card__name">Alex Mercer</h2>
              <p className="host-card__bio">{about.hostBio}</p>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

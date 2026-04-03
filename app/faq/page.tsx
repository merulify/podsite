import type { Metadata } from 'next'
import PageHero from '@/components/page-hero'
import { getSortedFaq } from '@/lib/content-utils'
import { faqItems } from '@/content/faq'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about Signal & Noise.',
}

export default function FaqPage() {
  const items = getSortedFaq(faqItems)

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Common questions"
        description="Everything you want to know about the show, and a few things you didn't know you wanted to ask."
      />
      <section className="page-section">
        <div className="container">
          <dl className="faq-list">
            {items.map((item) => (
              <div key={item.id} className="faq-item">
                <dt className="faq-item__question">{item.question}</dt>
                <dd className="faq-item__answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}

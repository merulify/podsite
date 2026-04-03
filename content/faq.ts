import type { FaqItem } from '@/lib/content-types'

export const faqItems: FaqItem[] = [
  {
    id: 'faq-what-is-the-show',
    order: 1,
    question: 'What is Signal & Noise about?',
    answer:
      'Signal & Noise is a podcast for people who build software and products and care about doing it well. Each episode is a one-on-one conversation about a specific aspect of the craft — from engineering practices and product thinking to team dynamics and career decisions.',
  },
  {
    id: 'faq-how-often',
    order: 2,
    question: 'How often are new episodes released?',
    answer:
      'New episodes are published every Friday morning. The full back-catalog is available at any time on the episodes page.',
  },
  {
    id: 'faq-episode-length',
    order: 3,
    question: 'How long are the episodes?',
    answer:
      'Most episodes run between 30 and 65 minutes. The length depends on the topic — we keep conversations as long as they need to be and no longer.',
  },
  {
    id: 'faq-guest-suggestions',
    order: 4,
    question: 'Can I suggest a guest or topic?',
    answer:
      'Yes. We genuinely read every suggestion. Right now the best way to reach us is through the contact details on the About page. We prioritize topics that come up repeatedly from different listeners.',
  },
  {
    id: 'faq-is-it-free',
    order: 5,
    question: 'Is the podcast free to listen to?',
    answer:
      'Yes, Signal & Noise is completely free. The show is listener-supported and carries no advertising or sponsored integrations, so everything you hear is editorially independent.',
  },
  {
    id: 'faq-mock-content',
    order: 6,
    question: 'Is this a real podcast?',
    answer:
      'The episodes shown on this site are mocked content created for demonstration purposes. The show concept, episode topics, and episode descriptions are illustrative examples and do not represent a real published podcast or real audio recordings.',
  },
  {
    id: 'faq-transcripts',
    order: 7,
    question: 'Are transcripts available?',
    answer:
      'Full transcripts for every episode are a planned addition to the site. In the meantime, episode summaries on the episodes page cover the main topics and takeaways.',
  },
]

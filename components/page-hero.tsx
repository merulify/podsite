interface PageHeroProps {
  eyebrow?: string
  title: string
  description?: string
  variant?: 'default' | 'landing'
}

export default function PageHero({
  eyebrow,
  title,
  description,
  variant = 'default',
}: PageHeroProps) {
  return (
    <section
      className={`page-hero${variant === 'landing' ? ' page-hero--landing' : ''}`}
    >
      <div className="container">
        {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__headline">{title}</h1>
        {description && (
          <p className="page-hero__description">{description}</p>
        )}
      </div>
    </section>
  )
}

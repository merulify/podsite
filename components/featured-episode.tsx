import type { FeaturedEpisodeView } from '@/lib/content-types'

interface FeaturedEpisodeProps {
  episode: FeaturedEpisodeView
}

export default function FeaturedEpisode({ episode: view }: FeaturedEpisodeProps) {
  const ep = view.episode

  return (
    <section className="featured-episode">
      <div className="container">
        <p className="featured-episode__label">{view.highlightLabel}</p>
        <div className="featured-episode__card">
          <div className="featured-episode__cover">
            <img
              src={ep.coverImage}
              alt={`Cover art for episode ${ep.episodeNumber}: ${ep.title}`}
              width={240}
              height={240}
            />
          </div>
          <div className="featured-episode__meta">
            <span className="featured-episode__number">
              EP. {String(ep.episodeNumber).padStart(3, '0')}
            </span>
            <h2 className="featured-episode__title">{ep.title}</h2>
            <div className="featured-episode__date-duration">
              <span>{ep.publishDate}</span>
              <span aria-hidden="true">·</span>
              <span>{ep.duration} min</span>
            </div>
            <p className="featured-episode__summary">{ep.summary}</p>
            <div className="featured-episode__actions">
              <a href={view.primaryActionHref} className="btn btn--primary">
                {view.primaryActionLabel}
              </a>
              <a href={`/episodes#${ep.slug}`} className="btn btn--ghost">
                Episode details
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

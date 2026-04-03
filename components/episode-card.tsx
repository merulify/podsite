import type { Episode } from '@/lib/content-types'

interface EpisodeCardProps {
  episode: Episode
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <article id={episode.slug} className="episode-card">
      <div className="episode-card__cover">
        <img
          src={episode.coverImage}
          alt={`Cover art for ${episode.title}`}
          width={72}
          height={72}
        />
      </div>
      <div className="episode-card__body">
        <span className="episode-card__number">
          EP. {String(episode.episodeNumber).padStart(3, '0')}
        </span>
        <h2 className="episode-card__title">{episode.title}</h2>
        <div className="episode-card__meta">
          <span>{episode.publishDate}</span>
          <span aria-hidden="true">·</span>
          <span>{episode.duration} min</span>
        </div>
        <p className="episode-card__summary">{episode.summary}</p>
      </div>
    </article>
  )
}

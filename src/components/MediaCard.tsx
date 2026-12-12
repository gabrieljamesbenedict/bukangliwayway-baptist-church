import { ExternalLink, Youtube } from 'lucide-react';
import { YOUTUBE_PLAYLISTS_FALLBACK_URL } from '../data/churchInfo';
import type { MediaItem } from '../data/messages';
import './MediaCard.css';

interface MediaCardProps {
  item: MediaItem;
}

export function MediaCard({ item }: MediaCardProps) {
  const targetUrl = item.hasVerifiedUrl && item.url ? item.url : YOUTUBE_PLAYLISTS_FALLBACK_URL;
  const periodLabel = item.period ? `${item.period} · ${item.year}` : String(item.year);

  return (
    <article className="media-card">
      <div>
        <div className="media-card__badges">
          <span className="media-card__category">{item.category}</span>
          <span className="media-card__year">{periodLabel}</span>
        </div>

        <h3 className="media-card__title">{item.title}</h3>

        {!item.hasVerifiedUrl && (
          <span className="media-card__status">
            <Youtube size={14} aria-hidden="true" />
            <span>Playlist on YouTube</span>
          </span>
        )}
      </div>

      <div className="media-card__footer">
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${item.hasVerifiedUrl ? 'btn--primary' : 'btn--outline'} media-card__action`}
          aria-label={
            item.hasVerifiedUrl
              ? `Open ${item.title} on YouTube`
              : `Browse ${item.title} on Bukangliwayway Baptist Church YouTube playlists`
          }
        >
          <Youtube size={16} aria-hidden="true" />
          <span>{item.hasVerifiedUrl ? 'Watch on YouTube' : 'Browse Channel Playlists'}</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

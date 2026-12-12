import { useState } from 'react';
import { BookOpen, Calendar, ExternalLink, Play, User } from 'lucide-react';
import type { FeaturedMessage } from '../data/messages';
import './FeaturedMessageCard.css';

interface FeaturedMessageCardProps {
  message: FeaturedMessage;
}

export function FeaturedMessageCard({ message }: FeaturedMessageCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(message.thumbnailUrl);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${message.youtubeVideoId}?autoplay=1&rel=0`;

  const handleThumbError = () => {
    const fallbackUrl = `https://i.ytimg.com/vi/${message.youtubeVideoId}/hqdefault.jpg`;
    if (thumbSrc !== fallbackUrl) {
      setThumbSrc(fallbackUrl);
    }
  };

  return (
    <article className="featured-card" aria-labelledby="featured-message-heading">
      <div className="featured-card__media">
        {isPlaying ? (
          <iframe
            className="featured-card__iframe"
            src={embedUrl}
            title={`${message.title} — ${message.speaker}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="featured-card__preview-btn"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play featured sermon: ${message.title}`}
          >
            <img
              src={thumbSrc}
              alt={`${message.title} video thumbnail`}
              className="featured-card__thumb"
              loading="lazy"
              onError={handleThumbError}
            />
            <span className="featured-card__scrim">
              <span className="featured-card__play-circle" aria-hidden="true">
                <Play size={30} fill="currentColor" />
              </span>
              <span className="featured-card__play-label">Click to Play Message</span>
            </span>
          </button>
        )}
      </div>

      <div className="featured-card__body">
        <span className="featured-card__badge">Featured Message</span>
        <h3 id="featured-message-heading" className="featured-card__title">
          {message.title}
        </h3>

        <ul className="featured-card__meta">
          <li className="featured-card__meta-item">
            <BookOpen size={16} className="featured-card__meta-icon" aria-hidden="true" />
            <span>
              Scripture: <strong>{message.scripture}</strong>
            </span>
          </li>
          <li className="featured-card__meta-item">
            <User size={16} className="featured-card__meta-icon" aria-hidden="true" />
            <span>
              Speaker: <strong>{message.speaker}</strong>
            </span>
          </li>
          <li className="featured-card__meta-item">
            <Calendar size={16} className="featured-card__meta-icon" aria-hidden="true" />
            <span>
              Date: <strong>{message.date}</strong>
            </span>
          </li>
        </ul>

        <div className="featured-card__actions">
          {!isPlaying && (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setIsPlaying(true)}
            >
              <Play size={16} aria-hidden="true" />
              <span>Play Here</span>
            </button>
          )}
          <a
            href={message.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline"
          >
            <span>Watch on YouTube</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

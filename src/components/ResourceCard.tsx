import { BookOpen, ExternalLink, FolderOpen, GraduationCap, Music, Youtube } from 'lucide-react';
import { YOUTUBE_PLAYLISTS_FALLBACK_URL } from '../data/churchInfo';
import type { ResourceFormat, ResourceItem } from '../data/resources';
import './ResourceCard.css';

interface ResourceCardProps {
  resource: ResourceItem;
}

function getFormatIcon(format: ResourceFormat) {
  switch (format) {
    case 'Flipbook':
      return <BookOpen size={14} aria-hidden="true" />;
    case 'Google Drive':
      return <FolderOpen size={14} aria-hidden="true" />;
    case 'YouTube Playlist':
      return <Music size={14} aria-hidden="true" />;
    case 'Training Series':
      return <GraduationCap size={14} aria-hidden="true" />;
  }
}

function getActionLabel(resource: ResourceItem): string {
  if (!resource.hasVerifiedUrl) {
    return 'Browse on YouTube';
  }
  switch (resource.format) {
    case 'Flipbook':
      return 'Read Statement of Faith';
    case 'Google Drive':
      return 'Open Audio Bible';
    case 'YouTube Playlist':
      return 'Listen on YouTube';
    case 'Training Series':
      return 'Open Training Series';
  }
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const targetUrl =
    resource.hasVerifiedUrl && resource.url
      ? resource.url
      : YOUTUBE_PLAYLISTS_FALLBACK_URL;

  return (
    <article className="resource-card">
      <div>
        <div className="resource-card__top">
          <span className="resource-card__format">
            {getFormatIcon(resource.format)}
            <span>{resource.format}</span>
          </span>

          {!resource.hasVerifiedUrl && (
            <span className="resource-card__fallback-badge">
              <Youtube size={13} aria-hidden="true" />
              <span>Playlist on YouTube</span>
            </span>
          )}
        </div>

        <h3 className="resource-card__title">{resource.title}</h3>
        <p className="resource-card__desc">{resource.description}</p>
      </div>

      <div className="resource-card__actions">
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${resource.hasVerifiedUrl ? 'btn--primary' : 'btn--violet'}`}
        >
          <span>{getActionLabel(resource)}</span>
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

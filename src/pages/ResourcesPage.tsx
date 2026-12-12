import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { ResourceCard } from '../components/ResourceCard';
import { churchResources } from '../data/resources';
import './ResourcesPage.css';

export function ResourcesPage() {
  return (
    <>
      <section className="page-banner" aria-labelledby="resources-page-heading">
        <div className="container page-banner__inner">
          <span className="page-banner__eyebrow">Church Study &amp; Worship Aids</span>
          <h1 id="resources-page-heading">Resources Library</h1>
          <p>
            Access our Statement of Faith, streamable Audio Bible, original
            congregational worship songs, and discipleship training lessons.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="resources-grid">
            {churchResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>

          <div className="resources-note">
            <div>
              <h2>Looking for Worship Service Messages?</h2>
              <p>
                Explore our searchable archive of 2025–2026 worship service
                playlists, youth and family camps, and communion exhortations.
              </p>
            </div>
            <Link to="/messages" className="btn btn--primary">
              <span>Go to Messages &amp; Events</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

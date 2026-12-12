import { Link } from 'react-router';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Headphones,
  Music,
  PlayCircle,
  Video,
} from 'lucide-react';
import { ChurchCrest } from '../components/ChurchCrest';
import { FeaturedMessageCard } from '../components/FeaturedMessageCard';
import { churchInfo } from '../data/churchInfo';
import { featuredMessage, mediaArchive } from '../data/messages';
import { churchResources } from '../data/resources';
import './HomePage.css';

const statementOfFaith = churchResources.find((r) => r.id === '469981676');
const audioBible = churchResources.find((r) => r.id === '467959261');
const compositionSongs = churchResources.find((r) => r.id === '480990636');
const novemberMessages = mediaArchive.find((m) => m.id === '629059888');

const QUICK_ACCESS_ITEMS = [
  {
    id: 'statement-of-faith',
    tag: 'Flipbook',
    title: statementOfFaith?.title ?? 'Statement of Faith',
    description:
      statementOfFaith?.description ??
      'Read our core doctrinal beliefs and foundational convictions.',
    url: statementOfFaith?.url ?? 'https://heyzine.com/flip-book/db8bd0e443.html',
    cta: 'Read Flipbook',
    icon: BookOpen,
  },
  {
    id: 'audio-bible',
    tag: 'Google Drive',
    title: audioBible?.title ?? 'Audio Bible',
    description:
      audioBible?.description ??
      'Listen to streamable and downloadable Scripture recordings.',
    url:
      audioBible?.url ??
      'https://drive.google.com/drive/folders/1gKHNdBO5MnVroVaxPJGQxpw6ZOFj13Me?usp=sharing',
    cta: 'Open Audio Bible',
    icon: Headphones,
  },
  {
    id: 'november-worship',
    tag: 'YouTube Playlist',
    title: novemberMessages?.title ?? 'November 2026 Worship Service Messages',
    description:
      'Catch up on recent Sunday worship messages and biblical expositions from November 2026.',
    url:
      novemberMessages?.url ??
      'https://www.youtube.com/playlist?list=PLKhTUqon7yBc',
    cta: 'Watch Playlist',
    icon: Video,
  },
  {
    id: 'composition-songs',
    tag: 'Worship Music',
    title: compositionSongs?.title ?? 'Composition Songs - Official Roster',
    description:
      compositionSongs?.description ??
      'Original congregational worship compositions and official music roster.',
    url:
      compositionSongs?.url ??
      'https://www.youtube.com/playlist?list=PLS56EQ45A3BQ',
    cta: 'Listen on YouTube',
    icon: Music,
  },
] as const;

export function HomePage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="hero" aria-labelledby="home-hero-heading">
        <div className="container">
          <div className="hero__inner">
            <ChurchCrest variant="dark" size={132} className="hero__crest" />
            <span className="hero__eyebrow">
              {churchInfo.brandTheme} · {churchInfo.tagline}
            </span>
            <h1 id="home-hero-heading" className="hero__title">
              {churchInfo.heroHeadline}
            </h1>
            <p className="hero__subtitle">
              Welcome to the digital home of {churchInfo.name}. Watch worship
              service messages, listen to the Audio Bible, and explore discipleship
              resources grounded in God’s Word.
            </p>
            <div className="hero__actions">
              <a href="#featured-message" className="btn btn--gold-on-dark">
                <PlayCircle size={18} aria-hidden="true" />
                <span>Watch Latest Message</span>
              </a>
              <Link to="/resources" className="btn btn--outline-on-dark">
                <span>Explore Resources</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Message Spotlight */}
      <section
        id="featured-message"
        className="section"
        aria-labelledby="featured-section-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Latest Sermon Spotlight</span>
            <h2 id="featured-section-heading">Watch Our Featured Message</h2>
            <p className="section-subtitle">
              Be encouraged by the preaching of God’s Word. Click the preview below
              to load the privacy-enhanced YouTube player directly on this page.
            </p>
          </div>

          <FeaturedMessageCard message={featuredMessage} />
        </div>
      </section>

      {/* Quick Access Grid */}
      <section
        className="section section--alt"
        aria-labelledby="quick-access-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Resources Library</span>
            <h2 id="quick-access-heading">Quick Access</h2>
            <p className="section-subtitle">
              Direct links to our most-visited doctrinal, devotional, and worship
              resources.
            </p>
          </div>

          <div className="quick-grid">
            {QUICK_ACCESS_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-card"
                >
                  <div>
                    <span className="quick-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="quick-card__tag">{item.tag}</span>
                    <h3 className="quick-card__title">{item.title}</h3>
                    <p className="quick-card__desc">{item.description}</p>
                  </div>

                  <span className="quick-card__cta">
                    <span>{item.cta}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Archive & Visit Callout */}
      <section className="section" aria-labelledby="explore-more-heading">
        <div className="container">
          <div className="home-cta-strip">
            <div>
              <h2 id="explore-more-heading">Explore the Full Archive</h2>
              <p>
                Browse 2025–2026 quarterly worship playlists, youth retreats, family
                camps, and communion exhortations — or learn more about our church
                in Katarungan Village, Muntinlupa City.
              </p>
            </div>
            <div className="home-cta-strip__actions">
              <Link to="/messages" className="btn btn--gold-on-dark">
                <span>Browse Messages &amp; Events</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn btn--outline-on-dark">
                <span>About &amp; Visit Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

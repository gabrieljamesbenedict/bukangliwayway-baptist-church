import { Clock, MapPin } from 'lucide-react';
import { ChurchCrest } from '../components/ChurchCrest';
import { churchInfo } from '../data/churchInfo';
import './AboutPage.css';

export function AboutPage() {
  return (
    <>
      <section className="page-banner" aria-labelledby="about-page-heading">
        <div className="container page-banner__inner">
          <span className="page-banner__eyebrow">Our Identity &amp; Location</span>
          <h1 id="about-page-heading">About &amp; Visit Us</h1>
          <p>
            Discover our mission under {churchInfo.brandTheme}, the biblical
            meaning behind our church crest, and how to connect with our church
            family in Muntinlupa City.
          </p>
        </div>
      </section>

      {/* Mission & Brand Essence */}
      <section className="section" aria-labelledby="mission-heading">
        <div className="container">
          <div className="about-mission">
            <div className="about-mission__visual">
              <ChurchCrest variant="dark" size={140} />
              <h2 className="about-mission__theme-title">{churchInfo.brandTheme}</h2>
              <p className="about-mission__theme-verse">
                “{churchInfo.scriptures.main.verse}”
              </p>
              <span className="about-mission__theme-ref">
                {churchInfo.scriptures.main.reference}
              </span>
            </div>

            <div className="about-mission__copy">
              <span className="section-eyebrow">Our Mission</span>
              <h2 id="mission-heading">Renewal in Christ Every Morning</h2>
              <p>{churchInfo.missionSummary}</p>
              <p>
                Whether you are joining us in person in Katarungan Village or
                watching worship service messages online, our prayer is that you
                grow in the grace and knowledge of our Lord and Savior Jesus Christ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Part Logo Symbolism */}
      <section
        className="section section--alt"
        aria-labelledby="symbolism-heading"
      >
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Church Crest Symbolism</span>
            <h2 id="symbolism-heading">Meaning Behind Our Emblem</h2>
            <p className="section-subtitle">
              Each element of the Bukangliwayway Baptist Church crest reflects a
              biblical conviction that anchors our congregation.
            </p>
          </div>

          <div className="symbolism-grid">
            {churchInfo.logoSymbolism.map((item) => (
              <article
                key={item.symbol}
                className="symbol-card"
                style={{ borderTopColor: item.accentColor }}
              >
                <div className="symbol-card__header">
                  <h3 className="symbol-card__title">{item.symbol}</h3>
                  <span
                    className="symbol-card__swatch"
                    style={{ backgroundColor: item.accentColor }}
                    aria-hidden="true"
                  />
                </div>
                <p className="symbol-card__meaning">{item.meaning}</p>
                {item.scripture && (
                  <span className="symbol-card__ref">{item.scripture}</span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Worship Schedule */}
      <section className="section" aria-labelledby="visit-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Plan a Visit</span>
            <h2 id="visit-heading">Location &amp; Worship Schedule</h2>
          </div>

          <div className="visit-grid">
            <article className="visit-card">
              <div className="visit-card__header">
                <span className="visit-card__icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <h3 className="visit-card__title">Church Location</h3>
              </div>
              <div>
                <p className="visit-card__address">{churchInfo.location}</p>
                <p className="visit-card__note">{churchInfo.locationNote}</p>
              </div>
            </article>

            <article className="visit-card">
              <div className="visit-card__header">
                <span className="visit-card__icon" aria-hidden="true">
                  <Clock size={20} />
                </span>
                <h3 className="visit-card__title">Sunday Worship Service</h3>
              </div>
              <span className="schedule-badge">
                <Clock size={13} aria-hidden="true" />
                <span>{churchInfo.worshipSchedule.status}</span>
              </span>
              <p className="visit-card__note">{churchInfo.worshipSchedule.note}</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

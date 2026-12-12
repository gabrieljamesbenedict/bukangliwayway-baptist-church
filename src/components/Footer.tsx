import { Link } from 'react-router';
import { Facebook, Youtube } from 'lucide-react';
import { ChurchCrest } from './ChurchCrest';
import { churchInfo } from '../data/churchInfo';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              <ChurchCrest variant="dark" size={46} />
              <div>
                <h2 className="footer__name">{churchInfo.name}</h2>
                <div className="footer__theme">{churchInfo.brandTheme}</div>
              </div>
            </div>
            <p className="footer__address">{churchInfo.location}</p>
          </div>

          <div>
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__nav-list">
              <li>
                <Link to="/" className="footer__nav-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/messages" className="footer__nav-link">
                  Messages &amp; Events
                </Link>
              </li>
              <li>
                <Link to="/resources" className="footer__nav-link">
                  Resources Library
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer__nav-link">
                  About &amp; Visit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Connect With Us</h3>
            <div className="footer__socials">
              {churchInfo.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-btn"
                  aria-label={`Visit ${churchInfo.name} on ${social.platform}`}
                >
                  {social.platform === 'YouTube' ? (
                    <Youtube size={18} aria-hidden="true" />
                  ) : (
                    <Facebook size={18} aria-hidden="true" />
                  )}
                  <span>{social.platform}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <blockquote className="footer__quote">
          <p className="footer__quote-text">“{churchInfo.scriptures.main.verse}”</p>
          <footer className="footer__quote-ref">
            — {churchInfo.scriptures.main.reference}
          </footer>
        </blockquote>

        <div className="footer__bottom">
          <span>
            © {currentYear} {churchInfo.name}. All rights reserved.
          </span>
          <span>{churchInfo.handle}</span>
        </div>
      </div>
    </footer>
  );
}

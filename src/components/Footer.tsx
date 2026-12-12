import { Link } from 'react-router';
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
              <ChurchCrest variant="dark" size={56} />
              <div>
                <h2 className="footer__name">{churchInfo.name}</h2>
                <p className="footer__address">{churchInfo.location}</p>
              </div>
            </div>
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
        </div>

        <div className="footer__bottom">
          <span>
            © {currentYear} {churchInfo.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}

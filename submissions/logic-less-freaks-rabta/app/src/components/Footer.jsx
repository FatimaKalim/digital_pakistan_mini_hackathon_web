import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-mark" aria-label="RABTA Home">
              <svg className="brand-emblem" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect width="64" height="64" rx="8" fill="#1B4332" />
                <path d="M32 10L46 24L32 38L18 24L32 10Z" stroke="#C8A96B" strokeWidth="2.5" />
                <path d="M32 26L46 40L32 54L18 40L32 26Z" stroke="#F9F6F0" strokeWidth="2.5" />
                <circle cx="32" cy="32" r="3.5" fill="#C8A96B" />
              </svg>
              <span className="brand-text">
                <span className="brand-name">RABTA</span>
                <span className="brand-sub">Different Roots · One Nation</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              A digital cultural discovery platform built for the Digital Pakistan Mini Hackathon,
              encouraging curiosity, empathy, and genuine connection across Pakistan’s regions and
              languages.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Platform</h2>
            <ul className="footer-links">
              <li><Link to="/explore">Explore Pakistan</Link></li>
              <li><Link to="/languages">Language Bridge</Link></li>
              <li><Link to="/challenges">Culture Challenges</Link></li>
              <li><Link to="/compare">Cultural Comparison</Link></li>
              <li><Link to="/passport">My Passport</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Regions</h2>
            <ul className="footer-links">
              <li><Link to="/explore?region=punjab">Punjab</Link></li>
              <li><Link to="/explore?region=sindh">Sindh</Link></li>
              <li><Link to="/explore?region=khyber-pakhtunkhwa">Khyber Pakhtunkhwa</Link></li>
              <li><Link to="/explore?region=balochistan">Balochistan</Link></li>
              <li><Link to="/explore?region=gilgit-baltistan">Gilgit-Baltistan</Link></li>
              <li><Link to="/explore?region=azad-kashmir">Azad Jammu &amp; Kashmir</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Guiding Principle</h2>
            <p className="footer-quote">“Unity, Faith, Discipline.”</p>
            <p className="footer-quote-attr">
              Quaid-e-Azam Muhammad Ali Jinnah · Problem 1: Unity across provinces &amp; languages
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            RABTA — All progress is stored locally in your browser. No personal data is collected or
            transmitted.
          </span>
          <span>
            Baltit Fort photo credit: Bilal Javed Awan, Wikimedia Commons (CC BY-SA 3.0).
          </span>
        </div>
      </div>
    </footer>
  )
}

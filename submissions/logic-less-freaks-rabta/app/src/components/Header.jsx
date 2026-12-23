import {
  ArrowLeftRight,
  Compass,
  Home,
  Languages,
  Menu,
  Sparkles,
  Stamp,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/explore', label: 'Explore Pakistan', icon: Compass },
  { to: '/languages', label: 'Language Bridge', icon: Languages },
  { to: '/challenges', label: 'Culture Challenges', icon: Sparkles },
  { to: '/compare', label: 'Cultural Comparison', icon: ArrowLeftRight },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { unlockedCount, showUrduSubtitles, toggleUrduSubtitles } = useProgress()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-mark" aria-label="RABTA — Home">
          <svg
            className="brand-emblem"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <rect width="64" height="64" rx="12" fill="#1B4332" />
            <path d="M32 10L46 24L32 38L18 24L32 10Z" stroke="#C8A96B" strokeWidth="2.5" />
            <path d="M32 26L46 40L32 54L18 40L32 26Z" stroke="#F9F6F0" strokeWidth="2.5" />
            <circle cx="32" cy="32" r="3.5" fill="#C8A96B" />
          </svg>
          <span className="brand-text">
            <span className="brand-name">RABTA</span>
            <span className="brand-sub">Different Roots · One Nation</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="nav-pill-track">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                >
                  <Icon size={15} strokeWidth={1.9} className="nav-link__icon" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </div>
        </nav>

        <div className="header-actions">
          <NavLink
            to="/passport"
            className={({ isActive }) => `passport-btn ${isActive ? 'is-active' : ''}`}
          >
            <Stamp size={15} strokeWidth={1.9} className="passport-btn__icon" aria-hidden="true" />
            <span className="passport-btn__label">My Passport</span>
            {unlockedCount > 0 && (
              <span
                className="passport-pill"
                aria-label={`${unlockedCount} achievement badges earned`}
              >
                {unlockedCount}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className={`lang-switch ${showUrduSubtitles ? 'is-on' : 'is-off'}`}
            onClick={toggleUrduSubtitles}
            aria-pressed={showUrduSubtitles}
            title="Toggle Urdu script labels across the platform"
          >
            <span className="lang-switch__track" aria-hidden="true">
              <span className="lang-switch__thumb" />
            </span>
            <span className="lang-switch__label">
              {showUrduSubtitles ? (
                <>
                  <span className="lang-switch__urdu" lang="ur">اردو</span>
                  <span>On</span>
                </>
              ) : (
                'EN Only'
              )}
            </span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              <span className="mobile-nav-link__content">
                <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                <span>{item.label}</span>
              </span>
            </NavLink>
          )
        })}

        <NavLink
          to="/passport"
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) => `nav-link nav-link--passport ${isActive ? 'is-active' : ''}`}
        >
          <span className="mobile-nav-link__content">
            <Stamp size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>My Passport</span>
          </span>
          <span className="passport-pill">{unlockedCount}</span>
        </NavLink>
      </nav>
    </header>
  )
}

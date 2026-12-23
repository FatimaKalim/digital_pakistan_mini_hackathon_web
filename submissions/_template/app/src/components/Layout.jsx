import { X } from 'lucide-react'
import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { BadgeIcon } from './BadgeIcon'
import { CulturalBackground } from './CulturalBackground'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()
  const { activeToast, dismissToast } = useProgress()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  // Auto-dismiss unlocked badge toast after 6 seconds
  useEffect(() => {
    if (!activeToast) return undefined
    const timer = window.setTimeout(dismissToast, 6000)
    return () => window.clearTimeout(timer)
  }, [activeToast, dismissToast])

  return (
    <div className="app-shell">
      <CulturalBackground />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" style={{ flex: 1 }}>
        <Outlet />
      </main>

      <Footer />

      {activeToast && (
        <div
          className="achievement-toast"
          role="status"
          aria-live="polite"
        >
          <BadgeIcon
            icon={activeToast.icon}
            color={activeToast.color}
            accent={activeToast.accent}
            unlocked
            size={52}
          />
          <div>
            <p className="achievement-toast__label">Passport Badge Earned</p>
            <p className="achievement-toast__title">{activeToast.name}</p>
            <p className="achievement-toast__desc">{activeToast.description}</p>
            <Link
              to="/passport"
              onClick={dismissToast}
              style={{
                display: 'inline-block',
                marginTop: '0.35rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#1b4332',
                textDecoration: 'underline',
              }}
            >
              View in My Passport
            </Link>
          </div>
          <button
            type="button"
            className="achievement-toast__close"
            onClick={dismissToast}
            aria-label="Dismiss achievement notification"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

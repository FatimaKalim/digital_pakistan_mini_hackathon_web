import { ArrowRight, Check, RotateCcw, Stamp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BadgeIcon } from '../components/BadgeIcon'
import { useProgress } from '../context/ProgressContext'
import { BADGES } from '../data/badges'
import { CHALLENGE_CATEGORIES } from '../data/challenges'
import { LANGUAGES } from '../data/languages'
import { REGIONS } from '../data/regions'
import './PassportPage.css'

export function PassportPage() {
  const { progress, showUrduSubtitles, resetProgress } = useProgress()
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)

  useEffect(() => {
    if (!confirmResetOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setConfirmResetOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [confirmResetOpen])

  const totalPhrases = LANGUAGES.reduce((sum, lang) => sum + lang.phrases.length, 0)
  const challengeCount = Object.keys(progress.completedChallenges).length
  const unlockedBadges = BADGES.filter((b) => b.isUnlocked(progress))
  const lockedBadges = BADGES.filter((b) => !b.isUnlocked(progress))

  // Overall balanced passport percentage across 4 pillars
  const regionShare = Math.min(progress.exploredRegions.length / REGIONS.length, 1)
  const phraseShare = Math.min(progress.learnedPhrases.length / Math.min(totalPhrases, 12), 1)
  const challengeShare = Math.min(challengeCount / CHALLENGE_CATEGORIES.length, 1)
  const compareShare = Math.min(progress.comparisonsCompleted.length / 3, 1)
  const overallPercent = Math.round(
    ((regionShare + phraseShare + challengeShare + compareShare) / 4) * 100
  )

  const handleConfirmReset = () => {
    resetProgress()
    setConfirmResetOpen(false)
  }

  return (
    <>
      <div className="page-header">
        <div className="container page-header__grid">
          <div>
            <span className="eyebrow eyebrow--emerald">Feature 05 · Your Cultural Journey</span>
            <h1 className="page-header__title">Digital Cultural Passport</h1>
            <p className="page-header__lead">
              Every region you visit, phrase you learn, challenge you finish, and comparison you
              explore is automatically recorded right here—saved locally in your browser so your
              stamps stay with you.
            </p>
          </div>
          <div className="page-header__meta">
            {showUrduSubtitles && (
              <p className="urdu-script page-header__urdu" lang="ur">
                ڈیجیٹل ثقافتی پاسپورٹ
              </p>
            )}
            <p>
              <strong>
                {unlockedBadges.length} of {BADGES.length}
              </strong>{' '}
              badges unlocked
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="passport-booklet">
            {/* Passport Cover Header */}
            <div className="passport-booklet__top">
              <div>
                <div className="passport-booklet__emblem-row">
                  <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <rect width="64" height="64" rx="8" fill="rgba(249,246,240,0.08)" stroke="#be9b60" strokeWidth="2" />
                    <path d="M32 10L46 24L32 38L18 24L32 10Z" stroke="#be9b60" strokeWidth="2.4" />
                    <path d="M32 26L46 40L32 54L18 40L32 26Z" stroke="#f9f6f0" strokeWidth="2.4" />
                    <circle cx="32" cy="32" r="3.5" fill="#be9b60" />
                  </svg>
                  <div>
                    <p className="passport-booklet__kicker">RABTA · Unity Across Pakistan</p>
                    <h2 className="passport-booklet__title">Cultural Explorer Passport</h2>
                  </div>
                </div>
                <p className="passport-booklet__sub">
                  Holder progress is computed strictly from genuine interactions across Explore
                  Pakistan, Language Bridge, Culture Challenges, and Cultural Comparison. No account
                  or personal data is required.
                </p>
              </div>

              <div className="passport-overall">
                <div className="passport-overall__top">
                  <span style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(249,246,240,0.8)' }}>
                    Discovery Completion
                  </span>
                  <span className="passport-overall__percent">{overallPercent}%</span>
                </div>
                <div className="progress-bar" style={{ backgroundColor: 'rgba(249,246,240,0.24)', height: '8px' }}>
                  <div
                    className="progress-bar__fill"
                    style={{ width: `${Math.max(overallPercent, overallPercent > 0 ? 4 : 0)}%`, background: 'linear-gradient(90deg, #c8a45f, #ebd094)' }}
                  />
                </div>
                <p style={{ marginTop: '0.65rem', fontSize: '0.76rem', color: 'rgba(249,246,240,0.78)' }}>
                  {unlockedBadges.length === BADGES.length
                    ? 'You have unlocked every badge in the RABTA Cultural Passport!'
                    : `Keep exploring to unlock ${lockedBadges.length} remaining badge${
                        lockedBadges.length === 1 ? '' : 's'
                      }.`}
                </p>
              </div>
            </div>

            {/* Live Metrics Row */}
            <div className="passport-metrics">
              <div className="passport-metric">
                <strong>
                  {progress.exploredRegions.length}/{REGIONS.length}
                </strong>
                <span>Regions Explored</span>
              </div>
              <div className="passport-metric">
                <strong>{progress.languagePracticeCompleted.length}</strong>
                <span>Languages Practiced</span>
              </div>
              <div className="passport-metric">
                <strong>{progress.learnedPhrases.length}</strong>
                <span>Phrases Learned</span>
              </div>
              <div className="passport-metric">
                <strong>
                  {challengeCount}/{CHALLENGE_CATEGORIES.length}
                </strong>
                <span>Challenges Completed</span>
              </div>
              <div className="passport-metric">
                <strong>{progress.comparisonsCompleted.length}</strong>
                <span>Comparisons Made</span>
              </div>
            </div>

            {/* Regional Stamps */}
            <div className="passport-section">
              <span className="eyebrow eyebrow--emerald">Regional Stamps</span>
              <h2 style={{ marginTop: '0.3rem' }}>Six Regions of Pakistan</h2>
              <div className="stamps-grid">
                {REGIONS.map((region) => {
                  const stamped = progress.exploredRegions.includes(region.id)
                  return (
                    <Link
                      key={region.id}
                      to={`/explore?region=${region.id}`}
                      className={`stamp-tile ${stamped ? 'is-stamped' : ''}`}
                    >
                      <div>
                        <p
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.3rem',
                            fontWeight: 600,
                            lineHeight: 1.15,
                          }}
                        >
                          {region.name}
                        </p>
                        <p style={{ fontSize: '0.75rem', marginTop: 2 }}>
                          {stamped ? 'Visited & stamped' : 'Click to explore'}
                        </p>
                      </div>
                      <span className="stamp-seal" aria-hidden="true">
                        {stamped ? <Stamp size={18} /> : <ArrowRight size={15} />}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Unlocked Badges */}
            <div className="passport-section">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'end',
                  gap: '1rem',
                }}
              >
                <div>
                  <span className="eyebrow">Achievement Collection</span>
                  <h2 style={{ marginTop: '0.3rem' }}>
                    Earned Badges ({unlockedBadges.length})
                  </h2>
                </div>
              </div>

              {unlockedBadges.length === 0 ? (
                <div
                  style={{
                    marginTop: '1rem',
                    padding: '1.5rem',
                    background: 'rgba(255, 255, 255, 0.58)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.85)',
                    borderRadius: '20px',
                    boxShadow: '0 8px 32px rgba(27, 67, 50, 0.08)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-700)' }}>
                    Your passport is ready for its first stamp. Explore a region to earn{' '}
                    <strong>First Discovery</strong>.
                  </p>
                  <Link to="/explore" className="btn btn--primary btn--sm">
                    Explore Pakistan
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="badges-grid">
                  {unlockedBadges.map((badge) => (
                    <article key={badge.id} className="badge-card is-unlocked">
                      <BadgeIcon
                        icon={badge.icon}
                        color={badge.color}
                        accent={badge.accent}
                        unlocked
                        size={64}
                      />
                      <div className="badge-card__body">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                          <h3 className="badge-card__name">{badge.name}</h3>
                          <span className="tag tag--emerald">
                            <Check size={11} aria-hidden="true" />
                            Earned
                          </span>
                        </div>
                        <p className="badge-card__desc">{badge.description}</p>
                        {showUrduSubtitles && (
                          <p className="urdu-script" lang="ur" style={{ fontSize: '0.92rem', color: 'var(--gold-700)' }}>
                            {badge.urduName}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {lockedBadges.length > 0 && (
                <>
                  <h3 style={{ marginTop: '2rem', fontSize: '1.45rem', color: 'var(--ink-700)' }}>
                    Next Badges to Unlock ({lockedBadges.length})
                  </h3>
                  <div className="badges-grid">
                    {lockedBadges.map((badge) => {
                      const stat = badge.getProgress(progress)
                      const pct = Math.round((stat.current / stat.target) * 100)
                      return (
                        <article key={badge.id} className="badge-card">
                          <BadgeIcon
                            icon={badge.icon}
                            color={badge.color}
                            accent={badge.accent}
                            unlocked={false}
                            size={60}
                          />
                          <div className="badge-card__body">
                            <h4 className="badge-card__name" style={{ color: 'var(--ink-700)' }}>
                              {badge.name}
                            </h4>
                            <p className="badge-card__req">{badge.requirementText}</p>
                            <div className="progress-bar" style={{ marginTop: '0.5rem' }}>
                              <div className="progress-bar__fill" style={{ width: `${pct}%` }} />
                            </div>
                            <p style={{ fontSize: '0.7rem', color: 'var(--ink-500)', marginTop: 3 }}>
                              {stat.current} / {stat.target} completed
                            </p>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Recent Journey Log & Reset */}
            <div className="passport-section">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div>
                  <span className="eyebrow eyebrow--emerald">Activity Log</span>
                  <h2 style={{ marginTop: '0.25rem' }}>Recent Cultural Discoveries</h2>
                </div>
                <button
                  type="button"
                  className="btn btn--danger-outline btn--sm"
                  onClick={() => setConfirmResetOpen(true)}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset Passport Progress
                </button>
              </div>

              {progress.activityLog.length === 0 ? (
                <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--ink-500)' }}>
                  No recorded discoveries yet. Visit regions, learn phrases, complete challenges, or
                  compare provinces to see your journey log build here.
                </p>
              ) : (
                <ul className="activity-list">
                  {progress.activityLog.slice(0, 8).map((entry) => (
                    <li key={entry.id} className="activity-item">
                      <span style={{ color: 'var(--ink-900)', fontWeight: 500 }}>
                        {entry.label}
                      </span>
                      <span className="tag" style={{ textTransform: 'capitalize' }}>
                        {entry.type}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          onClick={() => setConfirmResetOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 id="reset-dialog-title" style={{ fontSize: '1.75rem' }}>
              Reset Passport Progress?
            </h2>
            <p style={{ marginTop: '0.65rem', fontSize: '0.9rem', color: 'var(--ink-600)' }}>
              This will permanently clear your explored regions, learned phrases, challenge scores,
              comparisons, and earned badges from this browser.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', marginTop: '1.5rem' }}>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setConfirmResetOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn--terracotta btn--sm"
                onClick={handleConfirmReset}
              >
                Yes, Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

import { ArrowLeftRight, ArrowRight, Link2, RotateCcw } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SafeImage } from '../components/SafeImage'
import { useProgress } from '../context/ProgressContext'
import { COMPARISON_ROWS, getSharedConnections } from '../data/comparisons'
import { getRegionById, REGIONS } from '../data/regions'
import './ComparisonPage.css'

const DEFAULT_A = 'sindh'
const DEFAULT_B = 'punjab'

export function ComparisonPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { progress, showUrduSubtitles, recordComparisonCompleted } = useProgress()

  const paramA = getRegionById(searchParams.get('a'))?.id
  const paramB = getRegionById(searchParams.get('b'))?.id

  const regionAId = paramA || DEFAULT_A
  const regionBId =
    paramB && paramB !== regionAId
      ? paramB
      : regionAId === DEFAULT_B
      ? DEFAULT_A
      : DEFAULT_B

  const regionA = getRegionById(regionAId) || REGIONS[1]
  const regionB = getRegionById(regionBId) || REGIONS[0]
  const shared = getSharedConnections(regionA.id, regionB.id)

  useEffect(() => {
    if (regionA.id !== regionB.id) {
      recordComparisonCompleted(regionA.id, regionB.id, regionA.name, regionB.name)
    }
  }, [regionA.id, regionB.id, regionA.name, regionB.name, recordComparisonCompleted])

  const updatePair = (nextA, nextB) => {
    if (nextA === nextB) return
    setSearchParams({ a: nextA, b: nextB }, { replace: true })
  }

  const handleSwap = () => {
    updatePair(regionB.id, regionA.id)
  }

  const handleReset = () => {
    updatePair(DEFAULT_A, DEFAULT_B)
  }

  return (
    <>
      <div className="page-header">
        <div className="container page-header__grid">
          <div>
            <span className="eyebrow eyebrow--emerald">Feature 04 · Unity Through Discovery</span>
            <h1 className="page-header__title">Cultural Comparison</h1>
            <p className="page-header__lead">
              Appreciating what makes each region distinct is only half the story. Select any two
              regions side by side to uncover their shared rivers, poetry, crafts, and hospitality.
            </p>
          </div>
          <div className="page-header__meta">
            {showUrduSubtitles && (
              <p className="urdu-script page-header__urdu" lang="ur">
                ہمیں کیا جوڑتا ہے؟
              </p>
            )}
            <p>
              <strong>{progress.comparisonsCompleted.length}</strong> unique{' '}
              {progress.comparisonsCompleted.length === 1 ? 'pair' : 'pairs'} explored
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Controls */}
          <div className="compare-controls">
            <div className="select-group">
              <label htmlFor="region-a-select">First Region</label>
              <select
                id="region-a-select"
                value={regionA.id}
                onChange={(e) => updatePair(e.target.value, regionB.id)}
              >
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id} disabled={r.id === regionB.id}>
                    {r.name} {r.id === regionB.id ? '(selected on right)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="compare-action-pair">
              <button
                type="button"
                className="btn btn--outline"
                onClick={handleSwap}
                title="Swap regions"
                aria-label="Swap selected regions"
              >
                <ArrowLeftRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn--outline"
                onClick={handleReset}
                title="Reset comparison to Sindh and Punjab"
                aria-label="Reset comparison"
              >
                <RotateCcw size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="select-group">
              <label htmlFor="region-b-select">Second Region</label>
              <select
                id="region-b-select"
                value={regionB.id}
                onChange={(e) => updatePair(regionA.id, e.target.value)}
              >
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id} disabled={r.id === regionA.id}>
                    {r.name} {r.id === regionA.id ? '(selected on left)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Regional Visual Headers */}
          <div className="compare-visual-pair">
            {[regionA, regionB].map((r) => (
              <article key={r.id} className="compare-hero-card">
                <SafeImage src={r.image} alt={r.imageAlt} aspectRatio="16 / 9" />
                <div className="compare-hero-card__body">
                  <div className="compare-hero-card__top">
                    <h2 className="compare-hero-card__title">{r.name}</h2>
                    {showUrduSubtitles && (
                      <span className="urdu-script" lang="ur" style={{ fontSize: '1.3rem', color: 'var(--emerald-800)' }}>
                        {r.urduName}
                      </span>
                    )}
                  </div>
                  <p className="compare-hero-card__tagline">{r.tagline}</p>
                  <Link
                    to={`/explore?region=${r.id}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      marginTop: '0.65rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--emerald-800)',
                    }}
                  >
                    Read full {r.name} profile <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Centerpiece: What Brings Us Together? */}
          <section className="shared-showcase" aria-labelledby="shared-heading">
            <span className="eyebrow eyebrow--gold">
              <Link2 size={13} aria-hidden="true" />
              What Brings Us Together?
            </span>
            <h2 id="shared-heading" className="shared-showcase__title">
              {regionA.name} &amp; {regionB.name}
            </h2>
            <p className="shared-showcase__sub">{shared.headline}</p>

            <div className="shared-cards-grid">
              {shared.connections.map((item) => (
                <div key={item.title} className="shared-card">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Distinct Cultural Highlights Matrix */}
          <div style={{ marginBottom: '1rem' }}>
            <span className="eyebrow">Side-by-Side Traditions</span>
            <h2 style={{ marginTop: '0.35rem' }}>Celebrating Distinct Regional Expressions</h2>
          </div>

          <div className="compare-matrix" role="table" aria-label={`Comparison between ${regionA.name} and ${regionB.name}`}>
            <div className="compare-matrix__head" role="row">
              <div role="columnheader">Aspect</div>
              <div role="columnheader">{regionA.name}</div>
              <div role="columnheader">{regionB.name}</div>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div key={row.key} className="compare-matrix__row" role="row">
                <div className="compare-matrix__label" role="rowheader">
                  {row.label}
                </div>
                <div className="compare-matrix__val" role="cell" data-region={regionA.name}>
                  {regionA.highlights[row.key]}
                </div>
                <div className="compare-matrix__val" role="cell" data-region={regionB.name}>
                  {regionB.highlights[row.key]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

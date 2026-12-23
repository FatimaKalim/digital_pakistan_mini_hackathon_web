import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  MapPin,
  Shuffle,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SafeImage } from '../components/SafeImage'
import { useProgress } from '../context/ProgressContext'
import { getLanguageById } from '../data/languages'
import { getRegionById, REGIONS } from '../data/regions'
import './ExplorerPage.css'

const PROFILE_TABS = [
  { id: 'overview', label: 'Overview & Facts' },
  { id: 'identity', label: 'Languages & Clothing' },
  { id: 'living', label: 'Food & Festivals' },
  { id: 'heritage', label: 'Arts & Heritage' },
]

export function ExplorerPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { progress, showUrduSubtitles, recordRegionExplored } = useProgress()

  const selectedId = getRegionById(searchParams.get('region'))?.id || REGIONS[0].id
  const [tabState, setTabState] = useState({ regionId: selectedId, tab: 'overview', heritageIdx: 0 })

  const activeTab = tabState.regionId === selectedId ? tabState.tab : 'overview'
  const openHeritageIdx = tabState.regionId === selectedId ? tabState.heritageIdx : 0

  const region = getRegionById(selectedId) || REGIONS[0]
  const primaryLang = getLanguageById(region.primaryLanguageId)
  const relatedRegion = getRegionById(region.relatedRegionIds[0]) || REGIONS[1]

  // Record the active region as explored in shared progress
  useEffect(() => {
    recordRegionExplored(region.id, region.name)
  }, [region.id, region.name, recordRegionExplored])

  const handleSelectRegion = (id) => {
    setTabState({ regionId: id, tab: 'overview', heritageIdx: 0 })
    setSearchParams({ region: id }, { replace: true })
  }

  const setActiveTab = (tab) => {
    setTabState({ regionId: selectedId, tab, heritageIdx: openHeritageIdx })
  }

  const setOpenHeritageIdx = (heritageIdx) => {
    setTabState({ regionId: selectedId, tab: activeTab, heritageIdx })
  }

  const handleDiscoverNew = () => {
    const unexploredOthers = REGIONS.filter(
      (r) => r.id !== region.id && !progress.exploredRegions.includes(r.id)
    )
    const pool =
      unexploredOthers.length > 0
        ? unexploredOthers
        : REGIONS.filter((r) => r.id !== region.id)
    const next = pool[Math.floor(Math.random() * pool.length)]
    if (next) {
      handleSelectRegion(next.id)
    }
  }

  return (
    <>
      <div className="page-header">
        <div className="container page-header__grid">
          <div>
            <span className="eyebrow eyebrow--emerald">Feature 01 · Regional Atlas</span>
            <h1 className="page-header__title">Pakistan Culture Explorer</h1>
            <p className="page-header__lead">
              Explore six regions through verified cultural notes on languages, cuisine, textiles,
              festivals, and heritage. Each region you open is stamped automatically inside your
              Digital Cultural Passport.
            </p>
          </div>
          <div className="page-header__meta">
            {showUrduSubtitles && (
              <p className="urdu-script page-header__urdu" lang="ur">
                پاکستان کی ثقافتی دریافت
              </p>
            )}
            <p>
              <strong>
                {progress.exploredRegions.length} of {REGIONS.length}
              </strong>{' '}
              regions explored
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="explorer-toolbar">
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.85rem',
                  color: 'var(--ink-600)',
                }}
              >
                <Compass size={16} color="#1b4332" aria-hidden="true" />
                Select a region below (directional index used to ensure accurate representation)
              </span>
            </div>

            <button
              type="button"
              className="btn btn--terracotta btn--sm"
              onClick={handleDiscoverNew}
            >
              <Shuffle size={14} aria-hidden="true" />
              Discover Somewhere New
            </button>
          </div>

          {/* Regional Selector Strip */}
          <div
            className="explorer-selector-grid"
            role="tablist"
            aria-label="Select a Pakistani region to explore"
          >
            {REGIONS.map((item) => {
              const isSelected = item.id === region.id
              const isExplored = progress.exploredRegions.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`region-chip-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => handleSelectRegion(item.id)}
                >
                  <div className="region-chip-card__thumb">
                    <SafeImage src={item.image} alt={item.name} aspectRatio="16 / 10" />
                    {isExplored && (
                      <span className="region-chip-card__badge" title="Explored">
                        <Check size={12} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <div className="region-chip-card__meta">
                    <span className="region-chip-card__zone">{item.coordinatesNote}</span>
                    <span className="region-chip-card__name">{item.name}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Selected Regional Profile */}
          <article className="profile-card" aria-live="polite">
            <div className="profile-hero">
              <div className="profile-hero__media">
                <SafeImage
                  src={region.image}
                  alt={region.imageAlt}
                  loading="eager"
                  className="safe-image"
                />
                <div className="profile-hero__credit">{region.imageCredit}</div>
              </div>

              <div className="profile-hero__content">
                <div className="profile-hero__top-row">
                  <span className="tag tag--emerald">
                    <MapPin size={12} aria-hidden="true" />
                    {region.coordinatesNote}
                  </span>
                  <span className="tag tag--gold">
                    <Check size={12} aria-hidden="true" />
                    Stamped in Passport
                  </span>
                </div>

                {showUrduSubtitles && (
                  <p className="urdu-script profile-hero__urdu" lang="ur">
                    {region.urduName}
                  </p>
                )}

                <h2 className="profile-hero__title">{region.name}</h2>
                <p className="profile-hero__tagline">{region.tagline}</p>
                <p className="profile-hero__overview">{region.overview}</p>

                <dl className="profile-facts-row">
                  <div>
                    <dt>Capital / Administrative Center</dt>
                    <dd>{region.capital}</dd>
                  </div>
                  <div>
                    <dt>Landscape</dt>
                    <dd>{region.landscape}</dd>
                  </div>
                </dl>

                <div className="diversity-note">
                  <strong>Honoring Internal Diversity: </strong>
                  {region.diversityNote}
                </div>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="profile-tabs" role="tablist" aria-label="Cultural profile categories">
              {PROFILE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`profile-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="profile-body">
              {activeTab === 'overview' && (
                <div className="detail-grid">
                  <div className="detail-block">
                    <h3 className="detail-block__title">Everyday Traditions &amp; Warmth</h3>
                    <p>{region.traditions}</p>
                    <div className="tag-cloud" style={{ marginTop: '1.25rem' }}>
                      <span className="tag tag--emerald">Capital: {region.capital}</span>
                      <span className="tag tag--terracotta">{region.languages.length}+ language groups</span>
                    </div>
                  </div>

                  <div>
                    <h3
                      className="detail-block__title"
                      style={{ marginBottom: '0.85rem' }}
                    >
                      Did You Know?
                    </h3>
                    <div className="fact-list">
                      {region.facts.map((fact, idx) => (
                        <div key={fact} className="fact-item">
                          <span className="fact-item__num">0{idx + 1}</span>
                          <span>{fact}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'identity' && (
                <div className="detail-grid">
                  <div className="detail-block">
                    <h3 className="detail-block__title">Languages Spoken</h3>
                    <p>
                      Communities across {region.name} speak a rich tapestry of mother tongues
                      alongside Urdu:
                    </p>
                    <div className="tag-cloud">
                      {region.languages.map((lang) => (
                        <span key={lang} className="tag tag--emerald">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="detail-block">
                    <h3 className="detail-block__title">Traditional Clothing</h3>
                    <p>{region.clothing}</p>
                  </div>
                </div>
              )}

              {activeTab === 'living' && (
                <div className="detail-grid">
                  <div className="detail-block">
                    <h3 className="detail-block__title">Regional Cuisine</h3>
                    <p>{region.food}</p>
                  </div>
                  <div className="detail-block">
                    <h3 className="detail-block__title">Festivals &amp; Gatherings</h3>
                    <p>{region.festivals}</p>
                  </div>
                </div>
              )}

              {activeTab === 'heritage' && (
                <div className="detail-grid">
                  <div className="detail-block">
                    <h3 className="detail-block__title">Arts &amp; Craftsmanship</h3>
                    <p>{region.artsAndCrafts}</p>
                  </div>

                  <div>
                    <h3 className="detail-block__title" style={{ marginBottom: '0.85rem' }}>
                      Notable Heritage Sites
                    </h3>
                    <div className="heritage-accordion">
                      {region.heritage.map((site, idx) => {
                        const isOpen = openHeritageIdx === idx
                        return (
                          <div key={site.title} className="heritage-item">
                            <button
                              type="button"
                              className="heritage-item__summary"
                              aria-expanded={isOpen}
                              onClick={() => setOpenHeritageIdx(isOpen ? -1 : idx)}
                            >
                              <span>{site.title}</span>
                              {isOpen ? (
                                <ChevronUp size={18} aria-hidden="true" />
                              ) : (
                                <ChevronDown size={18} aria-hidden="true" />
                              )}
                            </button>
                            {isOpen && (
                              <div className="heritage-item__content">{site.detail}</div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Connected Next-Step Actions */}
            <div className="profile-next-strip">
              <div style={{ fontSize: '0.875rem', color: 'var(--ink-700)' }}>
                <strong>Continue your journey from {region.name}:</strong>
              </div>
              <div className="profile-next-strip__links">
                <Link
                  to={`/languages?lang=${primaryLang.id}`}
                  className="btn btn--outline btn--sm"
                >
                  Practice {primaryLang.name} phrases
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to={`/compare?a=${region.id}&b=${relatedRegion.id}`}
                  className="btn btn--primary btn--sm"
                >
                  Compare with {relatedRegion.name}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}

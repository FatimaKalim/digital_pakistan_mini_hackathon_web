import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroImage from '../assets/rabta_hero.jpg'
import { GlassFolder } from '../components/GlassFolder'
import { SafeImage } from '../components/SafeImage'
import { useProgress } from '../context/ProgressContext'
import { BADGES } from '../data/badges'
import { REGIONS } from '../data/regions'
import './HomePage.css'

const FEATURES = [
  {
    num: '01',
    title: 'Pakistan Culture Explorer',
    meta: 'Six Regional Profiles',
    description:
      'Step inside Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, Gilgit-Baltistan, and Azad Jammu & Kashmir—exploring languages, cuisine, crafts, attire, festivals, and living heritage.',
    to: '/explore',
    cta: 'Explore Regions',
  },
  {
    num: '02',
    title: 'Language Bridge',
    meta: 'Six Languages · Practice Mode',
    description:
      'Learn verified everyday greetings, introductions, and hospitality phrases across Urdu, Punjabi, Sindhi, Pashto, Balochi, and Saraiki—complete with Roman transliteration and interactive practice.',
    to: '/languages',
    cta: 'Learn Phrases',
  },
  {
    num: '03',
    title: 'Culture Connect Challenge',
    meta: 'Five Interactive Categories',
    description:
      'Test your curiosity through quizzes, craft-to-region matching, and phrase recognition—earning immediate explanations and fascinating cultural facts at every step.',
    to: '/challenges',
    cta: 'Start a Challenge',
  },
  {
    num: '04',
    title: 'Cultural Comparison',
    meta: 'What Brings Us Together?',
    description:
      'Place any two regions side by side to appreciate their distinct beauty while uncovering the shared rivers, poetry, tea rituals, and textile lineages that connect them.',
    to: '/compare',
    cta: 'Compare Regions',
  },
  {
    num: '05',
    title: 'Digital Cultural Passport',
    meta: 'Live Progress & Badges',
    description:
      'Watch your cultural journey come alive with regional stamps, learned phrase totals, and automatically awarded badges persisted right in your browser.',
    to: '/passport',
    cta: 'Open My Passport',
  },
]

const UNITY_PILLARS = [
  {
    num: 'Thread I',
    title: 'One River System, Many Voices',
    text: 'From ancient petroglyphs along the upper Indus in Gilgit-Baltistan through Punjab’s five rivers to Mohenjo-daro’s plains and Sindh’s coastal delta, water binds north and south into one shared geography.',
  },
  {
    num: 'Thread II',
    title: 'Hospitality Across Every Threshold',
    text: 'Whether welcomed in a Pashtun hujra with cardamom kahwa, a Sindhi otaq draped in Ajrak, a Balochi diwan, or a Kashmiri home over pink noon chai, honoring a guest defines communities across Pakistan.',
  },
  {
    num: 'Thread III',
    title: 'Craft & Poetry That Travel',
    text: 'Block-printed Ajrak, Balochi doch mirrorwork, Punjabi phulkari, and Kashmiri sozni embroidery preserve stories through handwork—echoing Sufi and folk verse loved far beyond regional borders.',
  },
]

export function HomePage() {
  const { progress, showUrduSubtitles, unlockedCount } = useProgress()

  const journeySteps = [
    {
      index: 'Step 1',
      title: 'Explore a Region',
      desc: 'Open Sindh or any region to read its full cultural profile.',
      to: '/explore?region=sindh',
      done: progress.exploredRegions.length >= 1,
    },
    {
      index: 'Step 2',
      title: 'Learn a Phrase',
      desc: 'Mark an everyday greeting or thank-you as learned.',
      to: '/languages',
      done: progress.learnedPhrases.length >= 1,
    },
    {
      index: 'Step 3',
      title: 'Try a Challenge',
      desc: 'Complete any quiz or tradition-matching round.',
      to: '/challenges',
      done: Object.keys(progress.completedChallenges).length >= 1,
    },
    {
      index: 'Step 4',
      title: 'Compare Regions',
      desc: 'Discover what brings two provinces closer together.',
      to: '/compare?a=sindh&b=punjab',
      done: progress.comparisonsCompleted.length >= 1,
    },
    {
      index: 'Step 5',
      title: 'Earn Your Stamps',
      desc: 'Inspect unlocked badges inside your Digital Passport.',
      to: '/passport',
      done: unlockedCount >= 2,
    },
  ]

  return (
    <>
      {/* Editorial Hero */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">Digital Pakistan · Unity</span>
            {showUrduSubtitles && (
              <p className="urdu-script hero__urdu" lang="ur">
                مختلف جڑیں۔ ایک قوم۔
              </p>
            )}
            <h1 className="hero__title">
              Different Roots. <em>One Nation.</em>
            </h1>
            <p className="hero__subtitle">
              Discover the cultures, languages, and everyday traditions that connect Pakistan—through
              curated regional profiles, interactive phrase cards, cultural challenges, and shared
              stories.
            </p>
            <div className="hero__actions">
              <Link to="/explore" className="btn btn--primary">
                Explore Pakistan
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/languages" className="btn btn--outline">
                Open Language Bridge
              </Link>
            </div>

            <div className="hero__progress-strip" aria-label="Your current cultural progress">
              <div className="hero__stat">
                <strong>
                  {progress.exploredRegions.length}/{REGIONS.length}
                </strong>
                <span>Regions Explored</span>
              </div>
              <div className="hero__stat">
                <strong>{progress.learnedPhrases.length}</strong>
                <span>Phrases Learned</span>
              </div>
              <div className="hero__stat">
                <strong>
                  {unlockedCount}/{BADGES.length}
                </strong>
                <span>Passport Badges</span>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <SafeImage
              src={heroImage}
              alt="Sunlit sandstone arches overlooking terraced Pakistani hills draped with traditional woven textiles"
              className="hero__image-frame"
              loading="eager"
            />
            <div className="hero__caption">
              <span>RABTA Cultural Atlas — Issue 01</span>
              <span>Architecture, Textiles &amp; Shared Heritage</span>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Discovery Strip */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow eyebrow--emerald">Regional Discovery</span>
              <h2 className="section-head__title">Six Regions, Countless Stories</h2>
              <p className="section-head__lead">
                Every province and territory holds layered languages, cuisines, and local traditions.
                Select any region below to open its full cultural profile and stamp your passport.
              </p>
            </div>
            <Link to="/explore" className="btn btn--outline">
              Full Atlas View
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="dotted-desk">
            <div className="region-gallery">
              {REGIONS.map((region, idx) => {
                const explored = progress.exploredRegions.includes(region.id)
                const relatedId = region.relatedRegionIds?.[0] || (region.id === 'sindh' ? 'punjab' : 'sindh')
                const folderFiles = [
                  {
                    name: `${region.name} Profile`,
                    meta: `Capital · ${region.capital}`,
                    to: `/explore?region=${region.id}`,
                  },
                  {
                    name: 'Regional Phrases',
                    meta: `${region.languages.length}+ language groups`,
                    to: `/languages?lang=${region.primaryLanguageId}`,
                  },
                  {
                    name: 'Compare Heritage',
                    meta: 'Shared rivers & crafts',
                    to: `/compare?a=${region.id}&b=${relatedId}`,
                  },
                ]
                return (
                  <GlassFolder
                    key={region.id}
                    label={region.name}
                    urduLabel={showUrduSubtitles ? region.urduName : undefined}
                    meta={region.coordinatesNote}
                    tagline={region.tagline}
                    description={region.overview}
                    image={region.image}
                    imageAlt={region.imageAlt}
                    files={folderFiles}
                    stamped={explored}
                    footerLeft={region.capital}
                    to={`/explore?region=${region.id}`}
                    ctaLabel="Open profile"
                    labelPlacement={idx % 2 === 0 ? 'top-left' : 'top-right'}
                    appearDelay={idx * 70}
                  />
                )
              })}
            </div>
            <p className="desk-hint">Hover to lean · Click folder icon to fan out files</p>
          </div>
        </div>
      </section>

      {/* Five Connected Features Editorial Index */}
      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">How RABTA Works</span>
              <h2 className="section-head__title">Five Features, One Connected Journey</h2>
              <p className="section-head__lead">
                Unity is built through real curiosity and interaction. Every chapter of RABTA shares
                your progress directly with your Digital Cultural Passport.
              </p>
            </div>
          </div>

          <div className="feature-index">
            {FEATURES.map((feature) => (
              <div key={feature.num} className="feature-row">
                <div className="feature-row__num">{feature.num}</div>
                <div>
                  <h3 className="feature-row__title">{feature.title}</h3>
                  <p className="feature-row__meta">{feature.meta}</p>
                </div>
                <p className="feature-row__desc">{feature.description}</p>
                <div className="feature-row__action">
                  <Link to={feature.to} className="btn btn--outline btn--sm">
                    {feature.cta}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Brings Us Together? */}
      <section className="section section--emerald">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow eyebrow--gold">Quaid-e-Azam’s Principle · Unity</span>
              <h2 className="section-head__title">What Brings Us Together?</h2>
              <p
                className="section-head__lead"
                style={{ color: 'rgba(249, 246, 240, 0.85)' }}
              >
                Celebrating diversity does not mean overlooking what we share. Across geography,
                language, and craft, deep threads connect communities throughout Pakistan.
              </p>
            </div>
            <Link to="/compare" className="btn btn--outline-light">
              Explore Cultural Comparison
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="dotted-desk dotted-desk--dark">
            <div className="unity-grid">
              {UNITY_PILLARS.map((pillar, idx) => {
                const arts = ['verdant', 'ember', 'aurora']
                const targets = ['/explore', '/languages', '/compare']
                return (
                  <GlassFolder
                    key={pillar.num}
                    tone="dark"
                    art={arts[idx % arts.length]}
                    meta={pillar.num}
                    label={pillar.title}
                    description={pillar.text}
                    labelPlacement={idx === 1 ? 'top-right' : 'top-left'}
                    appearDelay={idx * 90}
                    footerLeft="Shared Heritage"
                    to={targets[idx % targets.length]}
                    ctaLabel="Explore"
                  />
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Connected Journey Strip */}
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ marginBottom: '1.5rem' }}>
            <div>
              <span className="eyebrow eyebrow--emerald">Your Discovery Path</span>
              <h2 className="section-head__title">Start Your First Cultural Journey</h2>
              <p className="section-head__lead">
                Follow a connected path across features—each completed step updates automatically
                here and inside your passport.
              </p>
            </div>
          </div>

          <div className="journey-strip">
            {journeySteps.map((step) => (
              <Link
                key={step.index}
                to={step.to}
                className={`journey-step ${step.done ? 'is-done' : ''}`}
              >
                <div className="journey-step__index">
                  <span>{step.index}</span>
                  {step.done && <Check size={14} aria-label="Completed" />}
                </div>
                <h3 className="journey-step__title">{step.title}</h3>
                <p className="journey-step__desc">{step.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

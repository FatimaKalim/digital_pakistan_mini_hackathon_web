import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'
import { getLanguageById, LANGUAGES, PHRASE_CATEGORIES } from '../data/languages'
import './LanguageBridgePage.css'

function buildPracticeQuestions(language) {
  const pool = language.phrases
  return pool.map((target, index) => {
    const distractors = pool
      .filter((p) => p.id !== target.id)
      .slice()
      .sort((a, b) => ((a.id.charCodeAt(a.id.length - 1) + index) % 7) - ((b.id.charCodeAt(b.id.length - 1) + index) % 7))
      .slice(0, 3)

    const options = [target.english, ...distractors.map((d) => d.english)]
    const shift = index % options.length
    const rotated = [...options.slice(shift), ...options.slice(0, shift)]

    return {
      phrase: target,
      options: rotated,
      correctIndex: rotated.indexOf(target.english),
    }
  })
}

export function LanguageBridgePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { progress, togglePhraseLearned, recordLanguagePractice, showUrduSubtitles } = useProgress()

  const selectedLangId = getLanguageById(searchParams.get('lang')).id
  const [category, setCategory] = useState('All')
  const [mode, setMode] = useState('cards') // 'cards' | 'practice'
  const [cardIndex, setCardIndex] = useState(0)
  const [showMeaning, setShowMeaning] = useState(true)
  const [showTranslit, setShowTranslit] = useState(true)

  // Practice mode state keyed to active language
  const [practiceIdx, setPracticeIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setScore] = useState(0)
  const [practiceDone, setPracticeDone] = useState(false)

  const language = getLanguageById(selectedLangId)

  const filteredPhrases = useMemo(() => {
    if (category === 'All') return language.phrases
    return language.phrases.filter((p) => p.category === category)
  }, [language, category])

  const practiceQuestions = useMemo(() => buildPracticeQuestions(language), [language])

  const resetPractice = () => {
    setPracticeIdx(0)
    setSelectedOption(null)
    setScore(0)
    setPracticeDone(false)
  }

  const handleSelectLanguage = (langId) => {
    setCategory('All')
    setCardIndex(0)
    resetPractice()
    setSearchParams({ lang: langId }, { replace: true })
  }

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat)
    setCardIndex(0)
  }

  const activePhrase = filteredPhrases[cardIndex] || filteredPhrases[0] || language.phrases[0]
  const isLearned = activePhrase ? progress.learnedPhrases.includes(activePhrase.id) : false

  const activeQuestion = practiceQuestions[practiceIdx]

  const handleAnswerSelect = (optIdx) => {
    if (selectedOption !== null || !activeQuestion) return
    setSelectedOption(optIdx)
    if (optIdx === activeQuestion.correctIndex) {
      setScore((s) => s + 1)
    }
  }

  const handleNextQuestion = () => {
    if (practiceIdx + 1 >= practiceQuestions.length) {
      setPracticeDone(true)
      recordLanguagePractice(language.id, language.name)
    } else {
      setPracticeIdx((i) => i + 1)
      setSelectedOption(null)
    }
  }

  return (
    <>
      <div className="page-header">
        <div className="container page-header__grid">
          <div>
            <span className="eyebrow eyebrow--emerald">Feature 02 · Everyday Phrases</span>
            <h1 className="page-header__title">Language Bridge</h1>
            <p className="page-header__lead">
              A warm greeting in someone’s mother tongue turns distance into kinship. Browse
              verified everyday expressions with Urdu meanings, Roman transliteration, and
              pronunciation guidance—or test yourself in Practice Mode.
            </p>
          </div>
          <div className="page-header__meta">
            {showUrduSubtitles && (
              <p className="urdu-script page-header__urdu" lang="ur">
                زبان کا پل
              </p>
            )}
            <p>
              <strong>{progress.learnedPhrases.length}</strong>{' '}
              {progress.learnedPhrases.length === 1 ? 'phrase' : 'phrases'} learned across Pakistan
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Language Tabs */}
          <div className="lang-tabs-row" role="tablist" aria-label="Select a Pakistani language">
            {LANGUAGES.map((lang) => {
              const learnedInLang = lang.phrases.filter((p) =>
                progress.learnedPhrases.includes(p.id)
              ).length
              return (
                <button
                  key={lang.id}
                  type="button"
                  role="tab"
                  aria-selected={lang.id === selectedLangId}
                  className={`lang-tab ${lang.id === selectedLangId ? 'is-active' : ''}`}
                  onClick={() => handleSelectLanguage(lang.id)}
                >
                  <span className="rtl-script lang-tab__native" lang="ur">
                    {lang.nativeName}
                  </span>
                  <span className="lang-tab__name">{lang.name}</span>
                  <span className="lang-tab__count">
                    {learnedInLang}/{lang.phrases.length} learned
                  </span>
                </button>
              )
            })}
          </div>

          {/* Honest Dialect & Reference Context */}
          <div className="lang-context-bar">
            <div>
              <p className="lang-context-bar__text">
                <strong>{language.regionLabel}:</strong> {language.dialectNote}
              </p>
              <p className="lang-context-bar__meta">
                Script: {language.scriptNote} · Reference: {language.references}
              </p>
            </div>

            <div className="mode-switch" role="tablist" aria-label="Learning mode">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'cards'}
                className={mode === 'cards' ? 'is-active' : ''}
                onClick={() => setMode('cards')}
              >
                Phrase Cards
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'practice'}
                className={mode === 'practice' ? 'is-active' : ''}
                onClick={() => {
                  setMode('practice')
                  resetPractice()
                }}
              >
                Practice Mode
              </button>
            </div>
          </div>

          {mode === 'cards' ? (
            <>
              {/* Category Filter */}
              <div className="lang-controls">
                <div className="category-pills" role="group" aria-label="Filter phrases by category">
                  {PHRASE_CATEGORIES.map((cat) => {
                    const count =
                      cat === 'All'
                        ? language.phrases.length
                        : language.phrases.filter((p) => p.category === cat).length
                    if (cat !== 'All' && count === 0) return null
                    return (
                      <button
                        key={cat}
                        type="button"
                        className={`cat-pill ${category === cat ? 'is-active' : ''}`}
                        onClick={() => handleCategoryChange(cat)}
                      >
                        {cat} ({count})
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Active Interactive Phrase Card */}
              {activePhrase && (
                <div className="phrase-deck" aria-live="polite">
                  <div className="phrase-deck__top">
                    <span className="tag tag--emerald">{activePhrase.category}</span>
                    <span>
                      Phrase {cardIndex + 1} of {filteredPhrases.length}
                    </span>
                  </div>

                  <div className="phrase-deck__body">
                    <p className="rtl-script phrase-deck__original" lang="ur">
                      {activePhrase.original}
                    </p>

                    <div className="phrase-deck__reveal-row">
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() => setShowTranslit((v) => !v)}
                        aria-pressed={showTranslit}
                      >
                        {showTranslit ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                        {showTranslit ? 'Hide Transliteration' : 'Reveal Transliteration'}
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() => setShowMeaning((v) => !v)}
                        aria-pressed={showMeaning}
                      >
                        {showMeaning ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                        {showMeaning ? 'Hide Meaning' : 'Reveal Meaning'}
                      </button>
                    </div>

                    {(showTranslit || showMeaning) && (
                      <div className="phrase-reveal-box">
                        {showTranslit && (
                          <div>
                            <p className="phrase-reveal-item__label">Roman Transliteration</p>
                            <p className="phrase-reveal-item__value">{activePhrase.transliteration}</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--ink-500)', marginTop: 2 }}>
                              Pronunciation guide: <em>{activePhrase.pronunciation}</em>
                            </p>
                          </div>
                        )}
                        {showMeaning && (
                          <>
                            <div>
                              <p className="phrase-reveal-item__label">English Meaning</p>
                              <p className="phrase-reveal-item__value">{activePhrase.english}</p>
                            </div>
                            <div>
                              <p className="phrase-reveal-item__label">Urdu Meaning</p>
                              <p className="urdu-script" lang="ur" style={{ fontSize: '1.15rem', color: 'var(--emerald-900)' }}>
                                {activePhrase.urduMeaning}
                              </p>
                            </div>
                          </>
                        )}
                        {activePhrase.note && (
                          <p
                            style={{
                              fontSize: '0.8rem',
                              color: 'var(--ink-600)',
                              borderTop: '1px solid var(--border-stone)',
                              paddingTop: '0.65rem',
                            }}
                          >
                            <strong>Usage note:</strong> {activePhrase.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="phrase-deck__footer">
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        disabled={filteredPhrases.length <= 1}
                        onClick={() =>
                          setCardIndex((i) => (i - 1 + filteredPhrases.length) % filteredPhrases.length)
                        }
                      >
                        <ArrowLeft size={14} aria-hidden="true" />
                        Previous
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        disabled={filteredPhrases.length <= 1}
                        onClick={() => setCardIndex((i) => (i + 1) % filteredPhrases.length)}
                      >
                        Next
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      className={`btn btn--sm ${isLearned ? 'btn--gold-ghost' : 'btn--primary'}`}
                      onClick={() =>
                        togglePhraseLearned(
                          activePhrase.id,
                          `${language.name} — ${activePhrase.transliteration}`
                        )
                      }
                    >
                      {isLearned ? <Check size={14} aria-hidden="true" /> : <BookOpen size={14} aria-hidden="true" />}
                      {isLearned ? 'Marked as Learned' : 'Mark as Learned'}
                    </button>
                  </div>
                </div>
              )}

              {/* Quick Select All Phrases in Current Filter */}
              <div className="phrase-list-grid">
                {filteredPhrases.map((p, idx) => {
                  const learned = progress.learnedPhrases.includes(p.id)
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`phrase-mini-card ${idx === cardIndex ? 'is-current' : ''}`}
                      onClick={() => setCardIndex(idx)}
                    >
                      <div>
                        <span className="tag" style={{ marginBottom: '0.45rem' }}>
                          {p.category}
                        </span>
                        <p className="rtl-script" lang="ur" style={{ fontSize: '1.25rem', color: 'var(--emerald-900)' }}>
                          {p.original}
                        </p>
                        <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-700)' }}>
                          {p.transliteration}
                        </p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--ink-500)' }}>{p.english}</p>
                      </div>
                      {learned && (
                        <span className="tag tag--emerald" aria-label="Learned">
                          <Check size={12} aria-hidden="true" />
                          Learned
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            /* Interactive Practice Mode */
            <div className="practice-card">
              {!practiceDone && activeQuestion ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.8rem',
                      color: 'var(--ink-500)',
                    }}
                  >
                    <span>
                      {language.name} Practice · Question {practiceIdx + 1} of{' '}
                      {practiceQuestions.length}
                    </span>
                    <span>
                      Score: <strong>{score}</strong>
                    </span>
                  </div>
                  <div className="progress-bar" role="progressbar" aria-valuenow={practiceIdx + 1} aria-valuemin={1} aria-valuemax={practiceQuestions.length}>
                    <div
                      className="progress-bar__fill"
                      style={{
                        width: `${((practiceIdx + (selectedOption !== null ? 1 : 0)) / practiceQuestions.length) * 100}%`,
                      }}
                    />
                  </div>

                  <p
                    style={{
                      marginTop: '1.75rem',
                      fontSize: '0.85rem',
                      color: 'var(--terracotta-700)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    What does this phrase mean?
                  </p>

                  <p
                    className="rtl-script"
                    lang="ur"
                    style={{
                      fontSize: 'clamp(1.75rem, 3vw, 2.3rem)',
                      color: 'var(--emerald-900)',
                      marginTop: '0.5rem',
                    }}
                  >
                    {activeQuestion.phrase.original}
                  </p>
                  <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--ink-600)' }}>
                    {activeQuestion.phrase.transliteration}
                  </p>

                  <div className="quiz-options">
                    {activeQuestion.options.map((opt, optIdx) => {
                      let statusClass = ''
                      if (selectedOption !== null) {
                        if (optIdx === activeQuestion.correctIndex) statusClass = 'is-correct'
                        else if (optIdx === selectedOption) statusClass = 'is-wrong'
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={selectedOption !== null}
                          className={`quiz-option ${statusClass}`}
                          onClick={() => handleAnswerSelect(optIdx)}
                        >
                          <span className="quiz-option__letter">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      )
                    })}
                  </div>

                  {selectedOption !== null && (
                    <>
                      <div
                        className={`quiz-feedback ${
                          selectedOption === activeQuestion.correctIndex ? 'is-correct' : 'is-wrong'
                        }`}
                        role="status"
                      >
                        <strong>
                          {selectedOption === activeQuestion.correctIndex
                            ? 'Shabash — Correct!'
                            : 'Not quite — here is the meaning:'}
                        </strong>{' '}
                        “{activeQuestion.phrase.english}”
                        <p className="urdu-script" lang="ur" style={{ marginTop: '0.25rem' }}>
                          {activeQuestion.phrase.urduMeaning}
                        </p>
                      </div>

                      <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn btn--primary"
                          onClick={handleNextQuestion}
                        >
                          {practiceIdx + 1 >= practiceQuestions.length
                            ? 'See Practice Results'
                            : 'Next Phrase'}
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div style={{ textAlign: 'center', paddingBlock: '1rem' }}>
                  <Sparkles size={32} color="#a68249" style={{ marginInline: 'auto' }} aria-hidden="true" />
                  <h2 style={{ marginTop: '0.75rem', fontSize: '2.2rem' }}>
                    {language.name} Practice Complete
                  </h2>
                  <p style={{ marginTop: '0.5rem', color: 'var(--ink-600)' }}>
                    You recognized <strong>{score}</strong> out of{' '}
                    <strong>{practiceQuestions.length}</strong> phrases correctly (
                    {Math.round((score / practiceQuestions.length) * 100)}%). This exercise has been
                    recorded in your Digital Cultural Passport.
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      gap: '0.75rem',
                      marginTop: '1.75rem',
                    }}
                  >
                    <button type="button" className="btn btn--outline" onClick={resetPractice}>
                      <RotateCcw size={14} aria-hidden="true" />
                      Practice Again
                    </button>
                    <Link to="/passport" className="btn btn--primary">
                      View My Passport
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

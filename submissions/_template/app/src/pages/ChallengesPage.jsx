import {
  ArrowLeft,
  ArrowRight,
  Award,
  RotateCcw,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GlassFolder } from '../components/GlassFolder'
import { useProgress } from '../context/ProgressContext'
import { CHALLENGE_CATEGORIES } from '../data/challenges'
import './ChallengesPage.css'

export function ChallengesPage() {
  const { progress, recordChallengeCompleted, showUrduSubtitles } = useProgress()

  const [activeCategoryId, setActiveCategoryId] = useState(null)
  const [questionIdx, setQuestionIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongCount, setWrongCount] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const activeCategory = CHALLENGE_CATEGORIES.find((c) => c.id === activeCategoryId) || null
  const activeQuestion = activeCategory ? activeCategory.questions[questionIdx] : null

  const completedCount = Object.keys(progress.completedChallenges).length

  const startChallenge = (categoryId) => {
    setActiveCategoryId(categoryId)
    setQuestionIdx(0)
    setSelectedOption(null)
    setCorrectCount(0)
    setWrongCount(0)
    setShowResults(false)
  }

  const exitToCategories = () => {
    setActiveCategoryId(null)
    setShowResults(false)
  }

  const handleSelectOption = (idx) => {
    if (selectedOption !== null || !activeQuestion) return
    setSelectedOption(idx)
    if (idx === activeQuestion.correctIndex) {
      setCorrectCount((c) => c + 1)
    } else {
      setWrongCount((w) => w + 1)
    }
  }

  const handleNext = () => {
    if (!activeCategory) return
    if (questionIdx + 1 >= activeCategory.questions.length) {
      setShowResults(true)
      recordChallengeCompleted(
        activeCategory.id,
        activeCategory.title,
        correctCount,
        activeCategory.questions.length
      )
    } else {
      setQuestionIdx((i) => i + 1)
      setSelectedOption(null)
    }
  }

  const percent = activeCategory
    ? Math.round((correctCount / activeCategory.questions.length) * 100)
    : 0

  return (
    <>
      <div className="page-header">
        <div className="container page-header__grid">
          <div>
            <span className="eyebrow eyebrow--emerald">Feature 03 · Discovery Game</span>
            <h1 className="page-header__title">Culture Connect Challenge</h1>
            <p className="page-header__lead">
              A joyful way to test what you know—and discover what you didn’t. Complete quizzes,
              match crafts to regions, and recognize greetings to earn your Culture Challenger stamp.
            </p>
          </div>
          <div className="page-header__meta">
            {showUrduSubtitles && (
              <p className="urdu-script page-header__urdu" lang="ur">
                ثقافتی رابطہ چیلنج
              </p>
            )}
            <p>
              <strong>
                {completedCount} of {CHALLENGE_CATEGORIES.length}
              </strong>{' '}
              categories completed
            </p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {!activeCategory ? (
            <div className="dotted-desk">
              <div className="challenge-grid">
                {CHALLENGE_CATEGORIES.map((cat, idx) => {
                  const record = progress.completedChallenges[cat.id]
                  const arts = ['aurora', 'verdant', 'ember', 'dusk', 'aurora']
                  const sampleFiles = cat.questions.slice(0, 3).map((q, qIdx) => ({
                    name: `Q${qIdx + 1}: ${q.prompt.slice(0, 42)}${q.prompt.length > 42 ? '…' : ''}`,
                    meta:
                      q.type === 'match-region'
                        ? 'Match Tradition'
                        : q.type === 'match-language'
                        ? 'Language Recognition'
                        : 'Multiple Choice',
                  }))
                  return (
                    <GlassFolder
                      key={cat.id}
                      label={cat.title}
                      meta={cat.badgeLabel}
                      tagline={cat.subtitle}
                      description={cat.description}
                      art={arts[idx % arts.length]}
                      files={sampleFiles}
                      stamped={Boolean(record)}
                      badge={record ? undefined : `${cat.questions.length} Qs`}
                      footerLeft={
                        record
                          ? `Best ${record.bestScore}/${record.totalQuestions}`
                          : `${cat.questions.length} curated questions`
                      }
                      onAction={() => startChallenge(cat.id)}
                      actionLabel={record ? 'Play Again' : 'Start Challenge'}
                      labelPlacement={idx % 2 === 0 ? 'top-left' : 'top-right'}
                      appearDelay={idx * 70}
                    />
                  )
                })}
              </div>
              <p className="desk-hint">Hover to lean · Click folder icon to preview questions</p>
            </div>
          ) : !showResults && activeQuestion ? (
            <div className="quiz-shell" aria-live="polite">
              <div className="quiz-shell__header">
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={exitToCategories}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  All Categories
                </button>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-700)', fontWeight: 600 }}>
                  {activeCategory.title} · {questionIdx + 1} / {activeCategory.questions.length}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--emerald-800)', fontWeight: 700 }}>
                  Score: {correctCount}
                </div>
              </div>

              <div style={{ paddingInline: '1.5rem' }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow={questionIdx + 1}
                  aria-valuemin={1}
                  aria-valuemax={activeCategory.questions.length}
                >
                  <div
                    className="progress-bar__fill"
                    style={{
                      width: `${
                        ((questionIdx + (selectedOption !== null ? 1 : 0)) /
                          activeCategory.questions.length) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div className="quiz-shell__body">
                <span className="tag tag--gold">
                  {activeQuestion.type === 'match-region'
                    ? 'Match the Tradition'
                    : activeQuestion.type === 'match-language'
                    ? 'Language Recognition'
                    : 'Cultural Question'}
                </span>

                <h2 style={{ marginTop: '0.85rem', fontSize: 'clamp(1.55rem, 2.5vw, 2rem)' }}>
                  {activeQuestion.prompt}
                </h2>

                {activeQuestion.clue && (
                  <div className="quiz-clue-box">{activeQuestion.clue}</div>
                )}

                <div className="quiz-options">
                  {activeQuestion.options.map((opt, idx) => {
                    let stateClass = ''
                    if (selectedOption !== null) {
                      if (idx === activeQuestion.correctIndex) stateClass = 'is-correct'
                      else if (idx === selectedOption) stateClass = 'is-wrong'
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={selectedOption !== null}
                        className={`quiz-option ${stateClass}`}
                        onClick={() => handleSelectOption(idx)}
                      >
                        <span className="quiz-option__letter">
                          {String.fromCharCode(65 + idx)}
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
                          ? 'Correct!'
                          : `Good try — the answer is ${activeQuestion.options[activeQuestion.correctIndex]}.`}
                      </strong>{' '}
                      {activeQuestion.explanation}
                    </div>

                    <div className="quiz-fact-box">
                      <strong>Cultural Fact: </strong>
                      {activeQuestion.fact}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                      <button type="button" className="btn btn--primary" onClick={handleNext}>
                        {questionIdx + 1 >= activeCategory.questions.length
                          ? 'View Results'
                          : 'Continue'}
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="quiz-shell">
              <div className="quiz-shell__body" style={{ textAlign: 'center' }}>
                <Award size={40} color="#a68249" style={{ marginInline: 'auto' }} aria-hidden="true" />
                <p
                  style={{
                    marginTop: '0.6rem',
                    fontSize: '0.78rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.14em',
                    color: 'var(--terracotta-700)',
                    fontWeight: 700,
                  }}
                >
                  Challenge Complete
                </p>
                <h2 style={{ marginTop: '0.35rem', fontSize: '2.35rem' }}>
                  {activeCategory.title}
                </h2>
                <p style={{ marginTop: '0.6rem', color: 'var(--ink-600)', maxWidth: '52ch', marginInline: 'auto' }}>
                  {percent >= 75
                    ? 'Wonderful curiosity! You demonstrated a strong appreciation of Pakistan’s cultural diversity and shared heritage.'
                    : 'Every question is a window into a neighbor’s story. Revisit the regions or phrases and play again anytime.'}
                </p>

                <div className="results-stats-grid">
                  <div className="result-stat-box">
                    <strong>{correctCount}</strong>
                    <span>Correct</span>
                  </div>
                  <div className="result-stat-box">
                    <strong>{wrongCount}</strong>
                    <span>Incorrect</span>
                  </div>
                  <div className="result-stat-box">
                    <strong>
                      {correctCount}/{activeCategory.questions.length}
                    </strong>
                    <span>Total Score</span>
                  </div>
                  <div className="result-stat-box">
                    <strong>{percent}%</strong>
                    <span>Completion</span>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    marginTop: '1.5rem',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => startChallenge(activeCategory.id)}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Retry Challenge
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={exitToCategories}
                  >
                    More Categories
                  </button>
                  <Link to="/passport" className="btn btn--primary">
                    Open My Passport
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

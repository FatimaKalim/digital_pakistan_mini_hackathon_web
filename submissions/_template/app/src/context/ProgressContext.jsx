import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { BADGES } from '../data/badges'
import {
  clearProgressStorage,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from '../utils/storage'

const ProgressContext = createContext(null)

function addLogEntry(existingLog, type, label) {
  const entry = {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    label: String(label).slice(0, 140),
    timestamp: new Date().toISOString(),
  }
  return [entry, ...existingLog].slice(0, 18)
}

function evaluateBadges(progress) {
  return BADGES.filter((badge) => badge.isUnlocked(progress)).map((badge) => badge.id)
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => loadProgress())
  const [showUrduSubtitles, setShowUrduSubtitles] = useState(true)
  const [toastQueue, setToastQueue] = useState([])
  const hydratedRef = useRef(false)

  // Save to localStorage whenever progress updates
  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  // Ensure any previously earned badges are synchronized on mount without duplicate toasts
  useEffect(() => {
    if (hydratedRef.current) return
    hydratedRef.current = true
    setProgress((prev) => {
      const earned = evaluateBadges(prev)
      const merged = [...new Set([...prev.unlockedBadgeIds, ...earned])]
      if (merged.length === prev.unlockedBadgeIds.length) return prev
      return { ...prev, unlockedBadgeIds: merged }
    })
  }, [])

  const commitUpdate = useCallback((updater) => {
    setProgress((prev) => {
      const draft = updater(prev)
      if (!draft || draft === prev) return prev

      const earnedNow = evaluateBadges(draft)
      const prevSet = new Set(prev.unlockedBadgeIds)
      const newlyUnlocked = earnedNow.filter((id) => !prevSet.has(id))

      if (newlyUnlocked.length > 0) {
        const badgeObjects = newlyUnlocked
          .map((id) => BADGES.find((b) => b.id === id))
          .filter(Boolean)
        if (badgeObjects.length > 0) {
          queueMicrotask(() => {
            setToastQueue((q) => [...q, ...badgeObjects])
          })
        }
      }

      return {
        ...draft,
        unlockedBadgeIds: [...new Set([...prev.unlockedBadgeIds, ...earnedNow])],
      }
    })
  }, [])

  const recordRegionExplored = useCallback(
    (regionId, regionName) => {
      if (!regionId) return
      commitUpdate((prev) => {
        if (prev.exploredRegions.includes(regionId)) return prev
        return {
          ...prev,
          exploredRegions: [...prev.exploredRegions, regionId],
          activityLog: addLogEntry(prev.activityLog, 'region', `Explored ${regionName || regionId}`),
        }
      })
    },
    [commitUpdate]
  )

  const togglePhraseLearned = useCallback(
    (phraseId, phraseLabel) => {
      if (!phraseId) return
      commitUpdate((prev) => {
        const exists = prev.learnedPhrases.includes(phraseId)
        if (exists) {
          return {
            ...prev,
            learnedPhrases: prev.learnedPhrases.filter((id) => id !== phraseId),
          }
        }
        return {
          ...prev,
          learnedPhrases: [...prev.learnedPhrases, phraseId],
          activityLog: addLogEntry(prev.activityLog, 'phrase', `Learned phrase: ${phraseLabel || phraseId}`),
        }
      })
    },
    [commitUpdate]
  )

  const recordLanguagePractice = useCallback(
    (languageId, languageName) => {
      if (!languageId) return
      commitUpdate((prev) => {
        const already = prev.languagePracticeCompleted.includes(languageId)
        return {
          ...prev,
          languagePracticeCompleted: already
            ? prev.languagePracticeCompleted
            : [...prev.languagePracticeCompleted, languageId],
          activityLog: addLogEntry(
            prev.activityLog,
            'practice',
            `Completed ${languageName || languageId} practice exercise`
          ),
        }
      })
    },
    [commitUpdate]
  )

  const recordChallengeCompleted = useCallback(
    (challengeId, challengeTitle, score, totalQuestions) => {
      if (!challengeId || totalQuestions <= 0) return
      commitUpdate((prev) => {
        const existing = prev.completedChallenges[challengeId]
        const nextBest = existing ? Math.max(existing.bestScore, score) : score
        const nextAttempts = existing ? existing.attempts + 1 : 1
        return {
          ...prev,
          completedChallenges: {
            ...prev.completedChallenges,
            [challengeId]: {
              bestScore: nextBest,
              totalQuestions,
              attempts: nextAttempts,
              completedAt: new Date().toISOString(),
            },
          },
          activityLog: addLogEntry(
            prev.activityLog,
            'challenge',
            `Completed ${challengeTitle} (${score}/${totalQuestions})`
          ),
        }
      })
    },
    [commitUpdate]
  )

  const recordComparisonCompleted = useCallback(
    (regionAId, regionBId, regionAName, regionBName) => {
      if (!regionAId || !regionBId || regionAId === regionBId) return
      const key = [regionAId, regionBId].sort().join('__')
      commitUpdate((prev) => {
        if (prev.comparisonsCompleted.includes(key)) return prev
        return {
          ...prev,
          comparisonsCompleted: [...prev.comparisonsCompleted, key],
          activityLog: addLogEntry(
            prev.activityLog,
            'comparison',
            `Compared ${regionAName || regionAId} & ${regionBName || regionBId}`
          ),
        }
      })
    },
    [commitUpdate]
  )

  const resetProgress = useCallback(() => {
    clearProgressStorage()
    setToastQueue([])
    setProgress(createInitialProgress())
  }, [])

  const dismissToast = useCallback(() => {
    setToastQueue((q) => q.slice(1))
  }, [])

  const toggleUrduSubtitles = useCallback(() => {
    setShowUrduSubtitles((v) => !v)
  }, [])

  const activeToast = toastQueue[0] || null

  const value = useMemo(
    () => ({
      progress,
      showUrduSubtitles,
      activeToast,
      unlockedCount: progress.unlockedBadgeIds.length,
      recordRegionExplored,
      togglePhraseLearned,
      recordLanguagePractice,
      recordChallengeCompleted,
      recordComparisonCompleted,
      resetProgress,
      dismissToast,
      toggleUrduSubtitles,
    }),
    [
      progress,
      showUrduSubtitles,
      activeToast,
      recordRegionExplored,
      togglePhraseLearned,
      recordLanguagePractice,
      recordChallengeCompleted,
      recordComparisonCompleted,
      resetProgress,
      dismissToast,
      toggleUrduSubtitles,
    ]
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress must be used inside a ProgressProvider')
  }
  return ctx
}

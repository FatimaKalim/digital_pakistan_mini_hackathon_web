/**
 * Safe localStorage persistence helper.
 * Validates schema and handles quota/privacy-mode errors gracefully.
 * Never stores credentials, PII, or sensitive data.
 */

export const STORAGE_KEY = 'rabta_cultural_progress_v1'

export function createInitialProgress() {
  return {
    version: 1,
    exploredRegions: [],
    learnedPhrases: [],
    languagePracticeCompleted: [],
    completedChallenges: {},
    comparisonsCompleted: [],
    activityLog: [],
    unlockedBadgeIds: [],
  }
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === 'string' && item.length <= 120)
}

function sanitizeChallenges(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const cleaned = {}
  for (const [key, entry] of Object.entries(raw)) {
    if (
      typeof key === 'string' &&
      key.length <= 80 &&
      entry &&
      typeof entry === 'object' &&
      typeof entry.bestScore === 'number' &&
      Number.isFinite(entry.bestScore) &&
      typeof entry.totalQuestions === 'number' &&
      Number.isFinite(entry.totalQuestions)
    ) {
      cleaned[key] = {
        bestScore: Math.max(0, Math.min(entry.bestScore, entry.totalQuestions)),
        totalQuestions: Math.max(1, Math.min(entry.totalQuestions, 100)),
        attempts: typeof entry.attempts === 'number' && entry.attempts > 0 ? Math.floor(entry.attempts) : 1,
        completedAt: typeof entry.completedAt === 'string' ? entry.completedAt.slice(0, 40) : '',
      }
    }
  }
  return cleaned
}

function sanitizeActivityLog(raw) {
  if (!Array.isArray(raw)) return []
  return raw
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.label === 'string' &&
        typeof item.type === 'string'
    )
    .slice(0, 24)
    .map((item) => ({
      id: item.id.slice(0, 100),
      type: item.type.slice(0, 40),
      label: item.label.slice(0, 140),
      timestamp: typeof item.timestamp === 'string' ? item.timestamp.slice(0, 40) : '',
    }))
}

export function loadProgress() {
  const fallback = createInitialProgress()
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback
    const rawText = window.localStorage.getItem(STORAGE_KEY)
    if (!rawText) return fallback
    const parsed = JSON.parse(rawText)
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return fallback

    return {
      version: 1,
      exploredRegions: isStringArray(parsed.exploredRegions)
        ? [...new Set(parsed.exploredRegions)]
        : [],
      learnedPhrases: isStringArray(parsed.learnedPhrases)
        ? [...new Set(parsed.learnedPhrases)]
        : [],
      languagePracticeCompleted: isStringArray(parsed.languagePracticeCompleted)
        ? [...new Set(parsed.languagePracticeCompleted)]
        : [],
      completedChallenges: sanitizeChallenges(parsed.completedChallenges),
      comparisonsCompleted: isStringArray(parsed.comparisonsCompleted)
        ? [...new Set(parsed.comparisonsCompleted)]
        : [],
      activityLog: sanitizeActivityLog(parsed.activityLog),
      unlockedBadgeIds: isStringArray(parsed.unlockedBadgeIds)
        ? [...new Set(parsed.unlockedBadgeIds)]
        : [],
    }
  } catch {
    return fallback
  }
}

export function saveProgress(progress) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}

export function clearProgressStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false
    window.localStorage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

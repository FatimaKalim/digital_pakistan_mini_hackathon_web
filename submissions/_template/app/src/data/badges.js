/**
 * Digital Cultural Passport achievement badge definitions.
 * Every badge unlocks strictly from real user progress across Features 1–4.
 */
export const BADGES = [
  {
    id: 'first-discovery',
    name: 'First Discovery',
    urduName: 'پہلی دریافت',
    description: 'Stepped beyond the familiar by exploring your first Pakistani region.',
    requirementText: 'Explore 1 region in Pakistan Culture Explorer.',
    color: '#1b4332',
    accent: '#be9b60',
    icon: 'compass',
    isUnlocked: (progress) => progress.exploredRegions.length >= 1,
    getProgress: (progress) => ({
      current: Math.min(progress.exploredRegions.length, 1),
      target: 1,
    }),
  },
  {
    id: 'language-explorer',
    name: 'Language Explorer',
    urduName: 'زبان شناس',
    description: 'Learned everyday greetings and phrases from Pakistan’s living languages.',
    requirementText: 'Learn 3 phrases or complete 1 language practice quiz.',
    color: '#994930',
    accent: '#be9b60',
    icon: 'languages',
    isUnlocked: (progress) =>
      progress.learnedPhrases.length >= 3 || progress.languagePracticeCompleted.length >= 1,
    getProgress: (progress) => ({
      current: progress.languagePracticeCompleted.length >= 1 ? 3 : Math.min(progress.learnedPhrases.length, 3),
      target: 3,
    }),
  },
  {
    id: 'culture-challenger',
    name: 'Culture Challenger',
    urduName: 'ثقافتی فاتح',
    description: 'Put your curiosity to the test in a Culture Connect Challenge.',
    requirementText: 'Complete at least 1 category in Culture Challenges.',
    color: '#876838',
    accent: '#1b4332',
    icon: 'award',
    isUnlocked: (progress) => Object.keys(progress.completedChallenges).length >= 1,
    getProgress: (progress) => ({
      current: Math.min(Object.keys(progress.completedChallenges).length, 1),
      target: 1,
    }),
  },
  {
    id: 'regional-connector',
    name: 'Regional Connector',
    urduName: 'رابطہ کار',
    description: 'Discovered what brings two different Pakistani regions together.',
    requirementText: 'Complete 1 side-by-side comparison in Cultural Comparison.',
    color: '#255a43',
    accent: '#b25d42',
    icon: 'bridge',
    isUnlocked: (progress) => progress.comparisonsCompleted.length >= 1,
    getProgress: (progress) => ({
      current: Math.min(progress.comparisonsCompleted.length, 1),
      target: 1,
    }),
  },
  {
    id: 'polyglot-friend',
    name: 'Bridge Builder',
    urduName: 'دوستی کا پل',
    description: 'Engaged deeply with multiple regional languages and cultural challenges.',
    requirementText: 'Learn 6 phrases and complete 3 challenge categories.',
    color: '#7c3a25',
    accent: '#be9b60',
    icon: 'sparkles',
    isUnlocked: (progress) =>
      progress.learnedPhrases.length >= 6 && Object.keys(progress.completedChallenges).length >= 3,
    getProgress: (progress) => ({
      current:
        Math.min(progress.learnedPhrases.length, 6) +
        Math.min(Object.keys(progress.completedChallenges).length, 3),
      target: 9,
    }),
  },
  {
    id: 'unity-explorer',
    name: 'Unity Explorer',
    urduName: 'سفیرِ اتحاد',
    description: 'Explored all six regions represented in RABTA—seeing the full tapestry of Pakistan.',
    requirementText: 'Explore all 6 regions in Pakistan Culture Explorer.',
    color: '#102a1f',
    accent: '#be9b60',
    icon: 'globe',
    isUnlocked: (progress) => progress.exploredRegions.length >= 6,
    getProgress: (progress) => ({
      current: Math.min(progress.exploredRegions.length, 6),
      target: 6,
    }),
  },
]

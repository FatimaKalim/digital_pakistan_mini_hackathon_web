import { Award, Compass, Globe2, Languages, Link2, Lock, Sparkles } from 'lucide-react'

const ICON_MAP = {
  compass: Compass,
  languages: Languages,
  award: Award,
  bridge: Link2,
  sparkles: Sparkles,
  globe: Globe2,
}

/**
 * Editorial museum-seal badge illustration rendered cleanly with SVG geometry.
 */
export function BadgeIcon({ icon = 'compass', color = '#1b4332', accent = '#be9b60', unlocked = false, size = 64 }) {
  const Icon = ICON_MAP[icon] || Award

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
      }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        style={{ position: 'absolute', inset: 0 }}
      >
        <polygon
          points="32,3 56,16 56,48 32,61 8,48 8,16"
          fill={unlocked ? color : '#ebe4d6'}
          stroke={unlocked ? accent : '#c8bfb0'}
          strokeWidth="2"
        />
        <polygon
          points="32,9 51,19.5 51,44.5 32,55 13,44.5 13,19.5"
          fill="none"
          stroke={unlocked ? 'rgba(249,246,240,0.45)' : 'rgba(108,101,91,0.28)'}
          strokeWidth="1"
          strokeDasharray={unlocked ? undefined : '2 2'}
        />
      </svg>
      <span style={{ position: 'relative', zIndex: 1, color: unlocked ? '#f9f6f0' : '#7b7368', display: 'flex' }}>
        {unlocked ? <Icon size={Math.round(size * 0.36)} strokeWidth={1.7} /> : <Lock size={Math.round(size * 0.31)} strokeWidth={1.7} />}
      </span>
    </div>
  )
}

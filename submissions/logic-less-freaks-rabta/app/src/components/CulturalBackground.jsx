import './CulturalBackground.css'

export function CulturalBackground() {
  return (
    <div className="cultural-bg" aria-hidden="true">
      <div className="cultural-bg__orb cultural-bg__orb--emerald" />
      <div className="cultural-bg__orb cultural-bg__orb--terracotta" />
      <div className="cultural-bg__orb cultural-bg__orb--saffron" />
      <div className="cultural-bg__orb cultural-bg__orb--sage" />

      <svg
        className="cultural-bg__pattern"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="rabta-mughal-jali"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer diamond lattice */}
            <path
              d="M48 0 L96 48 L48 96 L0 48 Z"
              fill="none"
              stroke="#1B4332"
              strokeWidth="1"
            />
            {/* Inner interlaced eight-point star / Mughal jali motif */}
            <path
              d="M48 16 L60 36 L80 48 L60 60 L48 80 L36 60 L16 48 L36 36 Z"
              fill="none"
              stroke="#1B4332"
              strokeWidth="0.9"
            />
            {/* Rotated inner square forming rub el hizb geometry */}
            <rect
              x="34"
              y="34"
              width="28"
              height="28"
              fill="none"
              stroke="#876838"
              strokeWidth="0.7"
            />
            <rect
              x="34"
              y="34"
              width="28"
              height="28"
              transform="rotate(45 48 48)"
              fill="none"
              stroke="#876838"
              strokeWidth="0.7"
            />
            {/* Center floral rosette */}
            <circle
              cx="48"
              cy="48"
              r="4.5"
              fill="none"
              stroke="#1B4332"
              strokeWidth="0.8"
            />
            {/* Corner diamond accents */}
            <path
              d="M0 10 L10 0 M86 0 L96 10 M96 86 L86 96 M10 96 L0 86"
              fill="none"
              stroke="#1B4332"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#rabta-mughal-jali)" />
      </svg>

      <div className="cultural-bg__grain" />
    </div>
  )
}

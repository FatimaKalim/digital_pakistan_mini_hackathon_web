/**
 * Subtle geometric heritage rule inspired by Pakistani tilework symmetry.
 */
export function EditorialRule({ label }) {
  return (
    <div className="editorial-rule" role="presentation">
      {label ? (
        <span
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {label}
        </span>
      ) : (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 2L18 10L10 18L2 10L10 2Z" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="10" cy="10" r="2" fill="currentColor" />
        </svg>
      )}
    </div>
  )
}

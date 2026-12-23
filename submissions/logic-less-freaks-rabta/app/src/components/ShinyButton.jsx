import { Link } from 'react-router-dom'
import './ShinyButton.css'

/**
 * ShinyButton — inspired by @hyperiux/components/shiny-button.
 * Features a rotating conic-gradient border, masked dot pattern, and inner
 * shimmer that intensifies on hover. Pure CSS, zero extra dependencies.
 */
export function ShinyButton({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}) {
  const variantClass =
    variant === 'outline'
      ? 'btn--outline'
      : variant === 'terracotta'
      ? 'btn--terracotta'
      : variant === 'outline-light' || variant === 'light'
      ? 'btn--outline-light'
      : variant === 'gold'
      ? 'btn--gold-ghost'
      : variant === 'danger'
      ? 'btn--danger-outline'
      : 'btn--primary'

  const sizeClass = size === 'sm' ? 'btn--sm' : ''
  const classes = `btn shiny-btn ${variantClass} ${sizeClass} ${className}`.trim()

  const content = (
    <span className="btn__content">{children}</span>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}

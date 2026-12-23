import { ArrowUpRight, Check, ChevronDown, FileText, FolderOpen } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './GlassFolder.css'

/**
 * GlassFolder — inspired by @kedhareswer/components/glass-folder-cards.
 * Frosted-glass folder card that assembles on scroll, leans toward the pointer
 * with live specular sheen, and opens to fan out its inner files as clickable items.
 */
export function GlassFolder({
  label,
  urduLabel,
  meta,
  tagline,
  description,
  tone = 'light', // 'light' (milk glass) | 'dark' (smoked glass)
  art = 'none', // 'photo' | 'aurora' | 'ember' | 'verdant' | 'dusk' | 'none'
  image,
  imageAlt = '',
  files = [],
  badge,
  stamped = false,
  to,
  ctaLabel = 'Open folder',
  onAction,
  actionLabel,
  labelPlacement = 'top-left', // 'top-left' | 'top-right'
  appearDelay = 0,
  className = '',
  defaultOpen = false,
  footerLeft,
  children,
}) {
  const cardRef = useRef(null)
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [hasAppeared, setHasAppeared] = useState(false)

  // Assemble on scroll
  useEffect(() => {
    const el = cardRef.current
    if (!el) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setHasAppeared(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasAppeared(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Escape closes an open folder
  useEffect(() => {
    if (!isOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen])

  // Pointer-tracking 3D lean + specular highlight
  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el || e.pointerType === 'touch') return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * 9
    const rotateX = (0.5 - py) * 7
    el.style.setProperty('--gf-rx', `${rotateX.toFixed(2)}deg`)
    el.style.setProperty('--gf-ry', `${rotateY.toFixed(2)}deg`)
    el.style.setProperty('--gf-mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--gf-my', `${(py * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--gf-rx', '0deg')
    el.style.setProperty('--gf-ry', '0deg')
    el.style.setProperty('--gf-mx', '50%')
    el.style.setProperty('--gf-my', '24%')
  }

  const toggleOpen = () => {
    if (files.length === 0) return
    setIsOpen((prev) => !prev)
  }

  const hasFiles = files.length > 0
  const artClass = image ? 'gf-art--photo' : `gf-art--${art}`

  return (
    <div
      ref={cardRef}
      className={`glass-folder ${tone === 'dark' ? 'glass-folder--dark' : 'glass-folder--light'} ${
        labelPlacement === 'top-right' ? 'glass-folder--tab-right' : 'glass-folder--tab-left'
      } ${hasAppeared ? 'is-appeared' : ''} ${isOpen ? 'is-open' : ''} ${className}`.trim()}
      style={{ '--gf-delay': `${appearDelay}ms` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="glass-folder__stage">
        {/* Backplate */}
        <div className="glass-folder__back" aria-hidden="true" />

        {/* Auto-sized sculpted folder tab with label */}
        <div className="glass-folder__tab-label">
          <span className="glass-folder__tab-dot" aria-hidden="true" />
          <span className="glass-folder__tab-text">{meta || (hasFiles ? `${files.length} files` : 'Folder')}</span>
        </div>

        {/* Stamp or corner badge */}
        {stamped ? (
          <span className="glass-folder__stamp" title="Explored">
            <Check size={11} aria-hidden="true" />
            Explored
          </span>
        ) : badge ? (
          <span className="glass-folder__corner-badge">{badge}</span>
        ) : null}

        {/* Inner fanned file sheets */}
        <div className={`glass-folder__pocket ${hasFiles ? 'has-files' : ''}`}>
          {/* Background decorative/photo sheet */}
          {image ? (
            <div className="glass-folder__sheet glass-folder__sheet--photo" aria-hidden={!isOpen}>
              <img src={image} alt={imageAlt} loading="lazy" />
              <div className="glass-folder__sheet-scrim" />
            </div>
          ) : (
            <div className={`glass-folder__sheet glass-folder__sheet--art ${artClass}`} aria-hidden="true" />
          )}

          {/* Real interactive preview files inside folder */}
          {hasFiles && (
            <div
              className="glass-folder__files"
              aria-label={`${label} quick files`}
              aria-hidden={!isOpen}
            >
              {files.slice(0, 3).map((file, idx) => {
                const fileInner = (
                  <>
                    <span className="glass-folder__file-icon" aria-hidden="true">
                      <FileText size={13} />
                    </span>
                    <span className="glass-folder__file-copy">
                      <strong>{file.name}</strong>
                      {file.meta && <small>{file.meta}</small>}
                    </span>
                    {file.to && <ArrowUpRight size={13} className="glass-folder__file-arrow" aria-hidden="true" />}
                  </>
                )

                const style = { '--gf-file-i': idx }
                return file.to ? (
                  <Link
                    key={`${file.name}-${idx}`}
                    to={file.to}
                    className={`glass-folder__file ${file.art ? `gf-file-art--${file.art}` : ''}`}
                    style={style}
                    tabIndex={isOpen ? 0 : -1}
                  >
                    {fileInner}
                  </Link>
                ) : (
                  <div
                    key={`${file.name}-${idx}`}
                    className={`glass-folder__file ${file.art ? `gf-file-art--${file.art}` : ''}`}
                    style={style}
                  >
                    {fileInner}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Frosted glass front flap */}
        <div className="glass-folder__front">
          <div className="glass-folder__sheen" aria-hidden="true" />
          <div className="glass-folder__dots" aria-hidden="true" />

          <div className="glass-folder__body">
            <div className="glass-folder__head">
              <div>
                {urduLabel && (
                  <span className="urdu-script glass-folder__urdu" lang="ur">
                    {urduLabel}
                  </span>
                )}
                <h3 className="glass-folder__title">{label}</h3>
              </div>
              {hasFiles && (
                <button
                  type="button"
                  className="glass-folder__toggle"
                  onClick={toggleOpen}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? `Close ${label} folder files` : `Open ${label} folder files`}
                  title={isOpen ? 'Close folder' : 'Peek inside folder'}
                >
                  {isOpen ? <ChevronDown size={15} /> : <FolderOpen size={14} />}
                </button>
              )}
            </div>

            {tagline && <p className="glass-folder__tagline">{tagline}</p>}
            {description && <p className="glass-folder__desc">{description}</p>}
            {children}

            {(footerLeft || to || onAction) && (
              <div className="glass-folder__footer">
                <span className="glass-folder__footer-meta">{footerLeft}</span>
                {to ? (
                  <Link to={to} className="btn btn--sm btn--outline glass-folder__cta">
                    {ctaLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                ) : onAction ? (
                  <button
                    type="button"
                    className="btn btn--sm btn--primary glass-folder__cta"
                    onClick={onAction}
                  >
                    {actionLabel || ctaLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

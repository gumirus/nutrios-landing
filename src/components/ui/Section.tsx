import type { ReactNode } from 'react'

export interface SectionProps {
  id: string
  title?: string
  lead?: string
  ariaLabel?: string
  children: ReactNode
  className?: string
}

export default function Section({
  id,
  title,
  lead,
  ariaLabel,
  children,
  className,
}: SectionProps) {
  const titleId = title ? `${id}-title` : undefined
  const classes = ['section', className].filter(Boolean).join(' ')

  return (
    <section
      id={id}
      className={classes}
      aria-labelledby={titleId}
      aria-label={title ? undefined : ariaLabel}
    >
      <div className="container">
        {title ? (
          <header className="section__head">
            <h2 id={titleId} className="section__title">
              {title}
            </h2>
            {lead ? <p className="section__lead">{lead}</p> : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  )
}

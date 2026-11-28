import type { ReactNode } from 'react'

type BadgeTone = 'neutral' | 'accent' | 'warm'

export interface BadgeProps {
  tone?: BadgeTone
  children: ReactNode
  className?: string
}

export default function Badge({ tone = 'neutral', children, className }: BadgeProps) {
  const classes = ['badge', `badge--${tone}`, className].filter(Boolean).join(' ')

  return <span className={classes}>{children}</span>
}

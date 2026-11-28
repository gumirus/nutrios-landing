import type { ElementType, ReactNode } from 'react'

export interface CardProps {
  children: ReactNode
  as?: ElementType
  className?: string
}

export default function Card({ children, as, className }: CardProps) {
  const Tag = as ?? 'div'
  const classes = ['card', className].filter(Boolean).join(' ')

  return <Tag className={classes}>{children}</Tag>
}

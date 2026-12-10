import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  variant?: 'neutral' | 'success' | 'danger'
}

export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  return <span className="ui-badge" data-variant={variant}>{children}</span>
}

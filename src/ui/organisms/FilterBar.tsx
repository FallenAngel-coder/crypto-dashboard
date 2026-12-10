import type { ReactNode } from 'react'

type FilterBarProps = {
  children: ReactNode
  action?: ReactNode
  variant?: 'wrap' | 'stack'
}

export function FilterBar({ children, action, variant = 'wrap' }: FilterBarProps) {
  return (
    <form className="ui-filter-bar" data-variant={variant} onSubmit={(event) => event.preventDefault()}>
      {children}
      {action && <div className="ui-filter-action">{action}</div>}
    </form>
  )
}

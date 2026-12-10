import type { ComponentProps } from 'react'

type SelectProps = ComponentProps<'select'> & {
  density?: 'regular' | 'compact'
}

export function Select({ density = 'regular', className, ...props }: SelectProps) {
  return <select {...props} className={`ui-control ui-select ${className ?? ''}`} data-size={density === 'compact' ? 'small' : 'regular'} />
}

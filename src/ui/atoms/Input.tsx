import type { ComponentProps } from 'react'

type InputProps = ComponentProps<'input'> & {
  density?: 'regular' | 'compact'
}

export function Input({ density = 'regular', className, ...props }: InputProps) {
  return <input {...props} className={`ui-control ui-input ${className ?? ''}`} data-size={density === 'compact' ? 'small' : 'regular'} />
}

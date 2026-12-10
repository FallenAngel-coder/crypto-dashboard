import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'small' | 'regular'
}

export function Button({ variant = 'secondary', size = 'regular', type = 'button', className, ...props }: ButtonProps) {
  return <button {...props} type={type} className={`ui-control ui-button ${className ?? ''}`} data-variant={variant} data-size={size} />
}

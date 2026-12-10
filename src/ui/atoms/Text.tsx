import type { ComponentProps } from 'react'

type TextProps = ComponentProps<'p'> & {
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'small'
  variant?: 'body' | 'muted' | 'title' | 'heading' | 'metric'
}

export function Text({ as: Element = 'p', variant = 'body', className, ...props }: TextProps) {
  return <Element {...props} className={`ui-text ${className ?? ''}`} data-variant={variant} />
}

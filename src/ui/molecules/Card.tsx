import type { ReactNode } from 'react'
import { Text } from '../atoms/Text'

type CardProps = {
  title: ReactNode
  children: ReactNode
  variant?: 'flat' | 'raised'
}

export function Card({ title, children, variant = 'flat' }: CardProps) {
  return (
    <section className="ui-card" data-variant={variant}>
      <Text as="h2" variant="heading">{title}</Text>
      {children}
    </section>
  )
}

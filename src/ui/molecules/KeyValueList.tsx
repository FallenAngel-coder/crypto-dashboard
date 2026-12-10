import type { ReactNode } from 'react'

type KeyValueListProps = {
  items: { label: string; value: ReactNode }[]
  density?: 'regular' | 'compact'
}

export function KeyValueList({ items, density = 'regular' }: KeyValueListProps) {
  return (
    <dl className="ui-key-value" data-density={density}>
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

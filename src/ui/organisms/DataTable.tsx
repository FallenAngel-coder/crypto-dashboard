import type { ReactNode } from 'react'
import { Button } from '../atoms/Button'

type Column = {
  id: string
  label: string
  align?: 'start' | 'end'
  sort?: 'ascending' | 'descending' | 'none'
  onSort?: () => void
}

type Row = {
  id: string
  label?: string
  cells: Record<string, ReactNode>
}

type DataTableProps = {
  label: string
  columns: readonly Column[]
  rows: Row[]
  density?: 'regular' | 'compact'
  onRowActivate?: (id: string) => void
}

export function DataTable({ label, columns, rows, density = 'regular', onRowActivate }: DataTableProps) {
  return (
    <div className="ui-table-scroll">
      <table className="ui-table" data-density={density} aria-label={label}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col" data-align={column.align} aria-sort={column.sort === 'none' ? undefined : column.sort}>
                {column.onSort
                  ? (
                    <Button size="small" onClick={column.onSort}>
                      {column.label}
                      {column.sort === 'ascending' && ' ↑'}
                      {column.sort === 'descending' && ' ↓'}
                    </Button>
                  )
                  : column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              aria-label={row.label}
              tabIndex={onRowActivate ? 0 : undefined}
              onClick={onRowActivate && (() => onRowActivate(row.id))}
              onKeyDown={onRowActivate && ((event) => {
                if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                  event.preventDefault()
                  onRowActivate(row.id)
                }
              })}
            >
              {columns.map((column) => <td key={column.id} data-align={column.align}>{row.cells[column.id]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

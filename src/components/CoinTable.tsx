import { useNavigate } from 'react-router'
import type { Coin, SortDirection, SortField } from '../types'
import { Card } from '../ui/molecules/Card'
import { DataTable } from '../ui/organisms/DataTable'
import FavoriteButton from './FavoriteButton'

type CoinTableProps = {
  coins: Coin[]
  sortField: SortField
  sortDirection: SortDirection
  onSort: (field: SortField) => void
}

function CoinTable({ coins, sortField, sortDirection, onSort }: CoinTableProps) {
  const navigate = useNavigate()
  const direction = sortDirection === 'asc' ? 'ascending' : 'descending'
  const columns = [
    { id: 'name', label: 'Назва монети', sort: sortField === 'name' ? direction : 'none', onSort: () => onSort('name') },
    { id: 'symbol', label: 'Символ' },
    { id: 'price', label: 'Ціна, USD', align: 'end', sort: sortField === 'current_price' ? direction : 'none', onSort: () => onSort('current_price') },
    { id: 'change', label: 'Зміна за 24 години, %', align: 'end' },
    { id: 'cap', label: 'Капіталізація, USD', align: 'end' },
  ] as const
  const rows = coins.map((coin) => ({
    id: coin.id,
    label: `Відкрити деталі ${coin.name}`,
    cells: {
      name: (
        <div className="coin-name">
          <span>{coin.name}</span>
          <FavoriteButton id={coin.id} name={coin.name} />
        </div>
      ),
      symbol: coin.symbol.toUpperCase(),
      price: coin.current_price === null
        ? '—'
        : coin.current_price.toLocaleString('uk-UA', { style: 'currency', currency: 'USD' }),
      change: coin.price_change_percentage_24h === null
        ? '—'
        : `${coin.price_change_percentage_24h > 0 ? '+' : coin.price_change_percentage_24h < 0 ? '−' : ''}${Math.abs(coin.price_change_percentage_24h).toFixed(2)}%`,
      cap: coin.market_cap === null
        ? '—'
        : coin.market_cap.toLocaleString('uk-UA', { style: 'currency', currency: 'USD' }),
    },
  }))

  return (
    <Card title="Таблиця монет">
      <DataTable
        label="Таблиця монет"
        columns={columns}
        rows={rows}
        onRowActivate={(id) => navigate(`/coin/${encodeURIComponent(id)}`)}
      />
    </Card>
  )
}

export default CoinTable

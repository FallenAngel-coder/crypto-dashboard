import { useState } from 'react'
import type { Coin } from '../types'
import { filterCoins } from '../filterCoins'
import { Select } from '../ui/atoms/Select'
import { Text } from '../ui/atoms/Text'
import { Card } from '../ui/molecules/Card'
import { FormField } from '../ui/molecules/FormField'
import { StatusMessage } from '../ui/molecules/StatusMessage'
import FavoriteButton from './FavoriteButton'

type FilteredListProps = {
  title: string
  items: Coin[]
}

function FilteredList({ title, items }: FilteredListProps) {
  const [category, setCategory] = useState('all')
  const filteredItems = filterCoins(items, category)

  return (
    <Card title={title}>
      <FormField label="Напрямок зміни ціни">
        {(field) => (
          <Select {...field} value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">Усі</option>
            <option value="rising">Зростають</option>
            <option value="falling">Падають</option>
          </Select>
        )}
      </FormField>
      {filteredItems.length === 0 ? <StatusMessage>Монет для цієї категорії немає.</StatusMessage> : (
        <ul className="coin-list">
          {filteredItems.map((coin) => (
            <li key={coin.id}>
              <div><strong>{coin.name}</strong> <Text as="span" variant="muted">{coin.symbol.toUpperCase()}</Text></div>
              <div className="coin-values">
                <span>{coin.current_price === null
                  ? '—'
                  : coin.current_price.toLocaleString('uk-UA', { style: 'currency', currency: 'USD' })}</span>
                <span>За 24 години: {coin.price_change_percentage_24h === null
                  ? '—'
                  : `${coin.price_change_percentage_24h > 0 ? '+' : coin.price_change_percentage_24h < 0 ? '−' : ''}${Math.abs(coin.price_change_percentage_24h).toFixed(2)}%`}</span>
              </div>
              <FavoriteButton id={coin.id} name={coin.name} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default FilteredList

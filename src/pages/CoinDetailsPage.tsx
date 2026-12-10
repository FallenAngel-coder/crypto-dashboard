import { useParams } from 'react-router'
import { TextLink } from '../ui/atoms/TextLink'
import { Card } from '../ui/molecules/Card'
import { KeyValueList } from '../ui/molecules/KeyValueList'
import { StatusMessage } from '../ui/molecules/StatusMessage'
import FavoriteButton from '../components/FavoriteButton'
import { useCoinDetails } from '../hooks/useCoinDetails'

function formatUsd(value: number | null | undefined) {
  return value == null
    ? '—'
    : value.toLocaleString('uk-UA', { style: 'currency', currency: 'USD' })
}

function CoinDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const { data, loading, error, notFound } = useCoinDetails(id)
  const market = data?.market_data
  const change = market?.price_change_percentage_24h
  const changeText = change == null
    ? '—'
    : `${change > 0 ? '+' : change < 0 ? '−' : ''}${Math.abs(change).toFixed(2)}%`

  return (
    <div>
      <TextLink to="/" variant="standalone">Назад</TextLink>
      {loading ? <StatusMessage variant="loading">Завантаження деталей монети…</StatusMessage>
        : notFound ? <StatusMessage>Монету не знайдено</StatusMessage>
          : error ? <StatusMessage variant="error">{error}</StatusMessage>
            : data && (
              <Card title={data.name ?? '—'}>
                <FavoriteButton id={data.id} name={data.name ?? data.id} />
                <KeyValueList items={[
                  { label: 'Символ', value: data.symbol?.toUpperCase() ?? '—' },
                  { label: 'Поточна ціна, USD', value: formatUsd(market?.current_price?.usd) },
                  { label: 'Зміна за 24 години, %', value: changeText },
                  { label: 'Обсяг торгів за 24 години, USD', value: formatUsd(market?.total_volume?.usd) },
                  { label: 'Максимальна ціна за 24 години, USD', value: formatUsd(market?.high_24h?.usd) },
                  { label: 'Мінімальна ціна за 24 години, USD', value: formatUsd(market?.low_24h?.usd) },
                  { label: 'Монети в обігу', value: market?.circulating_supply?.toLocaleString('uk-UA') ?? '—' },
                ]} />
              </Card>
            )}
    </div>
  )
}

export default CoinDetailsPage

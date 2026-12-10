import { useDashboardStore } from '../store/useDashboardStore'
import type { CoinFilters } from '../types'
import { Button } from '../ui/atoms/Button'
import { Input } from '../ui/atoms/Input'
import { Select } from '../ui/atoms/Select'
import { Card } from '../ui/molecules/Card'
import { FormField } from '../ui/molecules/FormField'
import { FilterBar } from '../ui/organisms/FilterBar'

function FilterPanel() {
  const filters = useDashboardStore((state) => state.filters)
  const setFilters = useDashboardStore((state) => state.setFilters)
  const resetFilters = useDashboardStore((state) => state.resetFilters)

  return (
    <Card title="Фільтри вибірки">
      <FilterBar action={<Button onClick={resetFilters}>Скинути фільтри</Button>}>
        <FormField label="Повна назва монети" message="Пошук лише за повною назвою монети.">
          {(field) => (
            <Input
              {...field}
              type="text"
              value={filters.search}
              onChange={(event) => setFilters({ search: event.target.value })}
              placeholder="Bitcoin"
            />
          )}
        </FormField>

        <FormField label="Порядок вибірки">
          {(field) => (
            <Select
              {...field}
              value={filters.order}
              onChange={(event) => setFilters({ order: event.target.value as CoinFilters['order'] })}
            >
              <option value="market_cap_desc">За капіталізацією</option>
              <option value="volume_desc">За обсягом торгів</option>
            </Select>
          )}
        </FormField>

        <FormField label="Кількість монет">
          {(field) => (
            <Select
              {...field}
              value={filters.limit}
              onChange={(event) => setFilters({ limit: Number(event.target.value) as CoinFilters['limit'] })}
            >
              <option value={10}>10</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </Select>
          )}
        </FormField>
      </FilterBar>
    </Card>
  )
}

export default FilterPanel

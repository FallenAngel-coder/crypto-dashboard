import type { ChartType, CoinFilters, Theme } from '../types'

export type FiltersSlice = {
  filters: CoinFilters
  setFilters: (filters: Partial<CoinFilters>) => void
  resetFilters: () => void
}

export type ThemeSlice = {
  theme: Theme
  toggleTheme: () => void
}

export type FavoritesSlice = {
  favorites: string[]
  toggleFavorite: (id: string) => void
}

export type ChartSlice = {
  chartType: ChartType
  setChartType: (type: ChartType) => void
}

export type DashboardState = FiltersSlice & ThemeSlice & FavoritesSlice & ChartSlice

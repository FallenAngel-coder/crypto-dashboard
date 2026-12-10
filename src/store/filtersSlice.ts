import type { StateCreator } from 'zustand'
import type { CoinFilters } from '../types'
import type { DashboardState, FiltersSlice } from './types'

const defaultFilters: CoinFilters = {
  search: '',
  order: 'market_cap_desc',
  limit: 100,
}

export const createFiltersSlice: StateCreator<DashboardState, [['zustand/persist', unknown]], [], FiltersSlice> = (set) => ({
  filters: { ...defaultFilters },
  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters },
  })),
  resetFilters: () => set({ filters: { ...defaultFilters } }),
})

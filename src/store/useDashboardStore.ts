import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createChartSlice } from './chartSlice'
import { createFavoritesSlice } from './favoritesSlice'
import { createFiltersSlice } from './filtersSlice'
import { createThemeSlice } from './themeSlice'
import type { DashboardState } from './types'

export const useDashboardStore = create<DashboardState>()(
  persist(
    (...args) => ({
      ...createFiltersSlice(...args),
      ...createThemeSlice(...args),
      ...createFavoritesSlice(...args),
      ...createChartSlice(...args),
    }),
    {
      name: 'crypto-dashboard',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        filters: state.filters,
        theme: state.theme,
        favorites: state.favorites,
        chartType: state.chartType,
      }),
    },
  ),
)

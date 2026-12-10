import type { StateCreator } from 'zustand'
import type { ChartSlice, DashboardState } from './types'

export const createChartSlice: StateCreator<DashboardState, [['zustand/persist', unknown]], [], ChartSlice> = (set) => ({
  chartType: 'bar',
  setChartType: (chartType) => set({ chartType }),
})

import type { StateCreator } from 'zustand'
import type { DashboardState, ThemeSlice } from './types'

export const createThemeSlice: StateCreator<DashboardState, [['zustand/persist', unknown]], [], ThemeSlice> = (set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({
    theme: state.theme === 'light' ? 'dark' : 'light',
  })),
})

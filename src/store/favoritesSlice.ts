import type { StateCreator } from 'zustand'
import type { DashboardState, FavoritesSlice } from './types'

export const createFavoritesSlice: StateCreator<DashboardState, [['zustand/persist', unknown]], [], FavoritesSlice> = (set) => ({
  favorites: [],
  toggleFavorite: (id) => set((state) => ({
    favorites: state.favorites.includes(id)
      ? state.favorites.filter((favoriteId) => favoriteId !== id)
      : [...state.favorites, id],
  })),
})

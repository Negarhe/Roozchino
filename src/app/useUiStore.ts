import { create } from 'zustand'

type Theme = 'light' | 'dark'

type UiStore = {
  theme: Theme
  toggleTheme: () => void
}

export const useUiStore = create<UiStore>()((set) => ({
  theme: 'light',

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
}))

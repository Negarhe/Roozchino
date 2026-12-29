import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { AppRoutes } from './AppRoutes'
import { useUiStore } from './useUiStore'

export function App() {
  const theme = useUiStore((state) => state.theme)
  const toggleTheme = useUiStore((state) => state.toggleTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <main className="min-h-dvh bg-background p-6 text-foreground">
      <button
        type="button"
        onClick={toggleTheme}
        className="mb-6 flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-4 py-3 text-primary-foreground"
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        {theme === 'light' ? 'حالت تاریک' : 'حالت روشن'}
      </button>

      <AppRoutes />
    </main>
  )
}

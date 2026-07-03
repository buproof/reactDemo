import { useEffect } from 'react'
import { useThemeStore, type Theme } from '@/stores/theme.store'

export type { Theme }

export function useTheme() {
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const setTheme = useThemeStore((s) => s.setTheme)

  useEffect(() => {
    const root = window.document.documentElement
    root.setAttribute('data-theme', theme)
    window.localStorage.setItem('terminal-theme', theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      if (!window.localStorage.getItem('terminal-theme')) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }
    media.addEventListener('change', handler)
    return () => media.removeEventListener('change', handler)
  }, [setTheme])

  return { theme, toggleTheme, setTheme }
}

import { useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface ThemeToggleProps {
  className?: string
}

const emptySubscribe = () => () => {}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { setTheme, resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

  if (!mounted) {
    return (
      <div
        className={`w-9 h-9 rounded-lg border border-border/60 bg-background/50 flex items-center justify-center opacity-40 ${className}`}
        aria-hidden="true"
      />
    )
  }

  const isDark = resolvedTheme === 'dark'

  const toggle = () => {
    const nextTheme = isDark ? 'light' : 'dark'
    setTheme(nextTheme)
    trackEvent('toggle_theme', { theme: nextTheme })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`relative inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border/80 bg-background/80 hover:bg-muted/80 text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background ${className}`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 transition-transform duration-200 rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 text-slate-700 transition-transform duration-200 rotate-0 hover:-rotate-12" />
      )}
    </button>
  )
}

export default ThemeToggle

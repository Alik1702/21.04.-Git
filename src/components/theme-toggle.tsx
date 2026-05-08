'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Avoid hydration mismatch
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full bg-muted/20 animate-pulse" />
    )
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="relative flex items-center justify-center w-10 h-10 transition-all duration-300 rounded-full bg-secondary hover:bg-secondary/80 text-foreground ring-1 ring-border shadow-sm group overflow-hidden"
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5 transition-transform duration-500 transform group-hover:scale-110">
        <Sun className="absolute inset-0 transition-all duration-500 scale-100 rotate-0 dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute inset-0 transition-all duration-500 scale-0 rotate-90 dark:scale-100 dark:rotate-0" />
      </div>
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}

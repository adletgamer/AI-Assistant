"use client"

import { Moon, Sun } from "lucide-react"

// Toggle de modo oscuro/claro
export function ThemeToggle({
  isDark,
  onToggle,
}: {
  isDark: boolean
  onToggle: () => void
}) {
  return (
    <button
      onClick={onToggle}
      className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-card-foreground transition-colors hover:bg-muted"
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}

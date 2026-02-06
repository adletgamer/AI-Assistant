"use client"

import { MangoLogo } from "@/components/mango-logo"
import { ThemeToggle } from "@/components/theme-toggle"

// Barra de navegacion principal
export function Navbar({
  isDark,
  onToggleDark,
}: {
  isDark: boolean
  onToggleDark: () => void
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        {/* Logo y nombre */}
        <div className="flex items-center gap-2">
          <MangoLogo className="h-9 w-9" />
          <span className="text-lg font-bold tracking-tight text-foreground">
            MangoChain{" "}
            <span className="text-mango-yellow">AI</span>
          </span>
        </div>

        {/* Links de navegacion */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#dashboard"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Dashboard
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Funcionalidades
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Contacto
          </a>
        </div>

        {/* Toggle oscuro/claro */}
        <ThemeToggle isDark={isDark} onToggle={onToggleDark} />
      </nav>
    </header>
  )
}

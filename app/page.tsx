"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Dashboard } from "@/components/dashboard"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"

export default function Home() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [isDark])

  const toggleDark = () => setIsDark((prev) => !prev)

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar isDark={isDark} onToggleDark={toggleDark} />
      <main>
        <Hero />
        <Dashboard />
        <Features />
      </main>
      <Footer />
    </div>
  )
}

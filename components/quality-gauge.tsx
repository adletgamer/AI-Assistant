"use client"

import { useEffect, useState } from "react"

// Medidor circular de calidad con animacion
export function QualityGauge({ value }: { value: number }) {
  const [currentValue, setCurrentValue] = useState(0)

  useEffect(() => {
    // Animacion incremental del valor
    const timer = setTimeout(() => setCurrentValue(value), 100)
    return () => clearTimeout(timer)
  }, [value])

  const radius = 45
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset =
    circumference - (currentValue / 100) * circumference

  // Color segun el valor
  const getColor = () => {
    if (currentValue >= 80) return "#0A5C36"
    if (currentValue >= 60) return "#F5B434"
    return "#ef4444"
  }

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="120" height="120" className="-rotate-90">
        {/* Circulo de fondo */}
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="hsl(var(--border))"
          strokeWidth="8"
          fill="none"
        />
        {/* Circulo de progreso */}
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke={getColor()}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      {/* Texto central */}
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-foreground">
          {currentValue}%
        </span>
        <span className="text-xs text-muted-foreground">Calidad</span>
      </div>
    </div>
  )
}

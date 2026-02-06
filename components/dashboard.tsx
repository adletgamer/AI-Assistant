"use client"

import { useState } from "react"
import { RegisterForm } from "@/components/register-form"
import { AnalysisCard } from "@/components/analysis-card"
import { HistoryTimeline } from "@/components/history-timeline"

// Datos simulados del analisis IA
interface AnalysisData {
  calidad: number
  precio: number
  tendencia: string
  variedad: string
  ubicacion: string
}

// Precios base segun variedad
const preciosBase: Record<string, number> = {
  Kent: 22.5,
  Haden: 19.8,
  Tommy: 17.2,
}

// Seccion principal del dashboard con las 3 columnas
export function Dashboard() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null)

  // Simulacion del analisis de IA
  const handleAnalyze = (formData: {
    variedad: string
    ubicacion: string
    archivo: File | null
  }) => {
    setIsAnalyzing(true)
    setShowResults(true)
    setAnalysisData(null)

    // Simular un delay de procesamiento de IA
    setTimeout(() => {
      const calidad = Math.floor(Math.random() * 20) + 80
      const precioBase = preciosBase[formData.variedad] || 20
      const precio =
        Math.round((precioBase + (calidad / 100) * 5) * 100) / 100

      setAnalysisData({
        calidad,
        precio,
        tendencia: `+${(Math.random() * 3 + 1).toFixed(1)}% vs. semana anterior`,
        variedad: formData.variedad,
        ubicacion: formData.ubicacion,
      })
      setIsAnalyzing(false)
    }, 2500)
  }

  return (
    <section id="dashboard" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      {/* Titulo de seccion */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">
          Panel de Control
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Registra, analiza y rastrea tus lotes de mango en tiempo real
        </p>
      </div>

      {/* Grid de 3 columnas */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Columna izquierda: Formulario */}
        <RegisterForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

        {/* Columna central: Analisis IA */}
        <AnalysisCard
          isVisible={showResults}
          isLoading={isAnalyzing}
          data={analysisData}
        />

        {/* Columna derecha: Historial */}
        <HistoryTimeline />
      </div>
    </section>
  )
}

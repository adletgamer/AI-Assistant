"use client"

import { useState, useEffect, useCallback } from "react"
import { RegisterForm } from "@/components/register-form"
import { AnalysisCard } from "@/components/analysis-card"
import { HistoryTimeline } from "@/components/history-timeline"
import type { Lote } from "@/lib/types"

// Seccion principal del dashboard con las 3 columnas
export function Dashboard() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [analysisData, setAnalysisData] = useState<Lote | null>(null)
  const [lotes, setLotes] = useState<Lote[]>([])
  const [error, setError] = useState<string | null>(null)

  const fetchLotes = useCallback(async () => {
    try {
      const res = await fetch("/api/lotes")
      if (res.ok) {
        const data = await res.json()
        setLotes(data)
      }
    } catch {
      setLotes([])
    }
  }, [])

  useEffect(() => {
    fetchLotes()
  }, [fetchLotes])

  const handleAnalyze = async (formData: {
    variedad: string
    ubicacion: string
    archivo: File | null
  }) => {
    setIsAnalyzing(true)
    setShowResults(true)
    setAnalysisData(null)
    setError(null)

    try {
      const analyzeFormData = new FormData()
      analyzeFormData.set("variedad", formData.variedad)
      analyzeFormData.set("ubicacion", formData.ubicacion)
      if (formData.archivo) {
        analyzeFormData.set("archivo", formData.archivo)
      }

      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        body: analyzeFormData,
      })

      if (!analyzeRes.ok) {
        const err = await analyzeRes.json().catch(() => ({}))
        throw new Error(err.error || "Error al analizar")
      }

      const analysis = await analyzeRes.json()

      const lotesFormData = new FormData()
      lotesFormData.set("variedad", formData.variedad)
      lotesFormData.set("ubicacion", formData.ubicacion)
      lotesFormData.set("calidad", String(analysis.calidad))
      lotesFormData.set("precio", String(analysis.precio))
      lotesFormData.set("tendencia", analysis.tendencia || "")
      lotesFormData.set("explicacion", analysis.explicacion || "")
      if (formData.archivo) {
        lotesFormData.set("archivo", formData.archivo)
      }

      const lotesRes = await fetch("/api/lotes", {
        method: "POST",
        body: lotesFormData,
      })

      if (!lotesRes.ok) {
        const err = await lotesRes.json().catch(() => ({}))
        throw new Error(err.error || "Error al guardar lote")
      }

      const savedLote = await lotesRes.json()
      setAnalysisData(savedLote)
      await fetchLotes()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setIsAnalyzing(false)
    }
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

      {error && (
        <div className="mb-6 rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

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
        <HistoryTimeline lotes={lotes} />
      </div>
    </section>
  )
}

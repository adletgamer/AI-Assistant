"use client"

import { useEffect, useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { QualityGauge } from "@/components/quality-gauge"
import { MangoLoader } from "@/components/mango-loader"
import { TrendingUp, Shield, QrCode } from "lucide-react"
import type { Lote } from "@/lib/types"

// Card de analisis IA en tiempo real - aparece solo tras hacer clic en "Analizar"
export function AnalysisCard({
  isVisible,
  isLoading,
  data,
}: {
  isVisible: boolean
  isLoading: boolean
  data: Lote | null
}) {
  const [displayPrice, setDisplayPrice] = useState(0)
  const [showQR, setShowQR] = useState(false)

  // Animacion count-up del precio
  useEffect(() => {
    if (!data) return
    setDisplayPrice(0)
    setShowQR(false)
    const target = data.precio
    const duration = 1000
    const steps = 30
    const increment = target / steps
    let current = 0
    const interval = setInterval(() => {
      current += increment
      if (current >= target) {
        setDisplayPrice(target)
        clearInterval(interval)
      } else {
        setDisplayPrice(Math.round(current * 100) / 100)
      }
    }, duration / steps)
    return () => clearInterval(interval)
  }, [data])

  if (!isVisible) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 p-12">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <span className="text-xl" role="img" aria-label="Cerebro IA">
            {"🧠"}
          </span>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Completa el formulario y haz clic en{" "}
          <span className="font-medium text-foreground">
            {"\"Analizar con IA\""}
          </span>{" "}
          para ver los resultados
        </p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-12 shadow-sm">
        <MangoLoader />
        <p className="mt-4 text-sm font-medium text-muted-foreground">
          Analizando con inteligencia artificial...
        </p>
      </div>
    )
  }

  if (!data) return null

  const qrValue = data.qr_data || (typeof window !== "undefined" ? `${window.location.origin}/lote/${data.id}` : `/lote/${data.id}`)

  return (
    <div className="animate-scale-in rounded-xl border border-border bg-card p-6 shadow-sm">
      {/* Titulo */}
      <div className="mb-6 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-mango-yellow/20">
          <span className="text-base" role="img" aria-label="Analisis IA">
            {"🧠"}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-card-foreground">
          Analisis IA en Tiempo Real
        </h3>
      </div>

      {/* Medidor de calidad */}
      <div className="mb-6 flex justify-center">
        <QualityGauge value={data.calidad} />
      </div>

      {/* Precio sugerido */}
      <div className="mb-4 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Precio sugerido por kg
        </p>
        <p className="animate-count-up mt-1 text-4xl font-bold text-foreground">
          S/. {displayPrice.toFixed(2)}
        </p>
      </div>

      {/* Tendencia */}
      {data.tendencia && (
        <div className="mb-4 flex items-center justify-center gap-2 text-sm text-mango-green">
          <TrendingUp className="h-4 w-4" />
          <span className="font-medium">{data.tendencia}</span>
        </div>
      )}

      {/* Explicacion IA */}
      {data.explicacion && (
        <div className="mb-4 rounded-lg bg-muted/50 p-3">
          <p className="text-sm text-muted-foreground">{data.explicacion}</p>
        </div>
      )}

      {/* Badge de blockchain */}
      <div className="mb-4 flex justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mango-green/10 px-3 py-1 text-xs font-medium text-mango-green">
          <Shield className="h-3.5 w-3.5" />
          Certificado por Blockchain
        </span>
      </div>

      {/* Info del lote */}
      <div className="mb-4 rounded-lg bg-muted/50 p-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Variedad:</span>
          <span className="font-medium text-foreground">{data.variedad}</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Origen:</span>
          <span className="font-medium text-foreground">{data.ubicacion}</span>
        </div>
      </div>

      {/* Boton generar QR */}
      <button
        onClick={() => setShowQR(true)}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-mango-yellow px-4 py-2.5 text-sm font-semibold text-mango-green shadow-sm transition-all hover:bg-mango-yellow-light hover:shadow-md active:scale-[0.98]"
      >
        <QrCode className="h-4 w-4" />
        Generar QR
      </button>

      {/* QR real */}
      {showQR && (
        <div className="mt-4 animate-fade-in flex flex-col items-center rounded-lg bg-muted/50 p-4">
          <div className="mb-2 rounded-lg bg-white p-2">
            <QRCodeSVG value={qrValue} size={128} level="M" />
          </div>
          <p className="text-xs text-muted-foreground">
            Escanea para ver la ficha del lote
          </p>
        </div>
      )}
    </div>
  )
}

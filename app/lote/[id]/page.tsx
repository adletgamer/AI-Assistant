"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { ArrowLeft, Shield } from "lucide-react"
import type { Lote } from "@/lib/types"

export default function LotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [lote, setLote] = useState<Lote | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/lotes/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Lote no encontrado")
        return res.json()
      })
      .then(setLote)
      .catch(() => setError("No se pudo cargar el lote"))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Cargando...</p>
      </div>
    )
  }

  if (error || !lote) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4">
        <p className="text-destructive">{error || "Lote no encontrado"}</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-mango-green hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>
      </div>
    )
  }

  const fecha = lote.created_at
    ? format(new Date(lote.created_at), "d 'de' MMMM, yyyy", { locale: es })
    : "—"

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center gap-4 px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-foreground">
              Lote {lote.variedad} - {lote.ubicacion}
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mango-green/10 px-3 py-1 text-xs font-medium text-mango-green">
              <Shield className="h-3.5 w-3.5" />
              Certificado
            </span>
          </div>

          <p className="mb-6 text-sm text-muted-foreground">{fecha}</p>

          {lote.foto_url && (
            <div className="mb-6 overflow-hidden rounded-lg">
              <img
                src={lote.foto_url}
                alt="Foto del lote"
                className="h-48 w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4">
            <div className="flex justify-between rounded-lg bg-muted/50 p-4">
              <span className="text-muted-foreground">Variedad</span>
              <span className="font-medium text-foreground">{lote.variedad}</span>
            </div>
            <div className="flex justify-between rounded-lg bg-muted/50 p-4">
              <span className="text-muted-foreground">Origen</span>
              <span className="font-medium text-foreground">{lote.ubicacion}</span>
            </div>
            <div className="flex justify-between rounded-lg bg-muted/50 p-4">
              <span className="text-muted-foreground">Calidad</span>
              <span className="font-medium text-foreground">{lote.calidad}/100</span>
            </div>
            <div className="flex justify-between rounded-lg bg-muted/50 p-4">
              <span className="text-muted-foreground">Precio sugerido</span>
              <span className="text-lg font-bold text-foreground">
                S/. {Number(lote.precio).toFixed(2)}/kg
              </span>
            </div>
            {lote.tendencia && (
              <div className="flex justify-between rounded-lg bg-muted/50 p-4">
                <span className="text-muted-foreground">Tendencia</span>
                <span className="font-medium text-foreground">{lote.tendencia}</span>
              </div>
            )}
          </div>

          {lote.explicacion && (
            <div className="mt-6 rounded-lg border border-border p-4">
              <h2 className="mb-2 text-sm font-semibold text-foreground">
                Análisis IA
              </h2>
              <p className="text-sm text-muted-foreground">{lote.explicacion}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

"use client"

import Link from "next/link"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { QrCode, Clock } from "lucide-react"
import type { Lote } from "@/lib/types"

export function HistoryTimeline({ lotes }: { lotes: Lote[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      {/* Titulo */}
      <div className="mb-6 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-mango-green/10">
          <Clock className="h-4 w-4 text-mango-green" />
        </div>
        <h3 className="text-lg font-semibold text-card-foreground">
          Historial de Lotes
        </h3>
      </div>

      {/* Timeline vertical */}
      <div className="relative space-y-4">
        {lotes.length > 0 && (
          <div className="absolute bottom-0 left-4 top-0 w-px bg-border" />
        )}

        {lotes.length === 0 ? (
          <p className="ml-10 text-sm text-muted-foreground">
            No hay lotes registrados. Analiza uno para verlo aqui.
          </p>
        ) : (
          lotes.map((lote) => {
            const hasQR = !!lote.qr_data
            const fecha = lote.created_at
              ? format(new Date(lote.created_at), "d MMM yyyy", { locale: es })
              : "—"

            return (
              <Link
                key={lote.id}
                href={`/lote/${lote.id}`}
                className="group relative ml-10 block rounded-lg border border-border bg-background p-4 transition-all hover:scale-[1.02] hover:shadow-md"
              >
                {/* Punto en la linea */}
                <div
                  className={`absolute -left-[26px] top-5 h-3 w-3 rounded-full border-2 border-background ${
                    hasQR ? "bg-mango-green" : "bg-mango-yellow"
                  }`}
                />

                {/* Fecha */}
                <p className="mb-1 text-xs text-muted-foreground">{fecha}</p>

                {/* Variedad y ubicacion */}
                <p className="text-sm font-medium text-foreground">
                  {lote.variedad}{" "}
                  <span className="text-muted-foreground">- {lote.ubicacion}</span>
                </p>

                {/* Precio */}
                <p className="mt-1 text-base font-bold text-foreground">
                  S/. {Number(lote.precio).toFixed(2)}
                  <span className="ml-1 text-xs font-normal text-muted-foreground">
                    /kg
                  </span>
                </p>

                {/* Estado badge */}
                <div className="mt-2 flex items-center gap-1.5">
                  {hasQR ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-mango-green/10 px-2 py-0.5 text-xs font-medium text-mango-green">
                      <QrCode className="h-3 w-3" />
                      QR disponible
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-mango-yellow/20 px-2 py-0.5 text-xs font-medium text-mango-yellow">
                      <Clock className="h-3 w-3" />
                      Registrado
                    </span>
                  )}
                </div>
              </Link>
            )
          })
        )}
      </div>
    </div>
  )
}

// Historial de lotes - timeline vertical
import { QrCode, Clock } from "lucide-react"

// Datos de ejemplo para el historial
const historialLotes = [
  {
    id: 1,
    fecha: "15 Mar 2024",
    variedad: "Kent",
    ubicacion: "Piura",
    precio: "S/. 22.50",
    estado: "QR disponible",
    color: "green" as const,
  },
  {
    id: 2,
    fecha: "10 Mar 2024",
    variedad: "Haden",
    ubicacion: "Lambayeque",
    precio: "S/. 19.80",
    estado: "En venta",
    color: "yellow" as const,
  },
  {
    id: 3,
    fecha: "05 Mar 2024",
    variedad: "Tommy Atkins",
    ubicacion: "Ancash",
    precio: "S/. 17.20",
    estado: "QR disponible",
    color: "green" as const,
  },
  {
    id: 4,
    fecha: "28 Feb 2024",
    variedad: "Kent",
    ubicacion: "Piura",
    precio: "S/. 24.00",
    estado: "En venta",
    color: "yellow" as const,
  },
]

export function HistoryTimeline() {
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
        {/* Linea vertical */}
        <div className="absolute bottom-0 left-4 top-0 w-px bg-border" />

        {historialLotes.map((lote) => (
          <div
            key={lote.id}
            className="group relative ml-10 cursor-pointer rounded-lg border border-border bg-background p-4 transition-all hover:scale-[1.02] hover:shadow-md"
          >
            {/* Punto en la linea */}
            <div
              className={`absolute -left-[26px] top-5 h-3 w-3 rounded-full border-2 border-background ${
                lote.color === "green"
                  ? "bg-mango-green"
                  : "bg-mango-yellow"
              }`}
            />

            {/* Fecha */}
            <p className="mb-1 text-xs text-muted-foreground">{lote.fecha}</p>

            {/* Variedad y ubicacion */}
            <p className="text-sm font-medium text-foreground">
              {lote.variedad}{" "}
              <span className="text-muted-foreground">- {lote.ubicacion}</span>
            </p>

            {/* Precio */}
            <p className="mt-1 text-base font-bold text-foreground">
              {lote.precio}
              <span className="ml-1 text-xs font-normal text-muted-foreground">
                /kg
              </span>
            </p>

            {/* Estado badge */}
            <div className="mt-2 flex items-center gap-1.5">
              {lote.color === "green" ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-mango-green/10 px-2 py-0.5 text-xs font-medium text-mango-green">
                  <QrCode className="h-3 w-3" />
                  {lote.estado}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-mango-yellow/20 px-2 py-0.5 text-xs font-medium text-mango-yellow">
                  <Clock className="h-3 w-3" />
                  {lote.estado}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

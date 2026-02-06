"use client"

import { useState, useRef, type ChangeEvent, type DragEvent } from "react"
import { Upload, ChevronDown, Brain, AlertCircle } from "lucide-react"

// Tipos para el formulario de registro de lote
interface FormData {
  variedad: string
  ubicacion: string
  archivo: File | null
}

interface FormErrors {
  variedad?: string
  ubicacion?: string
}

// Formulario para registrar un nuevo lote de mango
export function RegisterForm({
  onAnalyze,
  isAnalyzing,
}: {
  onAnalyze: (data: FormData) => void
  isAnalyzing: boolean
}) {
  const [formData, setFormData] = useState<FormData>({
    variedad: "",
    ubicacion: "",
    archivo: null,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Validar campos requeridos
  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.variedad) newErrors.variedad = "Selecciona una variedad"
    if (!formData.ubicacion.trim())
      newErrors.ubicacion = "Ingresa la ubicacion"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validate()) {
      onAnalyze(formData)
    }
  }

  // Manejar drag & drop de archivos
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) setFormData((prev) => ({ ...prev, archivo: file }))
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setFormData((prev) => ({ ...prev, archivo: file }))
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      {/* Titulo */}
      <div className="mb-6 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
          <span className="text-base" role="img" aria-label="Registrar">
            {"📝"}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-card-foreground">
          Registrar Nuevo Lote
        </h3>
      </div>

      {/* Campo: Variedad */}
      <div className="mb-4">
        <label
          htmlFor="variedad"
          className="mb-1.5 block text-sm font-medium text-card-foreground"
        >
          Variedad
        </label>
        <div className="relative">
          <select
            id="variedad"
            value={formData.variedad}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, variedad: e.target.value }))
            }
            className="w-full appearance-none rounded-lg border border-input bg-background px-4 py-2.5 pr-10 text-sm text-foreground transition-colors focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          >
            <option value="">Seleccionar variedad</option>
            <option value="Kent">Kent</option>
            <option value="Haden">Haden</option>
            <option value="Tommy">Tommy Atkins</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
        {errors.variedad && (
          <p className="mt-1 flex items-center gap-1 text-xs text-destructive">
            <AlertCircle className="h-3 w-3" />
            {errors.variedad}
          </p>
        )}
      </div>

      {/* Campo: Ubicacion */}
      <div className="mb-4">
        <label
          htmlFor="ubicacion"
          className="mb-1.5 block text-sm font-medium text-card-foreground"
        >
          Ubicacion
        </label>
        <input
          id="ubicacion"
          type="text"
          placeholder="Piura, Lambayeque..."
          value={formData.ubicacion}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, ubicacion: e.target.value }))
          }
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
        />
        {errors.ubicacion && (
          <p className="mt-1 flex items-center gap-1 text-xs text-destructive">
            <AlertCircle className="h-3 w-3" />
            {errors.ubicacion}
          </p>
        )}
      </div>

      {/* Campo: File upload con drag & drop */}
      <div className="mb-6">
        <label className="mb-1.5 block text-sm font-medium text-card-foreground">
          Foto del lote (opcional)
        </label>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 transition-colors ${
            isDragging
              ? "border-mango-green bg-mango-green/5"
              : "border-border hover:border-muted-foreground/40 hover:bg-muted/50"
          }`}
          role="button"
          tabIndex={0}
          aria-label="Subir archivo arrastrando o haciendo clic"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              fileInputRef.current?.click()
            }
          }}
        >
          <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
          {formData.archivo ? (
            <p className="text-sm font-medium text-foreground">
              {formData.archivo.name}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Arrastra una imagen o haz clic
            </p>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Boton de analisis */}
      <button
        onClick={handleSubmit}
        disabled={isAnalyzing}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-mango-green px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-mango-green-light hover:shadow-md active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Brain className="h-5 w-5" />
        {isAnalyzing ? "Analizando..." : "Analizar con IA"}
      </button>
    </div>
  )
}

export interface Lote {
  id: string
  variedad: string
  ubicacion: string
  calidad: number
  precio: number
  tendencia: string | null
  explicacion: string | null
  foto_url: string | null
  qr_data: string | null
  created_at: string
}

export interface AnalysisResult {
  calidad: number
  precio: number
  tendencia: string
  explicacion: string
  variedad: string
  ubicacion: string
}

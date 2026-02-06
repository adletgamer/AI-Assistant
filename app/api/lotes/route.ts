import { randomUUID } from "crypto"
import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

const BUCKET = "fotos-lotes"

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("lotes")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(data || [])
  } catch (err) {
    console.error("Error GET /api/lotes:", err)
    return NextResponse.json(
      { error: "Error al obtener lotes" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const variedad = (formData.get("variedad") as string) || ""
    const ubicacion = (formData.get("ubicacion") as string) || ""
    const calidad = Number(formData.get("calidad")) || 0
    const precio = Number(formData.get("precio")) || 0
    const tendencia = (formData.get("tendencia") as string) || null
    const explicacion = (formData.get("explicacion") as string) || null
    const archivo = formData.get("archivo") as File | null

    if (!variedad || !ubicacion) {
      return NextResponse.json(
        { error: "Faltan variedad o ubicación" },
        { status: 400 }
      )
    }

    let foto_url: string | null = null

    if (archivo && archivo.size > 0) {
      const ext = archivo.name.split(".").pop() || "jpg"
      const path = `${randomUUID()}.${ext}`

      const buffer = await archivo.arrayBuffer()
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, buffer, {
          contentType: archivo.type || "image/jpeg",
          upsert: false,
        })

      if (uploadError) {
        console.error("Error upload:", uploadError)
        return NextResponse.json(
          { error: `Error al subir foto: ${uploadError.message}` },
          { status: 500 }
        )
      }

      const { data: urlData } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(path)
      foto_url = urlData.publicUrl
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
    const id = randomUUID()
    const qr_data = `${baseUrl}/lote/${id}`

    const { data: inserted, error } = await supabase
      .from("lotes")
      .insert({
        id,
        variedad,
        ubicacion,
        calidad,
        precio,
        tendencia,
        explicacion,
        foto_url,
        qr_data,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(inserted)
  } catch (err) {
    console.error("Error POST /api/lotes:", err)
    return NextResponse.json(
      { error: "Error al guardar lote" },
      { status: 500 }
    )
  }
}

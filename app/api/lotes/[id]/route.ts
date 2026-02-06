import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const { data, error } = await supabase
      .from("lotes")
      .select("*")
      .eq("id", id)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: "Lote no encontrado" }, { status: 404 })
    }

    return NextResponse.json(data)
  } catch (err) {
    console.error("Error GET /api/lotes/[id]:", err)
    return NextResponse.json(
      { error: "Error al obtener lote" },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `Eres un experto en calidad de mango peruano y precios de mercado.
Tu tarea es analizar lotes de mango y devolver un JSON válido.
NUNCA uses markdown, bloques de código ni texto adicional. Solo el JSON.`

function buildVisionPrompt(variedad: string, ubicacion: string) {
  return `Analiza la imagen del lote de mango. Contexto: variedad ${variedad}, ubicación ${ubicacion}.
Devuelve ÚNICAMENTE un JSON con esta estructura exacta:
{"calidad": número 0-100, "precio": número en soles peruanos, "tendencia": "texto corto ej. +2.1% vs semana anterior", "explicacion": "2-3 oraciones en español explicando tu análisis"}`
}

function buildTextPrompt(variedad: string, ubicacion: string) {
  return `Sin imagen: estima calidad y precio para un lote de mango. Variedad: ${variedad}, ubicación: ${ubicacion}.
Devuelve ÚNICAMENTE un JSON con esta estructura exacta:
{"calidad": número 0-100, "precio": número en soles peruanos, "tendencia": "texto corto ej. +2.1% vs semana anterior", "explicacion": "2-3 oraciones en español explicando tu estimación"}`
}

function parseJsonResponse(text: string) {
  const cleaned = text.replace(/```json?\s*|\s*```/g, "").trim()
  return JSON.parse(cleaned) as {
    calidad: number
    precio: number
    tendencia: string
    explicacion: string
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY no configurada" },
        { status: 500 }
      )
    }

    const formData = await request.formData()
    const variedad = (formData.get("variedad") as string) || ""
    const ubicacion = (formData.get("ubicacion") as string) || ""
    const archivo = formData.get("archivo") as File | null

    if (!variedad || !ubicacion) {
      return NextResponse.json(
        { error: "Faltan variedad o ubicación" },
        { status: 400 }
      )
    }

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
    ]

    if (archivo && archivo.size > 0) {
      const buffer = await archivo.arrayBuffer()
      const base64 = Buffer.from(buffer).toString("base64")
      const mimeType = archivo.type || "image/jpeg"

      messages.push({
        role: "user",
        content: [
          {
            type: "text",
            text: buildVisionPrompt(variedad, ubicacion),
          },
          {
            type: "image_url",
            image_url: {
              url: `data:${mimeType};base64,${base64}`,
            },
          },
        ],
      })
    } else {
      messages.push({
        role: "user",
        content: buildTextPrompt(variedad, ubicacion),
      })
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 500,
    })

    const content = completion.choices[0]?.message?.content
    if (!content) {
      return NextResponse.json(
        { error: "La IA no devolvió respuesta" },
        { status: 500 }
      )
    }

    const parsed = parseJsonResponse(content)
    const resultado = {
      calidad: Math.min(100, Math.max(0, Number(parsed.calidad) || 85)),
      precio: Number(parsed.precio) || 20,
      tendencia: String(parsed.tendencia || "+1.5% vs semana anterior"),
      explicacion: String(parsed.explicacion || "Análisis realizado."),
      variedad,
      ubicacion,
    }

    return NextResponse.json(resultado)
  } catch (err) {
    console.error("Error en /api/analyze:", err)
    const message = err instanceof Error ? err.message : "Error desconocido"
    return NextResponse.json(
      { error: `Error al analizar: ${message}` },
      { status: 500 }
    )
  }
}

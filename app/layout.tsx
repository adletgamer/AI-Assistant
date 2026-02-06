import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "MangoChain AI - Trazabilidad Blockchain + IA para el Agro Peruano",
  description:
    "Plataforma de trazabilidad con blockchain e inteligencia artificial para productores y compradores de mango en Peru. Analisis de calidad, precios sugeridos y certificacion digital.",
}

export const viewport: Viewport = {
  themeColor: "#0A5C36",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}

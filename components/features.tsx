// Seccion de funcionalidades especiales
import { Brain, Shield, QrCode, TrendingUp, Leaf, Globe } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Analisis con IA",
    description:
      "Algoritmos avanzados que evaluan la calidad del mango y sugieren precios competitivos en tiempo real.",
  },
  {
    icon: Shield,
    title: "Blockchain Seguro",
    description:
      "Cada lote es registrado en la blockchain, garantizando transparencia y trazabilidad total.",
  },
  {
    icon: QrCode,
    title: "Codigos QR",
    description:
      "Genera codigos QR unicos para cada lote, permitiendo verificacion instantanea del origen.",
  },
  {
    icon: TrendingUp,
    title: "Precios en Tiempo Real",
    description:
      "Monitoreo constante del mercado para obtener los mejores precios para productores y compradores.",
  },
  {
    icon: Leaf,
    title: "Sostenibilidad",
    description:
      "Promovemos practicas agricolas sostenibles con datos que optimizan cada cosecha.",
  },
  {
    icon: Globe,
    title: "Alcance Global",
    description:
      "Conectamos el agro peruano con mercados internacionales mediante tecnologia de punta.",
  },
]

export function Features() {
  return (
    <section
      id="features"
      className="border-t border-border bg-muted/30 px-4 py-12 md:px-8 md:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Titulo */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Funcionalidades
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tecnologia de punta al servicio del agricultor peruano
          </p>
        </div>

        {/* Grid de features */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-mango-green/30"
            >
              {/* Icono */}
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-mango-green/10 transition-colors group-hover:bg-mango-green/20">
                <feature.icon className="h-5 w-5 text-mango-green" />
              </div>

              {/* Titulo */}
              <h3 className="mb-2 text-base font-semibold text-card-foreground">
                {feature.title}
              </h3>

              {/* Descripcion */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

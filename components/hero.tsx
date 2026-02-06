// Seccion Hero principal
import { MangoLogo } from "@/components/mango-logo"
import { Leaf, ShoppingCart } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Fondo con degradado sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(10,92,54,0.08)_0%,rgba(245,180,52,0.08)_100%)]" />

      {/* Patron decorativo */}
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-mango-yellow/5 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-mango-green/5 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-16 text-center md:py-24 lg:py-32">
        {/* Logo grande */}
        <MangoLogo className="mb-6 h-20 w-20 md:h-24 md:w-24" />

        {/* Titulo */}
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          MangoChain{" "}
          <span className="text-mango-yellow">AI</span>
        </h1>

        {/* Tagline */}
        <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          Trazabilidad Blockchain + Inteligencia Artificial para el Agro Peruano
        </p>

        {/* Subtexto */}
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Conectamos productores y compradores de mango con tecnologia de punta
        </p>

        {/* Botones de accion */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href="#dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-mango-green px-8 py-4 text-base font-semibold text-primary-foreground shadow-md transition-all hover:bg-mango-green-light hover:shadow-lg active:scale-[0.98]"
          >
            <Leaf className="h-5 w-5" />
            Productores
          </a>
          <a
            href="#dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-mango-yellow px-8 py-4 text-base font-semibold text-mango-green shadow-md transition-all hover:bg-mango-yellow-light hover:shadow-lg active:scale-[0.98]"
          >
            <ShoppingCart className="h-5 w-5" />
            Compradores
          </a>
        </div>

        {/* Stats rapidas */}
        <div className="mt-12 grid grid-cols-3 gap-8 md:gap-16">
          <div>
            <p className="text-2xl font-bold text-foreground md:text-3xl">500+</p>
            <p className="text-xs text-muted-foreground md:text-sm">Productores</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground md:text-3xl">12K</p>
            <p className="text-xs text-muted-foreground md:text-sm">Lotes Registrados</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground md:text-3xl">99%</p>
            <p className="text-xs text-muted-foreground md:text-sm">Precision IA</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Loader personalizado: animacion de mango girando
export function MangoLoader({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`} role="status">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12 animate-spin-slow"
        aria-hidden="true"
      >
        <ellipse
          cx="24"
          cy="26"
          rx="14"
          ry="16"
          fill="#F5B434"
          transform="rotate(-15 24 26)"
        />
        <ellipse
          cx="24"
          cy="26"
          rx="12"
          ry="14"
          fill="#FFD700"
          transform="rotate(-15 24 26)"
          opacity="0.6"
        />
        <path
          d="M28 10 C32 4, 38 2, 40 6 C42 10, 36 14, 30 14 C28 14, 26 12, 28 10Z"
          fill="#0A5C36"
        />
      </svg>
      <span className="sr-only">Cargando...</span>
    </div>
  )
}

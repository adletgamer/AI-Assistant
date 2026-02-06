// Logo SVG de MangoChain AI - hoja de mango estilizada
export function MangoLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Forma de mango */}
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
      {/* Hoja */}
      <path
        d="M28 10 C32 4, 38 2, 40 6 C42 10, 36 14, 30 14 C28 14, 26 12, 28 10Z"
        fill="#0A5C36"
      />
      <path
        d="M34 6 C32 10, 30 12, 30 14"
        stroke="#2E8B57"
        strokeWidth="1"
        fill="none"
      />
      {/* Tallo */}
      <path
        d="M28 14 C27 16, 26 18, 26 20"
        stroke="#0A5C36"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

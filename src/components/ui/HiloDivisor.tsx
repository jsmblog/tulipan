interface HiloDivisorProps {
  color?: string
  invertido?: boolean
}

const HiloDivisor = ({ color = 'var(--color-tulipan)', invertido = false }: HiloDivisorProps) => {
  return (
    <svg
      className="hilo-divisor"
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      style={{ transform: invertido ? 'scaleY(-1)' : undefined }}
      aria-hidden="true"
    >
      <path
        d="M0 20 Q 60 0 120 20 T 240 20 T 360 20 T 480 20 T 600 20 T 720 20 T 840 20 T 960 20 T 1080 20 T 1200 20"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1 14"
      />
    </svg>
  )
}

export default HiloDivisor

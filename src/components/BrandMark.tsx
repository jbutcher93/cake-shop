interface BrandMarkProps {
  className?: string
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill="#5e6b3a" />
      <path
        d="M24 37V15"
        fill="none"
        stroke="#f3e9da"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <g fill="#f3e9da">
        <ellipse cx="18.5" cy="17" rx="5.5" ry="2.8" transform="rotate(-32 18.5 17)" />
        <ellipse cx="29.5" cy="17" rx="5.5" ry="2.8" transform="rotate(32 29.5 17)" />
        <ellipse cx="18.5" cy="24" rx="5.5" ry="2.8" transform="rotate(-32 18.5 24)" />
        <ellipse cx="29.5" cy="24" rx="5.5" ry="2.8" transform="rotate(32 29.5 24)" />
        <ellipse cx="20" cy="30.5" rx="4.8" ry="2.5" transform="rotate(-32 20 30.5)" />
        <ellipse cx="28" cy="30.5" rx="4.8" ry="2.5" transform="rotate(32 28 30.5)" />
      </g>
      <circle cx="24" cy="12" r="2.4" fill="#f3e9da" />
    </svg>
  )
}

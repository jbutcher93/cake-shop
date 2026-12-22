import type { CakeArtVariant } from '../data/sampleCakes'

interface Scheme {
  kind: 'cake' | 'cupcakes'
  topping: 'berries' | 'honey' | 'carrot' | 'lemon' | 'pistachio' | 'cupcakes'
  halo: string
  plate: string
  plateTop: string
  cake: string
  cakeTop: string
  cream: string
  accent: string
  accentAlt: string
  leaf: string
}

const schemes: Record<CakeArtVariant, Scheme> = {
  berry: {
    kind: 'cake',
    topping: 'berries',
    halo: '#e6d4ba',
    plate: '#7b4b2a',
    plateTop: '#a37450',
    cake: '#c08b62',
    cakeTop: '#d9ad84',
    cream: '#f3e9da',
    accent: '#7b2e3b',
    accentAlt: '#4a355f',
    leaf: '#5e6b3a',
  },
  honey: {
    kind: 'cake',
    topping: 'honey',
    halo: '#ead8b9',
    plate: '#7b4b2a',
    plateTop: '#a37450',
    cake: '#c9965a',
    cakeTop: '#e0b37a',
    cream: '#fbf0d9',
    accent: '#d29a2f',
    accentAlt: '#a96b1f',
    leaf: '#5e6b3a',
  },
  carrot: {
    kind: 'cake',
    topping: 'carrot',
    halo: '#ead4b9',
    plate: '#7b4b2a',
    plateTop: '#a37450',
    cake: '#b9773f',
    cakeTop: '#d39b68',
    cream: '#f7ead8',
    accent: '#d98a3b',
    accentAlt: '#6b8b43',
    leaf: '#5e6b3a',
  },
  lemon: {
    kind: 'cake',
    topping: 'lemon',
    halo: '#ede5c8',
    plate: '#8b623e',
    plateTop: '#b38a61',
    cake: '#e7d29f',
    cakeTop: '#f4e4bb',
    cream: '#fff8e8',
    accent: '#d7ad36',
    accentAlt: '#9caa63',
    leaf: '#5e6b3a',
  },
  cupcake: {
    kind: 'cupcakes',
    topping: 'cupcakes',
    halo: '#ead6c5',
    plate: '#7b4b2a',
    plateTop: '#a37450',
    cake: '#d8a8a3',
    cakeTop: '#f3e1d8',
    cream: '#fbf2e6',
    accent: '#f0c4c0',
    accentAlt: '#b9c7a7',
    leaf: '#5e6b3a',
  },
  pistachio: {
    kind: 'cake',
    topping: 'pistachio',
    halo: '#dfe5ce',
    plate: '#7b4b2a',
    plateTop: '#a37450',
    cake: '#b9c7a7',
    cakeTop: '#d3ddc2',
    cream: '#f7f1e4',
    accent: '#7f925e',
    accentAlt: '#b56f78',
    leaf: '#5e6b3a',
  },
}

interface ToppingProps {
  scheme: Scheme
}

function CakeTopping({ scheme }: ToppingProps) {
  switch (scheme.topping) {
    case 'berries':
      return (
        <>
          <ellipse cx="166" cy="114" rx="14" ry="5" fill={scheme.leaf} transform="rotate(-24 166 114)" />
          <ellipse cx="235" cy="113" rx="14" ry="5" fill={scheme.leaf} transform="rotate(24 235 113)" />
          <ellipse cx="200" cy="108" rx="13" ry="4.5" fill={scheme.leaf} transform="rotate(-5 200 108)" />
          <circle cx="184" cy="101" r="9" fill={scheme.accent} />
          <circle cx="204" cy="96" r="10" fill={scheme.accentAlt} />
          <circle cx="222" cy="105" r="8" fill={scheme.accent} />
          <circle cx="199" cy="108" r="6.5" fill={scheme.accentAlt} />
          <circle cx="181" cy="98" r="2" fill="#ffffff" opacity="0.35" />
          <circle cx="201" cy="92" r="2.2" fill="#ffffff" opacity="0.3" />
        </>
      )
    case 'honey':
      return (
        <>
          <ellipse cx="200" cy="116" rx="50" ry="10" fill={scheme.accent} />
          <path
            d="M153 118 q7 17 14 1 q8 23 17 1 q8 19 16 0 q8 24 17 1 q8 17 15 0 q8 20 16 0 q7 15 14 0 L252 112 L150 112 Z"
            fill={scheme.accent}
          />
          <ellipse cx="170" cy="113" rx="10" ry="4" fill={scheme.leaf} transform="rotate(-25 170 113)" />
          <ellipse cx="230" cy="112" rx="10" ry="4" fill={scheme.leaf} transform="rotate(25 230 112)" />
          <circle cx="194" cy="101" r="7" fill={scheme.accentAlt} />
          <circle cx="208" cy="99" r="6" fill={scheme.accent} />
          <circle cx="216" cy="106" r="4.5" fill={scheme.accentAlt} />
          <circle cx="192" cy="99" r="2" fill="#ffffff" opacity="0.3" />
        </>
      )
    case 'carrot':
      return (
        <>
          <circle cx="176" cy="108" r="10" fill={scheme.cream} />
          <circle cx="200" cy="103" r="12" fill={scheme.cream} />
          <circle cx="224" cy="109" r="10" fill={scheme.cream} />
          <circle cx="176" cy="107" r="4" fill={scheme.accent} />
          <circle cx="200" cy="101" r="4.5" fill={scheme.accent} />
          <circle cx="224" cy="108" r="4" fill={scheme.accent} />
          <ellipse cx="186" cy="99" rx="10" ry="3.5" fill={scheme.leaf} transform="rotate(-28 186 99)" />
          <ellipse cx="217" cy="98" rx="10" ry="3.5" fill={scheme.leaf} transform="rotate(25 217 98)" />
          <ellipse cx="201" cy="93" rx="9" ry="3" fill={scheme.accentAlt} transform="rotate(-5 201 93)" />
        </>
      )
    case 'lemon':
      return (
        <>
          <ellipse cx="170" cy="113" rx="12" ry="4" fill={scheme.leaf} transform="rotate(-25 170 113)" />
          <ellipse cx="230" cy="112" rx="12" ry="4" fill={scheme.leaf} transform="rotate(25 230 112)" />
          <circle cx="186" cy="105" r="12" fill={scheme.accent} />
          <circle cx="186" cy="105" r="8.5" fill={scheme.cream} />
          <circle cx="216" cy="107" r="10" fill={scheme.accent} />
          <circle cx="216" cy="107" r="7" fill={scheme.cream} />
          <path d="M186 96.5 V113.5 M177.5 105 H194.5 M180 99 L192 111 M192 99 L180 111" stroke={scheme.accent} strokeWidth="1.4" />
        </>
      )
    case 'pistachio':
      return (
        <>
          <ellipse cx="200" cy="115" rx="49" ry="9" fill={scheme.accent} />
          <ellipse cx="169" cy="112" rx="10" ry="4" fill={scheme.leaf} transform="rotate(-25 169 112)" />
          <ellipse cx="231" cy="112" rx="10" ry="4" fill={scheme.leaf} transform="rotate(25 231 112)" />
          <circle cx="186" cy="103" r="6" fill={scheme.accentAlt} />
          <circle cx="199" cy="98" r="7" fill={scheme.accentAlt} />
          <circle cx="214" cy="104" r="6" fill={scheme.accentAlt} />
          <circle cx="198" cy="96" r="2.2" fill="#ffffff" opacity="0.28" />
          <circle cx="180" cy="109" r="2" fill="#f7f1e4" opacity="0.8" />
          <circle cx="208" cy="111" r="2" fill="#f7f1e4" opacity="0.8" />
          <circle cx="220" cy="108" r="1.8" fill="#f7f1e4" opacity="0.8" />
        </>
      )
    case 'cupcakes':
      return null
  }
}

interface CupcakesProps {
  scheme: Scheme
}

function Cupcakes({ scheme }: CupcakesProps) {
  const positions = [
    { cx: 138, base: 237, scale: 0.94, frosting: scheme.accentAlt, wrapper: '#d8b8a0' },
    { cx: 200, base: 243, scale: 1.04, frosting: scheme.accent, wrapper: '#e4c9b4' },
    { cx: 262, base: 236, scale: 0.92, frosting: scheme.accentAlt, wrapper: '#d8b8a0' },
  ]

  return (
    <>
      {positions.map(({ cx, base, scale, frosting, wrapper }, index) => {
        const top = base - 62 * scale
        return (
          <g key={cx}>
            <path
              d={`M ${cx - 34 * scale} ${top} L ${cx + 34 * scale} ${top} L ${cx + 23 * scale} ${base} Q ${cx} ${base + 6 * scale} ${cx - 23 * scale} ${base} Z`}
              fill={wrapper}
            />
            <path
              d={`M ${cx - 34 * scale} ${top} L ${cx + 34 * scale} ${top} L ${cx + 23 * scale} ${base} Q ${cx} ${base + 6 * scale} ${cx - 23 * scale} ${base} Z`}
              fill="#3b2414"
              opacity="0.07"
            />
            <ellipse cx={cx} cy={top} rx={37 * scale} ry={10 * scale} fill={frosting} />
            <ellipse cx={cx} cy={top - 8 * scale} rx={32 * scale} ry={11 * scale} fill={frosting} />
            <ellipse cx={cx + 4 * scale} cy={top - 22 * scale} rx={26 * scale} ry={10 * scale} fill={frosting} />
            <ellipse cx={cx - 2 * scale} cy={top - 35 * scale} rx={20 * scale} ry={9 * scale} fill={frosting} />
            <ellipse cx={cx + 2 * scale} cy={top - 47 * scale} rx={13 * scale} ry={8 * scale} fill={frosting} />
            <ellipse
              cx={cx - 7 * scale}
              cy={top - 24 * scale}
              rx={9 * scale}
              ry={4 * scale}
              fill="#ffffff"
              opacity="0.2"
            />
            <circle cx={cx + 1 * scale} cy={top - 58 * scale} r={5.5 * scale} fill="#8c3040" />
            <circle cx={cx - 0.8 * scale} cy={top - 59.5 * scale} r={1.8 * scale} fill="#ffffff" opacity="0.35" />
            {index === 1 && (
              <ellipse
                cx={cx + 24 * scale}
                cy={top - 37 * scale}
                rx={10 * scale}
                ry={3.5 * scale}
                fill={scheme.leaf}
                transform={`rotate(25 ${cx + 24 * scale} ${top - 37 * scale})`}
              />
            )}
          </g>
        )
      })}
    </>
  )
}

interface CakeArtProps {
  variant: CakeArtVariant
  className?: string
}

export function CakeArt({ variant, className }: CakeArtProps) {
  const scheme = schemes[variant]

  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label="Decorative illustration of a handmade cake"
      preserveAspectRatio="xMidYMid meet"
    >
      <circle cx="200" cy="148" r="126" fill={scheme.halo} />
      <circle cx="74" cy="68" r="24" fill={scheme.halo} opacity="0.7" />
      <circle cx="332" cy="92" r="12" fill={scheme.leaf} opacity="0.2" />

      <ellipse cx="200" cy="259" rx="142" ry="21" fill="#2e2a26" opacity="0.12" />
      <ellipse cx="200" cy="247" rx="126" ry="17" fill={scheme.plate} />
      <ellipse cx="200" cy="243" rx="118" ry="13" fill={scheme.plateTop} />
      <rect x="186" y="242" width="28" height="16" rx="6" fill={scheme.plate} />
      <ellipse cx="200" cy="260" rx="56" ry="10" fill={scheme.plate} />
      <ellipse cx="200" cy="258" rx="48" ry="7" fill={scheme.plateTop} opacity="0.65" />

      {scheme.kind === 'cupcakes' ? (
        <Cupcakes scheme={scheme} />
      ) : (
        <>
          <rect x="114" y="164" width="172" height="78" rx="10" fill={scheme.cake} />
          <rect x="234" y="170" width="44" height="64" rx="8" fill="#3b2414" opacity="0.08" />
          <ellipse cx="200" cy="164" rx="86" ry="17" fill={scheme.cakeTop} />
          <ellipse cx="200" cy="164" rx="78" ry="13" fill={scheme.cream} opacity="0.16" />
          {[130, 154, 178, 202, 226, 250, 270].map((cx) => (
            <circle key={cx} cx={cx} cy="231" r="3.1" fill={scheme.cream} />
          ))}
          <line x1="126" y1="190" x2="274" y2="190" stroke={scheme.cream} strokeWidth="3" opacity="0.82" />

          <rect x="148" y="116" width="104" height="58" rx="8" fill={scheme.cake} />
          <rect x="222" y="121" width="24" height="45" rx="6" fill="#3b2414" opacity="0.08" />
          <ellipse cx="200" cy="116" rx="52" ry="11" fill={scheme.cakeTop} />
          <ellipse cx="200" cy="116" rx="45" ry="8" fill={scheme.cream} opacity="0.16" />
          {[158, 179, 200, 221, 242].map((cx) => (
            <circle key={cx} cx={cx} cy="160" r="2.7" fill={scheme.cream} />
          ))}
          <line x1="156" y1="135" x2="244" y2="135" stroke={scheme.cream} strokeWidth="2.5" opacity="0.8" />

          <CakeTopping scheme={scheme} />
        </>
      )}
    </svg>
  )
}

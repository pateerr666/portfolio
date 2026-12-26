// Flat cartoon characters drawn as inline SVG, in the style of the reference
// poster: dark outlines, flat colour, one prop each.

import type { SkillVariant } from '../../data/site'

export type Variant = SkillVariant | 'hero'

const INK = '#0E1630'
const SKIN = '#F2C39C'
const SKIN_DARK = '#DFA47E'
const HAIR = '#1B1D26'

function Torso({ shirt, vest }: { shirt: string; vest?: string }) {
  return (
    <>
      <path d="M70 400 C80 328 132 298 200 298 C268 298 320 328 330 400 Z" fill={shirt} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      {vest && (
        <>
          <path d="M70 400 C80 338 120 310 162 302 L178 400 Z" fill={vest} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
          <path d="M330 400 C320 338 280 310 238 302 L222 400 Z" fill={vest} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        </>
      )}
    </>
  )
}

function Neck() {
  return <path d="M174 228 H226 V276 C212 292 188 292 174 276 Z" fill={SKIN_DARK} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
}

function Face({ cy = 172 }: { cy?: number }) {
  return (
    <>
      <circle cx="134" cy={cy + 8} r="13" fill={SKIN} stroke={INK} strokeWidth="7" />
      <circle cx="266" cy={cy + 8} r="13" fill={SKIN} stroke={INK} strokeWidth="7" />
      <ellipse cx="200" cy={cy} rx="66" ry="72" fill={SKIN} stroke={INK} strokeWidth="8" />
    </>
  )
}

function Glasses({ cy = 172, lens = '#FFFFFF' }: { cy?: number; lens?: string }) {
  return (
    <g>
      <rect x="140" y={cy - 19} width="54" height="38" rx="12" fill={lens} stroke={INK} strokeWidth="7" />
      <rect x="206" y={cy - 19} width="54" height="38" rx="12" fill={lens} stroke={INK} strokeWidth="7" />
      <path d={`M194 ${cy - 2} H206`} stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <circle cx="167" cy={cy + 1} r="5.5" fill={INK} />
      <circle cx="233" cy={cy + 1} r="5.5" fill={INK} />
    </g>
  )
}

function Smile({ cy = 172 }: { cy?: number }) {
  return <path d={`M184 ${cy + 38} Q200 ${cy + 52} 216 ${cy + 38}`} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
}

function Hand({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="17" fill={SKIN} stroke={INK} strokeWidth="7" />
}

export function Character({ variant, className }: { variant: Variant; className?: string }) {
  const vb = variant === 'hero' ? '36 22 336 378' : '56 38 288 362'
  if (variant === 'branding') {
    return (
      <svg viewBox={vb} preserveAspectRatio="xMidYMax meet" className={className} role="img" aria-label="Illustration of a designer holding a phone">
        <Torso shirt="#3B4252" />
        <path d="M176 300 L200 354 L224 300 Z" fill="#3FBF9A" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <Neck />
        <Face />
        <path d="M132 162 C128 120 140 100 144 100 L150 150 Z" fill={HAIR} stroke={INK} strokeWidth="7" />
        <path d="M268 162 C272 120 260 100 256 100 L250 150 Z" fill={HAIR} stroke={INK} strokeWidth="7" />
        <g>
          <rect x="236" y="282" width="58" height="102" rx="11" fill="#14161F" stroke={INK} strokeWidth="8" transform="rotate(9 265 333)" />
          <rect x="247" y="296" width="36" height="62" rx="5" fill="#2E3140" transform="rotate(9 265 333)" />
          <Hand x={242} y={372} />
        </g>
        <Glasses cy={178} lens="#7ED9A8" />
        <Smile cy={178} />
        <path d="M132 140 C132 92 164 62 200 62 C236 62 268 92 268 140 Z" fill="#262935" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M138 140 Q206 162 306 136 L294 164 Q206 190 144 162 Z" fill="#262935" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <circle cx="200" cy="76" r="7" fill="#262935" stroke={INK} strokeWidth="6" />
      </svg>
    )
  }

  if (variant === 'social') {
    return (
      <svg viewBox={vb} preserveAspectRatio="xMidYMax meet" className={className} role="img" aria-label="Illustration of a content creator with a tablet">
        <Torso shirt="#F4EBD6" />
        <path d="M168 304 L182 400 M232 304 L218 400" stroke={INK} strokeWidth="7" />
        <Neck />
        <Face />
        <path d="M134 160 C134 108 150 92 150 92 L154 152 Z" fill={HAIR} stroke={INK} strokeWidth="7" />
        <path d="M266 160 C266 108 250 92 250 92 L246 152 Z" fill={HAIR} stroke={INK} strokeWidth="7" />
        <rect x="150" y="300" width="100" height="76" rx="10" fill="#10131F" stroke={INK} strokeWidth="8" />
        <rect x="162" y="312" width="76" height="46" rx="4" fill="#2C66D9" />
        <circle cx="200" cy="352" r="5" fill="#B9F24D" />
        <Hand x={146} y={356} />
        <Hand x={254} y={356} />
        <Glasses cy={174} />
        <Smile cy={174} />
        <g>
          <path d="M146 138 C146 84 170 56 200 56 C230 56 254 84 254 138 Z" fill="#77863F" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
          <path d="M150 118 H250" stroke={INK} strokeWidth="6" />
          <ellipse cx="200" cy="140" rx="102" ry="25" fill="#8C9C4B" stroke={INK} strokeWidth="8" />
        </g>
      </svg>
    )
  }

  if (variant === 'content') {
    return (
      <svg viewBox={vb} preserveAspectRatio="xMidYMax meet" className={className} role="img" aria-label="Illustration of a creator with a camera">
        <Torso shirt="#FFFFFF" />
        <path d="M178 300 L200 342 L222 300" fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
        <rect x="232" y="330" width="42" height="48" rx="6" fill="none" stroke={INK} strokeWidth="7" />
        <Neck />
        <Face />
        <path d="M134 174 C124 106 164 70 200 70 C240 70 276 106 266 174 C254 146 232 132 200 132 C170 132 148 146 134 174 Z" fill={HAIR} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <Glasses cy={176} />
        <Smile cy={176} />
        <rect x="136" y="306" width="128" height="86" rx="16" fill="#161925" stroke={INK} strokeWidth="8" />
        <rect x="150" y="294" width="42" height="18" rx="6" fill="#161925" stroke={INK} strokeWidth="7" />
        <circle cx="200" cy="350" r="30" fill="#BCDDFF" stroke={INK} strokeWidth="8" />
        <circle cx="200" cy="350" r="12" fill={INK} />
        <rect x="230" y="318" width="22" height="12" rx="4" fill="#B9F24D" />
        <Hand x={132} y={352} />
        <Hand x={268} y={352} />
      </svg>
    )
  }

  if (variant === 'ai') {
    return (
      <svg viewBox={vb} preserveAspectRatio="xMidYMax meet" className={className} role="img" aria-label="Illustration of a creator using an AI tablet">
        <Torso shirt="#F29B4B" />
        <path d="M150 304 L150 330 M250 304 L250 330" stroke={INK} strokeWidth="7" />
        <Neck />
        <Face />
        <path d="M268 170 C272 122 256 104 256 104 L250 158 Z" fill={HAIR} stroke={INK} strokeWidth="7" />
        <path d="M132 170 C128 122 144 104 144 104 L150 158 Z" fill={HAIR} stroke={INK} strokeWidth="7" />
        <Glasses cy={176} />
        <Smile cy={176} />
        <path d="M136 134 C136 86 166 58 200 58 C234 58 264 86 264 134 Z" fill="#2C66D9" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <path d="M136 128 Q200 110 264 128 L264 148 Q200 132 136 148 Z" fill="#1B4BD8" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="136" y="284" width="128" height="104" rx="14" fill="#10131F" stroke={INK} strokeWidth="8" />
        <path d="M200 302 l8 20 20 8 -20 8 -8 20 -8 -20 -20 -8 20 -8 z" fill="#B9F24D" />
        <Hand x={130} y={366} />
        <Hand x={270} y={366} />
      </svg>
    )
  }

  // hero: red beanie, glasses, white tee and blue vest, peace sign
  return (
    <svg viewBox={vb} preserveAspectRatio="xMidYMax meet" className={className} role="img" aria-label="Illustration of Fathir making a peace sign">
      <Torso shirt="#FFFFFF" vest="#2C66D9" />
      <Neck />
      <Face />
      <path d="M132 186 C126 128 158 96 200 96 C242 96 274 128 268 186 C258 158 234 146 200 146 C166 146 142 158 132 186 Z" fill={HAIR} stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      <g stroke={INK} strokeWidth="8" fill="#FFFFFF">
        <circle cx="167" cy="186" r="27" />
        <circle cx="233" cy="186" r="27" />
        <path d="M194 184 H206" fill="none" />
      </g>
      <circle cx="167" cy="187" r="6" fill={INK} />
      <circle cx="233" cy="187" r="6" fill={INK} />
      <Smile cy={186} />
      <path d="M140 132 C140 78 166 52 200 52 C234 52 260 78 260 132 Z" fill="#D63B3B" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      <rect x="136" y="114" width="128" height="28" rx="14" fill="#C22F2F" stroke={INK} strokeWidth="8" />
      <path d="M176 116 V140 M200 116 V140 M224 116 V140" stroke={INK} strokeWidth="6" />
      <path d="M298 400 C322 370 330 320 314 286 L286 300 C294 330 290 366 276 400 Z" fill="#2C66D9" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
      <g>
        <rect x="294" y="230" width="15" height="54" rx="7.5" fill={SKIN} stroke={INK} strokeWidth="7" transform="rotate(-16 301 257)" />
        <rect x="316" y="228" width="15" height="54" rx="7.5" fill={SKIN} stroke={INK} strokeWidth="7" transform="rotate(12 323 255)" />
        <circle cx="312" cy="280" r="25" fill={SKIN} stroke={INK} strokeWidth="8" />
      </g>
    </svg>
  )
}

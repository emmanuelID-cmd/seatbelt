// The Seatbelt mark: the seatbelt strap forming an S with its buckle and wheel.
export default function BrandLogo({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sb-strap" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#6a6a6a"/><stop offset="25%" stopColor="#a0a0a0"/><stop offset="50%" stopColor="#787878"/><stop offset="75%" stopColor="#b0b0b0"/><stop offset="100%" stopColor="#505050"/></linearGradient>
        <linearGradient id="sb-metal" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#888"/><stop offset="40%" stopColor="#bbb"/><stop offset="100%" stopColor="#555"/></linearGradient>
        <linearGradient id="sb-wheel" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#4a4a4a"/><stop offset="50%" stopColor="#6a6a6a"/><stop offset="100%" stopColor="#282828"/></linearGradient>
      </defs>
      <path d="M 200 62 C 240 62 275 80 275 118 C 275 158 240 172 200 182 C 160 192 125 208 125 248 C 125 286 158 308 200 310" fill="none" stroke="#222" strokeWidth="48" strokeLinecap="round" opacity="0.4"/>
      <path d="M 200 62 C 240 62 275 80 275 118 C 275 158 240 172 200 182 C 160 192 125 208 125 248 C 125 286 158 308 200 310" fill="none" stroke="url(#sb-strap)" strokeWidth="42" strokeLinecap="round"/>
      <rect x="170" y="28" width="60" height="46" rx="7" fill="url(#sb-metal)"/>
      <rect x="179" y="36" width="7" height="28" rx="2.5" fill="#333"/><rect x="190" y="36" width="7" height="28" rx="2.5" fill="#333"/><rect x="201" y="36" width="7" height="28" rx="2.5" fill="#333"/><rect x="212" y="36" width="7" height="28" rx="2.5" fill="#333"/>
      <rect x="170" y="308" width="60" height="46" rx="7" fill="url(#sb-metal)"/>
      <rect x="179" y="316" width="7" height="28" rx="2.5" fill="#333"/><rect x="190" y="316" width="7" height="28" rx="2.5" fill="#333"/><rect x="201" y="316" width="7" height="28" rx="2.5" fill="#333"/><rect x="212" y="316" width="7" height="28" rx="2.5" fill="#333"/>
      <rect x="248" y="148" width="52" height="28" rx="12" fill="url(#sb-metal)" transform="rotate(-30 274 162)"/>
      <rect x="258" y="154" width="16" height="16" rx="5" fill="#333" transform="rotate(-30 266 162)"/>
      <circle cx="200" cy="196" r="46" fill="url(#sb-wheel)" stroke="#777" strokeWidth="1.5"/><circle cx="200" cy="196" r="36" fill="none" stroke="#888" strokeWidth="9"/><circle cx="200" cy="196" r="12" fill="url(#sb-metal)"/><circle cx="200" cy="196" r="7" fill="#1a1a1a"/>
      <line x1="200" y1="160" x2="200" y2="184" stroke="#888" strokeWidth="8" strokeLinecap="round"/><line x1="168" y1="214" x2="191" y2="204" stroke="#888" strokeWidth="8" strokeLinecap="round"/><line x1="232" y1="214" x2="209" y2="204" stroke="#888" strokeWidth="8" strokeLinecap="round"/>
    </svg>
  )
}

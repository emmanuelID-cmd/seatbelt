// Membership crests and staff stamps shown beside a person's name.
// Each tier is more ornate than the last: Bronze is plain, Silver is bevelled, Gold is crowned with a wreath and shine.
// Diamond is deferred (see DECISIONS-AND-FOLLOW-UP.md).

export type MemberTier = 'BRONZE' | 'SILVER' | 'GOLD'
export const tierLabel: Record<MemberTier, string> = { BRONZE: 'Bronze', SILVER: 'Silver', GOLD: 'Gold' }

const shield = 'M24 3 42 9v14c0 11-7.6 19.4-18 23C13.6 42.4 6 34 6 23V9z'
const inner = 'M24 7.5 38 12.3V23c0 8.6-5.8 15.3-14 18.5C15.8 38.3 10 31.6 10 23V12.3z'
const star = (cx: number, cy: number, r: number) => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 5 * i - Math.PI / 2, d = i % 2 ? r * 0.45 : r; return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}` }).join(' ')
const leaves = (side: 1 | -1, count: number, color: string) => Array.from({ length: count }, (_, i) => {
  const t = i / (count - 1), angle = side * (35 + t * 95), x = 24 + side * (20 - t * 3) * Math.sin((t * 0.9 + 0.1) * Math.PI / 2), y = 44 - t * 34
  return <ellipse key={`${side}-${i}`} cx={x.toFixed(2)} cy={y.toFixed(2)} rx="2.4" ry="5" fill={color} transform={`rotate(${angle.toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})`} />
})

function Bronze() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="crest-bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9a477" /><stop offset=".55" stopColor="#a8693d" /><stop offset="1" stopColor="#6e4122" /></linearGradient>
    </defs>
    <path d={shield} fill="url(#crest-bronze)" stroke="#4e2e18" strokeWidth="1.8" />
    <path d={inner} fill="none" stroke="#e8b98e" strokeOpacity=".7" strokeWidth="1.2" />
    <path d="M15 20 24 27l9-7M15 27l9 7 9-7" fill="none" stroke="#4e2e18" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function Silver() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="crest-silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f6f8" /><stop offset=".5" stopColor="#a9b1ba" /><stop offset="1" stopColor="#6d7680" /></linearGradient>
      <linearGradient id="crest-silver-in" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9dee3" /><stop offset="1" stopColor="#8a939c" /></linearGradient>
      <linearGradient id="crest-silver-shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <clipPath id="crest-silver-clip"><path d={shield} /></clipPath>
    </defs>
    {leaves(-1, 4, '#c3cad1')}{leaves(1, 4, '#c3cad1')}
    <g transform="translate(24 25) scale(.78) translate(-24 -25)">
      <path d={shield} fill="url(#crest-silver)" stroke="#5d656d" strokeWidth="1.5" />
      <path d={inner} fill="url(#crest-silver-in)" stroke="#f4f6f8" strokeWidth="1" />
      <polygon points={star(24, 23, 8)} fill="#f8fafc" stroke="#5d656d" strokeWidth="1" />
      {/* A softer, slower shine than Gold, matching the Silver plaque. */}
      <g clipPath="url(#crest-silver-clip)"><rect className="crest-shine-silver" x="-20" y="0" width="12" height="48" fill="url(#crest-silver-shine)" transform="skewX(-20)" /></g>
    </g>
  </svg>
}

function Gold() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="crest-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3b0" /><stop offset=".35" stopColor="#f2c94c" /><stop offset=".7" stopColor="#c8961e" /><stop offset="1" stopColor="#8a5e0b" /></linearGradient>
      <linearGradient id="crest-gold-in" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset="1" stopColor="#b07d12" /></linearGradient>
      <radialGradient id="crest-gem" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset=".4" stopColor="#fff6c9" /><stop offset="1" stopColor="#e2a91a" /></radialGradient>
      <linearGradient id="crest-shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <clipPath id="crest-gold-clip"><path d={shield} /></clipPath>
    </defs>
    {leaves(-1, 6, '#f2c94c')}{leaves(1, 6, '#f2c94c')}
    <g transform="translate(24 28) scale(.7) translate(-24 -26)">
      <path d={shield} fill="url(#crest-gold)" stroke="#7a520a" strokeWidth="1.8" />
      <path d={inner} fill="url(#crest-gold-in)" stroke="#fff3b0" strokeWidth="1.4" />
      <polygon points={star(24, 24, 9)} fill="url(#crest-gem)" stroke="#7a520a" strokeWidth="1.2" />
      <g clipPath="url(#crest-gold-clip)"><rect className="crest-shine" x="-20" y="0" width="14" height="48" fill="url(#crest-shine)" transform="skewX(-20)" /></g>
    </g>
    <path d="M15.5 11 17.5 4.5l3.6 4.2L24 2.5l2.9 6.2 3.6-4.2 2 6.5z" fill="url(#crest-gold)" stroke="#7a520a" strokeWidth="1" />
    <circle cx="24" cy="2.6" r="1.4" fill="#fff6c9" />
  </svg>
}

const crests = { BRONZE: Bronze, SILVER: Silver, GOLD: Gold }

export function MemberBadge({ tier }: { tier: MemberTier }) {
  const Crest = crests[tier]
  return <span className={`member-badge member-${tier.toLowerCase()}`} title={`${tierLabel[tier]} member`}><span className="member-crest"><Crest /></span><span className="member-label">{tierLabel[tier]}</span></span>
}

// Crowns rise in rank: Silver (Staff) is a plain three-point crown; Gold (Admin) is a five-point
// jewelled crown with pearls, a ruby and sapphires. A Diamond crown for CEO/COO is designed and planned.
const silverCrown = 'M8 37 L6 19 L15 26 L24 13 L33 26 L42 19 L40 37 Z'
const goldCrown = 'M5 38 L2 16 L7.5 24 L13 10 L18.5 24 L24 4 L29.5 24 L35 10 L40.5 24 L46 16 L43 38 Z'
/** Decorative crown beside a role stamp: gold for Admin (complimentary Gold), silver for Staff. The stamp carries the accessible text. */
export function RoleCrown({ role }: { role: 'staff' | 'admin' }) {
  const gold = role === 'admin'
  const id = `role-crown-${role}`
  const [light, mid, dark, edge, pearl] = gold ? ['#fff3b0', '#f2c94c', '#8a5e0b', '#7a520a', '#fff6c9'] : ['#f4f6f8', '#a9b1ba', '#6d7680', '#5d656d', '#f8fafc']
  const body = gold ? goldCrown : silverCrown
  const band = gold ? { x: 5, y: 38, width: 38, height: 6 } : { x: 8, y: 37, width: 32, height: 5 }
  const tips: [number, number][] = gold ? [[2, 16], [13, 10], [24, 4], [35, 10], [46, 16]] : [[6, 19], [24, 13], [42, 19]]
  return <svg className={`role-crown role-crown-${role}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={light} /><stop offset=".5" stopColor={mid} /><stop offset="1" stopColor={dark} /></linearGradient>
      {/* Gold matches the Gold plaque's strong glint; Silver matches the Silver plaque's softer one. */}
      <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity={gold ? '.9' : '.45'} /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <clipPath id={`${id}-clip`}><path d={body} /><rect {...band} rx="1.5" /></clipPath>
    </defs>
    <path d={body} fill={`url(#${id})`} stroke={edge} strokeWidth="1.6" strokeLinejoin="round" />
    <rect {...band} rx="1.5" fill={`url(#${id})`} stroke={edge} strokeWidth="1.4" />
    {gold && <>
      <circle cx="14" cy="41" r="2" fill="#2b6cd8" stroke={edge} strokeWidth=".8" />
      <circle cx="24" cy="41" r="2.4" fill="#e0245e" stroke={edge} strokeWidth=".8" />
      <circle cx="34" cy="41" r="2" fill="#2b6cd8" stroke={edge} strokeWidth=".8" />
      <polygon points={star(24, 27, 4.5)} fill={pearl} stroke={edge} strokeWidth=".8" />
    </>}
    <g clipPath={`url(#${id}-clip)`}><rect className={`crown-shine crown-shine-${role}`} x="-20" y="0" width={gold ? 16 : 12} height="48" fill={`url(#${id}-shine)`} transform="skewX(-20)" /></g>
    {tips.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r={gold ? 2.3 : 2} fill={pearl} stroke={edge} strokeWidth=".9" />)}
  </svg>
}

/** Admin or Staff stamp with its crown. */
export function RoleStamp({ role }: { role: 'staff' | 'admin' }) {
  return <span className="role-stamp-group" title={role === 'admin' ? 'Administrator · complimentary Gold access' : 'Staff'}><RoleCrown role={role} /><span className={`role-stamp role-${role}`}>{role === 'admin' ? 'Admin' : 'Staff'}</span></span>
}

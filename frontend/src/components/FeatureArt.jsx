// Small animated illustrations that explain the four main features, drawn in the site palette
// (sage green, amber glow, cream). Usage: <FeatureArt kind="buy" label="5-10% off to buy" />
// kind = 'buy' | 'rent' | 'deposit' | 'delivery'
const C = { sage: '#5F7355', sageL: '#DCE4D2', ink: '#2A3A2F', amber: '#F2A33A', cream: '#F4ECDF', sand: '#D4CEC0' };

const CSS = `
.fa-swing{transform-box:fill-box;transform-origin:50% 0;animation:faSwing 2.6s ease-in-out infinite alternate}
.fa-pulse{animation:faPulse 2s ease-in-out infinite}
.fa-float{animation:faFloat 3s ease-in-out infinite}
.fa-bob{animation:faBob .5s ease-in-out infinite alternate}
.fa-road{stroke-dasharray:10 8;animation:faRoad 1s linear infinite}
.fa-speed{animation:faSpeed 1.2s linear infinite}
@keyframes faSwing{from{transform:rotate(-9deg)}to{transform:rotate(11deg)}}
@keyframes faPulse{0%,100%{opacity:.45}50%{opacity:1}}
@keyframes faFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes faBob{from{transform:translateY(0)}to{transform:translateY(1.8px)}}
@keyframes faRoad{to{stroke-dashoffset:-18}}
@keyframes faSpeed{0%{opacity:0;transform:translateX(8px)}40%{opacity:.9}100%{opacity:0;transform:translateX(-8px)}}
@media (prefers-reduced-motion:reduce){.fa-swing,.fa-pulse,.fa-float,.fa-bob,.fa-road,.fa-speed{animation:none}}
`;

// Laptop with a swinging "-10%" price tag
const Buy = () => <>
  <ellipse cx="96" cy="126" rx="62" ry="6" fill={C.ink} opacity=".12" />
  <g transform="translate(-14 8)">
    <rect x="52" y="24" width="96" height="62" rx="7" fill={C.ink} />
    <rect x="58" y="30" width="84" height="50" rx="3" fill={C.sageL} />
    <rect x="66" y="40" width="40" height="5" rx="2.5" fill={C.sage} />
    <rect x="66" y="52" width="56" height="4" rx="2" fill={C.sage} opacity=".6" />
    <rect x="66" y="62" width="30" height="4" rx="2" fill={C.sage} opacity=".6" />
    <path d="M36 90 H164 L156 102 H44 Z" fill={C.sand} stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
    <rect x="88" y="90" width="24" height="4" rx="2" fill={C.ink} opacity=".35" />
  </g>
  <g transform="translate(158 8)"><g className="fa-swing">
    <line x1="0" y1="0" x2="0" y2="14" stroke={C.ink} strokeWidth="2" />
    <rect x="-27" y="14" width="54" height="32" rx="7" fill={C.amber} stroke={C.ink} strokeWidth="2" />
    <circle cx="0" cy="20" r="2.5" fill={C.cream} />
    <text x="0" y="38" textAnchor="middle" fontSize="13" fontWeight="800" fill={C.ink} fontFamily="Manrope, sans-serif">-10%</text>
  </g></g>
</>;

// Calendar: a booked stretch of days pulses in amber
const Rent = () => <>
  <rect x="38" y="18" width="124" height="104" rx="12" fill="#fff" stroke={C.ink} strokeWidth="2.5" />
  <path d="M38 42 V30 a12 12 0 0 1 12 -12 H150 a12 12 0 0 1 12 12 V42 Z" fill={C.sage} />
  <rect x="64" y="9" width="8" height="17" rx="4" fill={C.ink} />
  <rect x="128" y="9" width="8" height="17" rx="4" fill={C.ink} />
  {[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => {
    const on = r === 1 && c < 4;
    return <rect key={`${r}-${c}`} x={54 + c * 17} y={52 + r * 18} width="12" height="12" rx="3"
      fill={on ? C.amber : C.sageL} className={on ? 'fa-pulse' : undefined} style={on ? { animationDelay: `${c * 0.25}s` } : undefined} />;
  }))}
  <text x="100" y="116" textAnchor="middle" fontSize="8.5" fontWeight="700" letterSpacing="1.2" fill={C.ink} opacity=".7" fontFamily="Manrope, sans-serif">DAY · WEEK · MONTH</text>
</>;

// Shield with a check, and a coin that comes back to you
const Deposit = () => <>
  <ellipse cx="86" cy="128" rx="46" ry="5" fill={C.ink} opacity=".12" />
  <path d="M84 18 L128 33 V66 C128 94 108 111 84 119 C60 111 40 94 40 66 V33 Z" fill={C.sage} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
  <path d="M63 68 L78 83 L105 52" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M128 38 C150 28 170 42 168 62" fill="none" stroke={C.amber} strokeWidth="4" strokeLinecap="round" />
  <polygon points="159,60 177,60 168,75" fill={C.amber} />
  <g className="fa-float">
    <circle cx="150" cy="98" r="19" fill={C.amber} stroke={C.ink} strokeWidth="2.5" />
    <circle cx="150" cy="98" r="13" fill="none" stroke={C.ink} strokeWidth="1.5" opacity=".35" />
    <text x="150" y="105" textAnchor="middle" fontSize="19" fontWeight="800" fill={C.ink} fontFamily="Manrope, sans-serif">₹</text>
  </g>
</>;

// Delivery truck carrying a parcel, road scrolling underneath
const Delivery = () => <>
  <g className="fa-speed">
    <line x1="6" y1="66" x2="22" y2="66" stroke={C.amber} strokeWidth="3" strokeLinecap="round" />
    <line x1="2" y1="80" x2="20" y2="80" stroke={C.amber} strokeWidth="3" strokeLinecap="round" />
    <line x1="8" y1="94" x2="22" y2="94" stroke={C.amber} strokeWidth="3" strokeLinecap="round" />
  </g>
  <g className="fa-bob">
    <rect x="44" y="20" width="46" height="32" rx="4" fill={C.amber} stroke={C.ink} strokeWidth="2.5" />
    <path d="M67 20 V52" stroke={C.ink} strokeWidth="2.5" />
    <rect x="30" y="52" width="98" height="48" rx="6" fill={C.sage} stroke={C.ink} strokeWidth="2.5" />
    <path d="M128 64 H154 L174 84 V100 H128 Z" fill={C.ink} />
    <path d="M136 70 H152 L164 84 H136 Z" fill={C.sageL} />
    <circle cx="58" cy="104" r="12" fill={C.ink} /><circle cx="58" cy="104" r="5" fill={C.cream} />
    <circle cx="148" cy="104" r="12" fill={C.ink} /><circle cx="148" cy="104" r="5" fill={C.cream} />
  </g>
  <line x1="10" y1="120" x2="190" y2="120" className="fa-road" stroke={C.ink} strokeWidth="3" strokeLinecap="round" opacity=".35" />
</>;

const ART = { buy: Buy, rent: Rent, deposit: Deposit, delivery: Delivery };

export default function FeatureArt({ kind, label }) {
  const Art = ART[kind];
  if (!Art) return null;
  return <svg viewBox="0 0 200 140" role="img" aria-label={label} className="w-full max-w-[190px] h-auto mx-auto">
    <style>{CSS}</style>
    <Art />
  </svg>;
}
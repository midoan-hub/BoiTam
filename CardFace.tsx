import { BoiTamCard } from '../data/boiTamData';

function CardIllustration({
  type,
  accentColor,
}: {
  type: string;
  accentColor: string;
}) {
  if (type === 'torii') {
    return (
      <svg viewBox="0 0 240 130" className="w-full h-full object-cover">
        <defs>
          <radialGradient id="sunGlow" cx="50%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.25" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="240" height="130" fill="url(#sunGlow)" />
        <path
          d="M0 105 Q60 92 120 102 T240 96 L240 130 L0 130 Z"
          fill="#D6C1A9"
          opacity="0.55"
        />
        <path d="M68 38 Q120 46 172 38 L168 44 Q120 51 72 44 Z" fill="#8B261D" />
        <rect x="78" y="54" width="84" height="5" rx="2" fill="#8B261D" />
        <rect x="88" y="42" width="7" height="68" fill="#7A1F17" />
        <rect x="145" y="42" width="7" height="68" fill="#7A1F17" />
        <rect x="117" y="44" width="6" height="12" fill="#7A1F17" />
        <circle cx="120" cy="78" r="14" fill="#FEF3C7" opacity="0.85" />
      </svg>
    );
  }

  if (type === 'snow-walkers') {
    return (
      <svg viewBox="0 0 240 130" className="w-full h-full">
        <circle cx="185" cy="34" r="16" fill="#FFFFFF" opacity="0.75" />
        <path
          d="M0 88 Q70 72 140 86 T240 78 L240 130 L0 130 Z"
          fill="#94A3B8"
          opacity="0.35"
        />
        <path
          d="M0 102 Q90 92 170 104 T240 98 L240 130 L0 130 Z"
          fill="#CBD5E1"
          opacity="0.7"
        />
        <path
          d="M105 84 Q125 96 95 110 T115 130"
          stroke="#64748B"
          strokeWidth="6"
          fill="none"
          opacity="0.45"
          strokeLinecap="round"
        />
        <circle cx="82" cy="76" r="3.5" fill="#1E293B" />
        <path d="M78 81 L86 81 L88 94 L76 94 Z" fill="#1E293B" />
        <circle cx="96" cy="79" r="3" fill="#334155" />
        <path d="M93 83 L99 83 L101 94 L91 94 Z" fill="#334155" />
      </svg>
    );
  }

  if (type === 'moon-river') {
    return (
      <svg viewBox="0 0 240 130" className="w-full h-full">
        <circle cx="178" cy="38" r="18" fill="#FEF9C3" opacity="0.9" />
        <circle cx="178" cy="38" r="28" fill="#FEF08A" opacity="0.2" />
        <path
          d="M0 92 Q80 84 160 94 T240 88 L240 130 L0 130 Z"
          fill="#0F172A"
          opacity="0.65"
        />
        <ellipse cx="178" cy="106" rx="22" ry="3" fill="#FDE047" opacity="0.4" />
        <ellipse cx="172" cy="115" rx="14" ry="2" fill="#FDE047" opacity="0.3" />
        <path d="M58 104 Q72 98 84 104 Q72 109 58 104 Z" fill="#34D399" opacity="0.75" />
      </svg>
    );
  }

  const gradId = `calmOrb-${type}`;
  return (
    <svg viewBox="0 0 240 130" className="w-full h-full">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="70%" stopColor={accentColor} stopOpacity="0.12" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="58" r="52" fill={`url(#${gradId})`} />
      <path
        d="M0 96 Q65 82 130 94 T240 88 L240 130 L0 130 Z"
        fill={accentColor}
        opacity="0.16"
      />
      <path
        d="M0 108 Q85 98 165 109 T240 103 L240 130 L0 130 Z"
        fill={accentColor}
        opacity="0.25"
      />
      <g transform="translate(120, 74)">
        <path
          d="M0 -22 C-8 -10 -10 2 0 10 C10 2 8 -10 0 -22 Z"
          fill={accentColor}
          opacity="0.75"
        />
        <path
          d="M-4 -14 C-16 -8 -18 4 -4 10 C-2 2 -2 -6 -4 -14 Z"
          fill={accentColor}
          opacity="0.45"
        />
        <path
          d="M4 -14 C16 -8 18 4 4 10 C2 2 2 -6 4 -14 Z"
          fill={accentColor}
          opacity="0.45"
        />
        <path
          d="M-24 14 Q0 19 24 14"
          stroke={accentColor}
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function CardFace({ card }: { card: BoiTamCard }) {
  const isDark = card.darkCard === true;
  const textColor = isDark ? 'text-paper-100' : 'text-slate-800';
  const subTextColor = isDark ? 'text-gold-300/80' : 'text-slate-500';

  return (
    <div
      className={`w-full h-full bg-gradient-to-b ${card.themeBg} p-4 sm:p-5 flex flex-col justify-between relative select-none`}
    >
      <div
        className={`w-full h-full border ${
          isDark ? 'border-gold-400/35' : 'border-slate-800/15'
        } rounded-2xl flex flex-col justify-between overflow-hidden bg-white/15 backdrop-blur-[1px]`}
      >
        <div className="px-4 pt-3.5 flex items-center justify-between">
          <span
            className={`text-[11px] font-medium tracking-wider uppercase ${subTextColor}`}
          >
            {card.code}
          </span>
          <div className="flex items-center gap-1.5">
            <span
              className={`font-display italic font-semibold text-sm ${
                isDark ? 'text-gold-300' : 'text-cinnabar-800'
              }`}
            >
              Bói Tâm
            </span>
            <span className="w-4 h-4 rounded-sm bg-cinnabar-700 text-paper-50 text-[9px] font-serif flex items-center justify-center shadow-sm">
              印
            </span>
          </div>
        </div>

        <div className="px-5 py-4 flex-1 flex flex-col items-center justify-center text-center">
          <div
            className={`space-y-2.5 font-serif text-xl sm:text-[22px] font-semibold leading-relaxed tracking-wide ${textColor}`}
          >
            {card.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <div
          className={`h-32 sm:h-36 w-full relative overflow-hidden border-t ${
            isDark ? 'border-gold-400/20' : 'border-slate-800/10'
          }`}
        >
          <CardIllustration type={card.illustration} accentColor={card.accentColor} />
        </div>
      </div>
    </div>
  );
}

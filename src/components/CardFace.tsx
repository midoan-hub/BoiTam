import { BoiTamCard } from '../data/boiTamData';

function WatercolorIllustration({
  type,
  accentColor,
  washSecondary,
}: {
  type: string;
  accentColor: string;
  washSecondary: string;
}) {
  const gradPrimary = `wc-p-${type}`;
  const gradSecondary = `wc-s-${type}`;

  return (
    <svg viewBox="0 0 260 130" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <radialGradient id={gradPrimary} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor={washSecondary} stopOpacity="0.45" />
          <stop offset="65%" stopColor={accentColor} stopOpacity="0.16" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <radialGradient id={gradSecondary} cx="28%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* Lớp loang màu nước mềm mại */}
      <ellipse cx="135" cy="52" rx="95" ry="48" fill={`url(#${gradPrimary})`} />
      <ellipse cx="80" cy="70" rx="70" ry="38" fill={`url(#${gradSecondary})`} />

      {/* Đồi sương mờ xa */}
      <path
        d="M0 95 Q55 76 118 90 T260 82 L260 130 L0 130 Z"
        fill={washSecondary}
        opacity="0.28"
      />
      <path
        d="M0 107 Q90 94 175 106 T260 98 L260 130 L0 130 Z"
        fill={accentColor}
        opacity="0.18"
      />

      {type === 'torii' ? (
        <g opacity="0.82">
          <circle cx="130" cy="68" r="20" fill="#FFFBEB" opacity="0.9" />
          <path d="M84 44 Q130 51 176 44 L173 48 Q130 54 87 48 Z" fill={accentColor} />
          <rect x="93" y="56" width="74" height="3.5" rx="1.5" fill={accentColor} />
          <rect x="102" y="47" width="5" height="60" fill={accentColor} />
          <rect x="153" y="47" width="5" height="60" fill={accentColor} />
        </g>
      ) : type === 'snow-walkers' || type === 'moon-river' ? (
        <g>
          <circle cx="195" cy="36" r="15" fill="#FFFFFF" opacity="0.85" />
          <path
            d="M40 104 Q115 95 160 106 T235 102"
            stroke={accentColor}
            strokeWidth="2.5"
            fill="none"
            opacity="0.35"
            strokeLinecap="round"
          />
          <path
            d="M72 104 Q88 97 104 104 Q88 110 72 104 Z"
            fill={accentColor}
            opacity="0.55"
          />
          <circle cx="195" cy="112" rx="16" ry="2.5" fill="#FFFFFF" opacity="0.6" />
        </g>
      ) : (
        <g transform="translate(130, 74)">
          <path
            d="M0 -24 C-9 -11 -11 2 0 11 C11 2 9 -11 0 -24 Z"
            fill={accentColor}
            opacity="0.65"
          />
          <path
            d="M-5 -15 C-19 -8 -20 5 -5 11 C-2 3 -2 -7 -5 -15 Z"
            fill={washSecondary}
            opacity="0.72"
          />
          <path
            d="M5 -15 C19 -8 20 5 5 11 C2 3 2 -7 5 -15 Z"
            fill={washSecondary}
            opacity="0.72"
          />
          <path
            d="M-28 15 Q0 20 28 15"
            stroke={accentColor}
            strokeWidth="1.2"
            fill="none"
            opacity="0.45"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}

export function CardFace({ card }: { card: BoiTamCard }) {
  return (
    <div
      className={`w-full h-full bg-gradient-to-b ${card.themeBg} p-4 sm:p-5 flex flex-col justify-between relative select-none`}
    >
      <div className="w-full h-full border border-stone-400/25 rounded-2xl flex flex-col justify-between overflow-hidden bg-white/45 backdrop-blur-[2px]">
        <div className="px-4 pt-3.5 flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-wider text-ink-500">
            {card.code}
          </span>
          <span
            className="font-serif italic font-semibold text-sm"
            style={{ color: card.accentColor }}
          >
            Bói Tâm
          </span>
        </div>

        <div className="px-5 py-4 flex-1 flex flex-col items-center justify-center text-center">
          <div className="space-y-2.5 font-serif text-xl sm:text-[23px] font-semibold leading-relaxed tracking-wide text-ink-900">
            {card.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <div className="h-32 sm:h-36 w-full relative overflow-hidden border-t border-stone-400/15">
          <WatercolorIllustration
            type={card.illustration}
            accentColor={card.accentColor}
            washSecondary={card.washSecondary}
          />
        </div>
      </div>
    </div>
  );
}

import {useState} from 'react';
import {IllustrationVariant, MetalFinish} from '../types/jewelry';

interface ProductVisualProps {
  name: string;
  image?: string;
  illustration?: IllustrationVariant;
  finish: MetalFinish;
  className?: string;
  compact?: boolean;
}

export function ProductVisual({
  name,
  image,
  illustration,
  finish,
  className = '',
  compact = false,
}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[var(--bg-surface)] ${className}`}>
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        {finish === 'vermeil' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-amber-500/[0.08] mix-blend-multiply"
          />
        )}
      </div>
    );
  }

  const metalStroke =
    finish === 'vermeil' ? 'var(--svg-vermeil)' : 'var(--svg-silver)';
  const metalHighlight =
    finish === 'vermeil'
      ? 'var(--svg-vermeil-highlight)'
      : 'var(--svg-silver-highlight)';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[var(--bg-surface)] ${className}`}
    >
      <svg
        viewBox="0 0 320 240"
        className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        role="img"
        aria-label={name}
      >
        <line
          x1="28"
          y1="28"
          x2="292"
          y2="28"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="0.75"
        />
        <line
          x1="28"
          y1="212"
          x2="292"
          y2="212"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="0.75"
        />

        {illustration === 'crystal-ring' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M96 142 C96 104, 124 84, 160 84 C196 84, 224 104, 224 142 C224 166, 206 182, 184 184"
              stroke={metalStroke}
              strokeWidth="4.5"
            />
            <path
              d="M142 184 C116 182, 96 164, 96 142"
              stroke={metalStroke}
              strokeWidth="4.5"
            />
            <path
              d="M104 140 C104 110, 128 92, 160 92"
              stroke={metalHighlight}
              strokeWidth="1.2"
            />
            <polygon
              points="178,166 196,154 206,172 191,188 175,180"
              fill="var(--svg-fill)"
              stroke={metalStroke}
              strokeWidth="1.6"
            />
            <polyline
              points="178,166 191,173 206,172"
              stroke={metalHighlight}
              strokeWidth="1"
            />
            <line
              x1="191"
              y1="173"
              x2="191"
              y2="188"
              stroke={metalHighlight}
              strokeWidth="1"
            />
            <circle
              cx="144"
              cy="182"
              r="8.5"
              fill="var(--svg-fill)"
              stroke={metalStroke}
              strokeWidth="1.6"
            />
          </g>
        )}

        {illustration === 'ripped-ring-set' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <ellipse
              cx="148"
              cy="108"
              rx="48"
              ry="28"
              stroke={metalStroke}
              strokeWidth="5"
              strokeDasharray="215 48"
            />
            <ellipse
              cx="148"
              cy="108"
              rx="43"
              ry="23"
              stroke={metalHighlight}
              strokeWidth="1"
              strokeDasharray="190 48"
            />
            <ellipse
              cx="176"
              cy="144"
              rx="50"
              ry="30"
              stroke={metalStroke}
              strokeWidth="6"
              strokeDasharray="225 56"
            />
            <line
              x1="205"
              y1="120"
              x2="222"
              y2="112"
              stroke={metalStroke}
              strokeWidth="2.5"
            />
            <line
              x1="138"
              y1="164"
              x2="122"
              y2="173"
              stroke={metalStroke}
              strokeWidth="2.5"
            />
          </g>
        )}

        {illustration === 'pearl-drop' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M124 64 C124 54, 134 54, 134 64 L134 114"
              stroke={metalStroke}
              strokeWidth="1.8"
            />
            <circle cx="134" cy="118" r="2.2" fill={metalStroke} />
            <path
              d="M134 121 C143 130, 146 146, 134 152 C122 146, 125 130, 134 121 Z"
              fill="var(--svg-fill)"
              stroke={metalStroke}
              strokeWidth="1.6"
            />
            <path
              d="M184 64 C184 54, 194 54, 194 64 L194 146"
              stroke={metalStroke}
              strokeWidth="1.8"
            />
            <circle cx="194" cy="150" r="2.2" fill={metalStroke} />
            <path
              d="M194 153 C205 164, 206 182, 194 188 C181 182, 183 164, 194 153 Z"
              fill="var(--svg-fill)"
              stroke={metalStroke}
              strokeWidth="1.6"
            />
          </g>
        )}

        {(!illustration || illustration === 'classic-pendant') && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M104 52 Q160 128 216 52"
              stroke={metalStroke}
              strokeWidth="1.6"
            />
            <circle
              cx="160"
              cy="96"
              r="3"
              stroke={metalStroke}
              strokeWidth="1.4"
              fill="var(--svg-fill)"
            />
            <path
              d="M160 102 C176 124, 182 148, 160 162 C138 148, 144 124, 160 102 Z"
              fill="var(--svg-fill)"
              stroke={metalStroke}
              strokeWidth="2.2"
            />
            <path
              d="M160 112 C169 127, 172 142, 160 151"
              stroke={metalHighlight}
              strokeWidth="1.2"
            />
          </g>
        )}

        {!compact && (
          <text
            x="292"
            y="202"
            textAnchor="end"
            fill="currentColor"
            fillOpacity="0.48"
            fontSize="10"
            letterSpacing="2"
            fontFamily="DM Sans, sans-serif"
          >
            {finish === 'vermeil' ? '925 + 18K VERMEIL' : '925 STERLING SILVER'}
          </text>
        )}
      </svg>
    </div>
  );
}

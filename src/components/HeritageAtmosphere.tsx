import React from 'react';

interface HeritageAtmosphereProps {
  variant?: 'hero' | 'subtle';
  showPalms?: boolean;
}

export const CoconutPalm: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 180 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    {/* Curved trunk */}
    <path
      d="M78 260 C82 200, 92 145, 112 76 C115 70, 108 66, 104 74 C82 140, 70 198, 60 260 Z"
      fill="#6D4E32"
    />
    {/* Trunk segments */}
    <path
      d="M66 238 Q76 235 81 240 M71 212 Q81 209 86 214 M76 186 Q87 183 92 188 M82 160 Q93 157 98 162 M89 134 Q100 132 105 136 M96 108 Q105 106 110 110 M101 86 Q109 85 113 88"
      stroke="#4E351F"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.65"
    />
    {/* Coconuts */}
    <circle cx="104" cy="79" r="6.5" fill="#5F7A32" />
    <circle cx="114" cy="80" r="6" fill="#4D6626" />
    <circle cx="109" cy="86" r="5.5" fill="#6F8C3A" />
    {/* Fronds */}
    <g fill="#2E6B3E">
      <path d="M108 74 C84 44, 46 38, 12 62 C44 54, 78 56, 105 76 Z" fill="#2A653A" />
      <path d="M108 73 C90 28, 56 14, 24 28 C58 26, 86 38, 107 74 Z" fill="#3B8349" />
      <path d="M108 72 C110 22, 84 4, 52 10 C82 16, 100 34, 108 72 Z" fill="#469654" />
      <path d="M109 72 C132 28, 160 18, 178 36 C152 34, 128 46, 111 74 Z" fill="#397E46" />
      <path d="M110 74 C140 52, 166 56, 178 88 C154 70, 134 64, 111 76 Z" fill="#275C34" />
      <path d="M106 76 C78 72, 48 92, 32 126 C56 102, 82 88, 107 78 Z" fill="#245632" />
      <path d="M110 76 C132 76, 152 98, 158 134 C142 106, 126 88, 109 78 Z" fill="#2F6E3E" />
    </g>
    {/* Subtle frond leaf ridges */}
    <path
      d="M108 74 Q74 52 24 58 M108 73 Q138 36 174 38 M109 75 Q142 64 174 84"
      stroke="#64B06E"
      strokeWidth="1.2"
      opacity="0.45"
    />
  </svg>
);

const FlyingBird: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 34,
  color = '#FFFFFF',
}) => (
  <svg
    width={size}
    height={size * 0.55}
    viewBox="0 0 48 26"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      className="animate-wing"
      d="M2 16 C10 4, 18 4, 24 14 C30 4, 38 4, 46 16 C38 11, 31 11, 24 18 C17 11, 10 11, 2 16 Z"
      fill={color}
    />
  </svg>
);

export const HeritageAtmosphere: React.FC<HeritageAtmosphereProps> = ({
  variant = 'hero',
  showPalms = true,
}) => {
  const isHero = variant === 'hero';
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Drifting soft clouds */}
      <svg
        className={`absolute top-6 left-[8%] w-52 md:w-72 animate-cloud-slow ${
          isHero ? 'opacity-70' : 'opacity-40'
        }`}
        viewBox="0 0 260 90"
        fill="none"
      >
        <path
          d="M36 74 H216 C236 74 248 62 248 48 C248 34 236 22 220 22 C214 10 198 4 184 8 C174 -4 148 -2 136 12 C122 2 98 6 92 22 C74 18 54 28 52 44 C36 44 22 52 22 62 C22 69 28 74 36 74 Z"
          fill="#FFFFFF"
        />
      </svg>

      <svg
        className={`absolute top-16 right-[4%] w-44 md:w-64 animate-cloud-fast ${
          isHero ? 'opacity-65' : 'opacity-35'
        }`}
        viewBox="0 0 240 80"
        fill="none"
      >
        <path
          d="M28 66 H204 C222 66 232 55 232 42 C232 29 220 18 205 18 C196 5 176 2 162 12 C148 0 120 4 114 20 C96 14 74 24 70 40 C54 38 40 46 38 56 C30 56 24 60 28 66 Z"
          fill="#F0F8FF"
        />
      </svg>

      {isHero && (
        <svg
          className="absolute top-32 left-[42%] w-40 md:w-52 animate-cloud-slow opacity-45"
          viewBox="0 0 220 70"
          fill="none"
        >
          <path
            d="M24 58 H188 C202 58 212 49 212 38 C212 27 202 18 188 18 C178 6 154 4 142 14 C128 4 102 8 98 24 C80 18 60 26 58 40 C42 38 24 44 24 58 Z"
            fill="#FFFFFF"
          />
        </svg>
      )}

      {/* Flying Birds across the sky */}
      <div className="absolute top-12 left-0 animate-bird-1 flex items-center gap-3">
        <FlyingBird size={isHero ? 36 : 24} color={isHero ? '#FFFFFF' : '#1E4E86'} />
        <FlyingBird size={isHero ? 26 : 18} color={isHero ? '#E6F4FF' : '#3B82B8'} className="mt-3" />
      </div>

      <div className="absolute top-24 left-0 animate-bird-2 flex items-center gap-2">
        <FlyingBird size={isHero ? 28 : 20} color={isHero ? '#F2F9FF' : '#2563A6'} />
        <FlyingBird size={isHero ? 20 : 14} color={isHero ? '#FFFFFF' : '#6FB3E0'} className="-mt-2" />
      </div>

      <div className="absolute top-36 left-0 animate-bird-3 flex items-center gap-4">
        <FlyingBird size={isHero ? 24 : 18} color={isHero ? '#FFFFFF' : '#1A4785'} />
      </div>

      {/* Swaying Pokok Kelapa (Coconut Palms) */}
      {showPalms && (
        <>
          <CoconutPalm
            className={`absolute -bottom-6 -left-6 md:left-0 ${
              isHero ? 'w-32 md:w-48 opacity-95' : 'w-24 md:w-32 opacity-70'
            } animate-palm-left`}
          />
          <CoconutPalm
            flip
            className={`absolute -bottom-6 -right-6 md:right-0 ${
              isHero ? 'w-36 md:w-52 opacity-95' : 'w-24 md:w-36 opacity-70'
            } animate-palm-right`}
          />
        </>
      )}
    </div>
  );
};

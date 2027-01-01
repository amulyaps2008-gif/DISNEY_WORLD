import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { Product, ProductEdition } from '../types';

interface ProductVisualProps {
  product: Product;
  edition: ProductEdition;
  className?: string;
}

function EditorialIllustration({
  illustrationKey,
  swatch,
  accent,
}: {
  illustrationKey: NonNullable<Product['illustrationKey']>;
  swatch: string;
  accent: string;
}) {
  if (illustrationKey === 'velvet_debut') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Velvet Evening Debut dress mannequin illustration"
      >
        <defs>
          <radialGradient id="vdGlow" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F2ECE6" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#vdGlow)" />
        {/* Arch frame backdrop */}
        <path
          d="M118 260 V115 C118 68 154 36 200 36 C246 36 282 68 282 115 V260 Z"
          fill={accent}
          opacity="0.55"
        />
        <ellipse cx="200" cy="264" rx="74" ry="8" fill="#231F20" opacity="0.06" />
        {/* Brass mannequin stand */}
        <rect x="197" y="218" width="6" height="38" fill="#B69973" />
        <path d="M170 258 H230 L220 252 H180 Z" fill="#C4A982" />
        <circle cx="200" cy="60" r="6" fill="#C4A982" />
        {/* Neck & bust */}
        <path
          d="M188 66 H212 L214 82 C220 92 222 104 218 118 H182 C178 104 180 92 186 82 Z"
          fill="#EAE0D5"
          stroke="#CFC2B3"
          strokeWidth="1.2"
        />
        {/* Couture gown */}
        <path
          d="M180 92 C188 100 212 100 220 92 L217 128 C217 128 242 192 254 242 C224 250 176 250 146 242 C158 192 183 128 183 128 Z"
          fill={swatch}
        />
        {/* Pleat shadows */}
        <path
          d="M194 130 L176 244 M206 130 L224 244 M200 130 L200 247"
          stroke="#FFFFFF"
          strokeOpacity="0.32"
          strokeWidth="1.8"
        />
        <path
          d="M186 130 L161 243 M214 130 L239 243"
          stroke="#231F20"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        {/* Gold waist belt & bow */}
        <rect x="180" y="124" width="40" height="5" rx="2.5" fill="#C9A86A" />
        <circle cx="200" cy="126.5" r="4" fill="#E3C992" />
        {/* Mini evening clutch beside base */}
        <rect x="262" y="228" width="44" height="24" rx="4" fill={swatch} stroke="#231F20" strokeOpacity="0.15" />
        <path d="M262 230 L284 243 L306 230" fill="none" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.4" />
        <circle cx="284" cy="243" r="2.2" fill="#C9A86A" />
      </svg>
    );
  }

  if (illustrationKey === 'riviera_cabana') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Riviera Cabana Lounge Set illustration"
      >
        <rect width="400" height="300" fill="#F4EFE9" />
        {/* Sunlit wall circle */}
        <circle cx="200" cy="125" r="95" fill="#FFFFFF" opacity="0.72" />
        {/* Floor plane */}
        <rect x="0" y="222" width="400" height="78" fill="#EAE2D8" />
        <ellipse cx="200" cy="246" rx="142" ry="11" fill="#231F20" opacity="0.06" />
        {/* Beechwood cabana frame */}
        <rect x="92" y="96" width="8" height="148" fill="#C6A682" />
        <rect x="300" y="96" width="8" height="148" fill="#C6A682" />
        <rect x="92" y="96" width="216" height="7" fill="#B5936F" />
        {/* Striped awning */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M${86 + i * 28.5} 62 H${114.5 + i * 28.5} L${116 + i * 28.5} 102 C${116 + i * 28.5} 112 ${84 + i * 28.5} 112 ${84 + i * 28.5} 102 Z`}
            fill={i % 2 === 0 ? swatch : '#FFFFFF'}
          />
        ))}
        <path
          d="M86 62 H314 L322 98 H78 Z"
          fill="none"
          stroke="#231F20"
          strokeOpacity="0.08"
          strokeWidth="1.2"
        />
        {/* Slatted chaise lounge */}
        <path d="M130 226 L142 204 H238 L254 226" fill="none" stroke="#B5936F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="136" y="200" width="96" height="14" rx="6" fill={accent} stroke={swatch} strokeOpacity="0.35" />
        <path d="M136 204 L118 168 L130 163 L148 200 Z" fill={accent} stroke={swatch} strokeOpacity="0.35" />
        <rect x="148" y="191" width="24" height="10" rx="5" fill={swatch} transform="rotate(-24 148 191)" />
        {/* Side table & terracotta palm pot */}
        <rect x="260" y="208" width="26" height="4" rx="2" fill="#B5936F" />
        <rect x="271" y="212" width="4" height="28" fill="#B5936F" />
        {/* Glass on table */}
        <rect x="268" y="196" width="10" height="12" rx="1.5" fill="#FFFFFF" stroke="#CFC5B8" />
        <rect x="269.5" y="200" width="7" height="6.5" fill={accent} />
        {/* Potted plant */}
        <path d="M322 222 H346 L342 246 H326 Z" fill="#C48F7C" />
        <path d="M334 222 C326 200 314 190 306 184" stroke="#6B826B" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M334 222 C334 196 336 180 342 166" stroke="#5A725A" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M334 222 C346 202 356 194 366 190" stroke="#7A9179" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Straw sunhat resting on floor */}
        <ellipse cx="114" cy="240" rx="22" ry="6" fill="#E3CCA4" />
        <path d="M102 240 C102 228 126 228 126 240 Z" fill="#D5BA8C" />
        <rect x="102" y="236" width="24" height="3" fill={swatch} />
      </svg>
    );
  }

  if (illustrationKey === 'cinderella_slipper') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Cinderella Glass Slipper Carriage illustration"
      >
        <defs>
          <linearGradient id="cindBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBE0EC" />
            <stop offset="55%" stopColor="#F8F5FB" />
            <stop offset="100%" stopColor="#D8ECFA" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#cindBg)" />
        {/* Soft moonlit halo */}
        <circle cx="200" cy="142" r="96" fill="#FFFFFF" opacity="0.65" />
        <ellipse cx="200" cy="246" rx="120" ry="11" fill="#231F20" opacity="0.06" />
        {/* Decorative golden wheels */}
        <circle cx="122" cy="206" r="36" fill="none" stroke="#C9A86A" strokeWidth="5" />
        <circle cx="122" cy="206" r="6" fill="#C9A86A" />
        <path d="M122 170 V242 M86 206 H158 M97 181 L147 231 M147 181 L97 231" stroke="#C9A86A" strokeWidth="2" opacity="0.8" />
        <circle cx="278" cy="206" r="36" fill="none" stroke="#C9A86A" strokeWidth="5" />
        <circle cx="278" cy="206" r="6" fill="#C9A86A" />
        <path d="M278 170 V242 M242 206 H314 M253 181 L303 231 M303 181 L253 231" stroke="#C9A86A" strokeWidth="2" opacity="0.8" />
        {/* Carriage pumpkin body */}
        <ellipse cx="200" cy="146" rx="74" ry="62" fill={accent} stroke="#C9A86A" strokeWidth="3.5" />
        <ellipse cx="200" cy="146" rx="46" ry="60" fill="none" stroke={swatch} strokeWidth="2.5" opacity="0.65" />
        {/* Arched window */}
        <path d="M174 156 V126 C174 110 226 110 226 126 V156 Z" fill="#FFFFFF" stroke="#C9A86A" strokeWidth="2.5" />
        <path d="M174 126 C188 134 212 134 226 126" fill="none" stroke={swatch} strokeWidth="3" />
        {/* Crown finial */}
        <path d="M184 86 L190 70 L200 79 L210 70 L216 86 Z" fill="#C9A86A" />
        <circle cx="190" cy="68" r="2.5" fill="#FFFFFF" />
        <circle cx="200" cy="76" r="2.5" fill="#FFFFFF" />
        <circle cx="210" cy="68" r="2.5" fill="#FFFFFF" />
        {/* Base scroll bar */}
        <path d="M116 206 Q200 226 284 206" fill="none" stroke="#C9A86A" strokeWidth="4" />
        {/* Tiny glass slipper accent on plinth */}
        <path d="M186 244 C194 244 202 234 214 238 C222 241 224 246 218 248 H186 Z" fill="#FFFFFF" stroke="#9AC6EA" strokeWidth="1.5" />
      </svg>
    );
  }

  if (illustrationKey === 'pooh_honey_bear') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Winnie the Pooh Honey Jar Plush illustration"
      >
        <defs>
          <linearGradient id="poohBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8ECFA" />
            <stop offset="55%" stopColor="#FAF6F2" />
            <stop offset="100%" stopColor="#FBE0EC" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#poohBg)" />
        {/* Plinth */}
        <rect x="78" y="236" width="244" height="30" rx="6" fill="#FFFFFF" stroke="#E8E1DC" />
        <ellipse cx="182" cy="236" rx="66" ry="9" fill="#231F20" opacity="0.06" />
        {/* Round bear ears */}
        <circle cx="144" cy="86" r="18" fill={swatch} />
        <circle cx="220" cy="86" r="18" fill={swatch} />
        <circle cx="144" cy="86" r="9" fill="#E3B359" opacity="0.55" />
        <circle cx="220" cy="86" r="9" fill="#E3B359" opacity="0.55" />
        {/* Bear head */}
        <circle cx="182" cy="122" r="46" fill={swatch} />
        {/* Cozy red shirt body */}
        <path d="M132 214 C132 162 232 162 232 214 V224 H132 Z" fill={accent} />
        {/* Legs */}
        <ellipse cx="154" cy="226" rx="22" ry="16" fill={swatch} />
        <ellipse cx="210" cy="226" rx="22" ry="16" fill={swatch} />
        {/* Arms */}
        <ellipse cx="128" cy="190" rx="14" ry="26" fill={swatch} transform="rotate(24 128 190)" />
        <ellipse cx="236" cy="190" rx="14" ry="26" fill={swatch} transform="rotate(-24 236 190)" />
        {/* Sweet embroidered face */}
        <circle cx="166" cy="116" r="3.6" fill="#231F20" />
        <circle cx="198" cy="116" r="3.6" fill="#231F20" />
        <ellipse cx="182" cy="130" rx="9" ry="6" fill="#3B2E26" />
        <path d="M168 142 Q182 154 196 142" fill="none" stroke="#3B2E26" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="154" cy="130" r="6" fill="#F29DB8" opacity="0.45" />
        <circle cx="210" cy="130" r="6" fill="#F29DB8" opacity="0.45" />
        {/* Honey pot beside bear */}
        <ellipse cx="282" cy="212" rx="30" ry="26" fill="#C98A55" />
        <rect x="256" y="182" width="52" height="12" rx="5" fill="#B57845" />
        {/* Dripping honey */}
        <path
          d="M258 186 Q266 202 272 192 Q280 212 288 192 Q296 204 304 186 Z"
          fill="#F6C851"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      role="img"
      aria-label="Silk Ribbon Shoe and Bag Edit illustration"
    >
      <rect width="400" height="300" fill="#F5F0EB" />
      <rect x="28" y="28" width="344" height="244" fill="none" stroke="#E4DDD4" strokeWidth="1" />
      {/* Round hatbox */}
      <ellipse cx="156" cy="222" rx="76" ry="12" fill="#231F20" opacity="0.06" />
      <rect x="84" y="102" width="144" height="118" rx="6" fill={accent} />
      <path d="M84 102 V116 C84 128 228 128 228 116 V102 Z" fill={swatch} opacity="0.9" />
      <ellipse cx="156" cy="102" rx="72" ry="16" fill="#FFFFFF" stroke={swatch} strokeOpacity="0.25" />
      {/* Vertical ribbon on hatbox */}
      <rect x="148" y="102" width="16" height="118" fill={swatch} />
      <path
        d="M156 102 C136 86 118 92 132 106 C140 112 150 107 156 102 Z"
        fill={swatch}
      />
      <path
        d="M156 102 C176 86 194 92 180 106 C172 112 162 107 156 102 Z"
        fill={swatch}
      />
      <circle cx="156" cy="102" r="5" fill="#FFFFFF" stroke={swatch} strokeWidth="2" />
      {/* Structured mini handbag */}
      <ellipse cx="288" cy="230" rx="52" ry="8" fill="#231F20" opacity="0.07" />
      <path d="M268 152 C268 128 308 128 308 152" fill="none" stroke="#C5A572" strokeWidth="3.5" />
      <path d="M248 156 H328 L334 226 H242 Z" rx="6" fill={swatch} />
      <path d="M248 156 H328 L322 188 H254 Z" fill="#FFFFFF" fillOpacity="0.16" />
      <rect x="281" y="182" width="14" height="10" rx="2" fill="#E3C992" />
      {/* Mary-Jane heels pair */}
      <path
        d="M214 238 C214 222 224 218 232 222 L252 246 C260 250 264 252 264 256 H220 L218 242 H214 Z"
        fill="#231F20"
      />
      <path
        d="M222 232 C228 228 236 232 238 238"
        fill="none"
        stroke="#C5A572"
        strokeWidth="2"
      />
      <rect x="214" y="242" width="5" height="14" fill="#231F20" />
      {/* Pearl accent strand */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <circle
          key={i}
          cx={104 + i * 16}
          cy={246 + Math.sin(i * 0.7) * 6}
          r="5"
          fill="#FFFFFF"
          stroke="#DDD3C8"
        />
      ))}
    </svg>
  );
}

export default function ProductVisual({ product, edition, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover object-center ${className}`}
      />
    );
  }

  if (product.illustrationKey) {
    return (
      <div className={`w-full h-full ${className}`}>
        <EditorialIllustration
          illustrationKey={product.illustrationKey}
          swatch={edition.swatch}
          accent={edition.accent ?? '#F3E7EC'}
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F2EE] to-[#EDE5DF] text-[#231F20] p-6 text-center ${className}`}
    >
      <Sparkles className="w-7 h-7 text-[#D4A3B8] mb-2" strokeWidth={1.5} />
      <span className="font-serif text-lg">{product.name}</span>
      <span className="text-xs text-[#595254] mt-1">{edition.label}</span>
    </div>
  );
}

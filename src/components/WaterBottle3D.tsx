import React, { useState } from 'react';

interface WaterBottle3DProps {
  type: 'bottle_250' | 'bottle_500' | 'bottle_1000' | 'bottle_2000' | 'jar_20000' | 'bulk';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSplash?: boolean;
}

export const WaterBottle3D: React.FC<WaterBottle3DProps> = ({
  type,
  className = '',
  size = 'md',
  showSplash = true,
}) => {
  const [isRotating, setIsRotating] = useState(false);

  // Size constraints for containers
  const heightMap = {
    sm: 'h-32 w-24',
    md: 'h-44 w-32',
    lg: 'h-72 w-52',
    xl: 'h-96 w-64',
  };

  const containerClass = heightMap[size] || heightMap.md;

  const isJar = type === 'jar_20000' || type === 'bulk';

  return (
    <div
      className={`relative flex items-center justify-center ${containerClass} ${className} group cursor-pointer select-none`}
      onMouseEnter={() => setIsRotating(true)}
      onMouseLeave={() => setIsRotating(false)}
    >
      {/* Studio Backlight & Sunburst Halo */}
      <div className="absolute inset-0 bg-gradient-to-t from-sky-500/25 via-cyan-400/20 to-blue-600/30 blur-2xl rounded-full scale-90 group-hover:scale-110 transition-all duration-700 pointer-events-none" />

      {/* Floating Water Splash FX */}
      {showSplash && (
        <>
          {/* Animated Water Splash Ring under Bottle Base */}
          <div className="absolute -bottom-2 w-full h-6 flex items-center justify-center pointer-events-none">
            <div className="w-4/5 h-2 rounded-full bg-cyan-400/20 blur-xs animate-ping opacity-40" />
            <div className="absolute w-2/3 h-2 rounded-full border border-cyan-300/60 shadow-[0_0_12px_#38bdf8]" />
          </div>

          {/* Dynamic Suspended Droplets wrapping around bottle */}
          <div className="absolute inset-0 pointer-events-none overflow-visible">
            <div className="absolute top-1/4 -left-2 w-2 h-2 rounded-full bg-gradient-to-br from-white to-sky-300 shadow-sm animate-bounce" style={{ animationDuration: '2.5s' }} />
            <div className="absolute top-1/2 -right-3 w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-white to-cyan-300 shadow-md animate-pulse" />
            <div className="absolute bottom-1/3 -left-3 w-1.5 h-1.5 rounded-full bg-white opacity-90 animate-bounce" style={{ animationDuration: '1.8s' }} />
            <div className="absolute bottom-1/4 -right-2 w-2 h-2 rounded-full bg-sky-200 opacity-80" />
          </div>
        </>
      )}

      {/* SVG Ultra-Photorealistic 3D Bottle Graphics */}
      <svg
        viewBox={isJar ? "0 0 200 260" : "0 0 160 280"}
        className={`w-full h-full drop-shadow-[0_15px_25px_rgba(2,132,199,0.35)] filter transition-transform duration-500 overflow-visible ${
          isRotating ? 'scale-105 rotate-1' : ''
        }`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* PET Plastic High Gloss Shader */}
          <linearGradient id="petGlassGloss" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.85" />
            <stop offset="12%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.3" />
            <stop offset="82%" stopColor="#38bdf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.9" />
          </linearGradient>

          {/* Ultra Pure Water Liquid Shader */}
          <linearGradient id="pureWaterLiquid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.75" />
            <stop offset="40%" stopColor="#0284c7" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.98" />
          </linearGradient>

          {/* Ocean Blue Textured Screw Cap */}
          <linearGradient id="oceanCap" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="30%" stopColor="#2563eb" />
            <stop offset="70%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>

          {/* Gold Metallic Label Accent */}
          <linearGradient id="goldLabelAccent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Glass Specular Filter */}
          <filter id="ultraGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {isJar ? (
          /* ==================== 20 LITRE HEAVY DUTY JAR ==================== */
          <g>
            {/* Handle */}
            <path
              d="M 148 100 C 178 100, 178 160, 148 160"
              fill="none"
              stroke="url(#petGlassGloss)"
              strokeWidth="14"
              strokeLinecap="round"
            />

            {/* Main Jar Body */}
            <rect
              x="38"
              y="68"
              width="124"
              height="164"
              rx="24"
              fill="url(#petGlassGloss)"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2.5"
            />

            {/* Liquid Fill Level */}
            <path
              d="M 41 98 Q 100 90, 159 98 L 159 216 A 16 16 0 0 1 143 230 L 57 230 A 16 16 0 0 1 41 216 Z"
              fill="url(#pureWaterLiquid)"
            />

            {/* Structural Reinforcement Ribs */}
            <line x1="38" y1="110" x2="162" y2="110" stroke="#0284c7" strokeWidth="3" opacity="0.45" />
            <line x1="38" y1="140" x2="162" y2="140" stroke="#0284c7" strokeWidth="3" opacity="0.45" />
            <line x1="38" y1="170" x2="162" y2="170" stroke="#0284c7" strokeWidth="3" opacity="0.45" />

            {/* Neck & Mouth */}
            <path d="M 75 68 L 75 38 L 125 38 L 125 68 Z" fill="url(#petGlassGloss)" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />

            {/* Heavy Seal Blue Cap */}
            <rect x="68" y="20" width="64" height="20" rx="4" fill="url(#oceanCap)" filter="url(#ultraGlow)" />
            <line x1="70" y1="26" x2="130" y2="26" stroke="#93c5fd" strokeWidth="1.5" />
            <line x1="70" y1="32" x2="130" y2="32" stroke="#1d4ed8" strokeWidth="1.5" />

            {/* Curved Specular Highlights */}
            <path d="M 46 78 Q 42 150 46 215" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.8" fill="none" />
            <path d="M 56 82 Q 52 150 56 205" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.5" fill="none" />

            {/* Premium Brand Label */}
            <g filter="drop-shadow(0 6px 12px rgba(0,0,0,0.25))">
              <rect x="50" y="112" width="100" height="56" rx="8" fill="#ffffff" stroke="rgba(2,132,199,0.25)" strokeWidth="1" />
              
              {/* Drop Logo Icon */}
              <path d="M 100 118 C 96 123, 93 125, 93 128 C 93 132, 96 134, 100 134 C 104 134, 107 132, 107 128 C 107 125, 104 123, 100 118 Z" fill="#0284c7" />
              
              <text x="100" y="142" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">
                AQUAPURE
              </text>
              <text x="100" y="149" textAnchor="middle" fill="#0369a1" fontSize="4.8" fontWeight="800" letterSpacing="0.8">
                NATURAL SPRING WATER
              </text>
              <rect x="64" y="152" width="72" height="11" rx="2.5" fill="url(#oceanCap)" />
              <text x="100" y="160" textAnchor="middle" fill="#ffffff" fontSize="6" fontWeight="900">
                20 LITRE CAN / JAR
              </text>
            </g>

            {/* Condensation Droplets */}
            <circle cx="56" cy="88" r="2.5" fill="#ffffff" opacity="0.95" />
            <circle cx="148" cy="120" r="2" fill="#ffffff" opacity="0.85" />
            <circle cx="142" cy="185" r="3" fill="#ffffff" opacity="0.9" />
            <circle cx="62" cy="200" r="2" fill="#ffffff" opacity="0.8" />
          </g>
        ) : (
          /* ==================== STANDARD WATER BOTTLE (1L, 500ml, 2L, 250ml) ==================== */
          <g>
            {/* Outer Ribbed Glass Bottle Silhouette */}
            <path
              d="M 68 26
                 L 92 26
                 L 92 42
                 C 92 56, 120 70, 124 94
                 L 124 238
                 C 124 252, 112 258, 95 258
                 L 65 258
                 C 48 258, 36 252, 36 238
                 L 36 94
                 C 40 70, 68 56, 68 42
                 Z"
              fill="url(#petGlassGloss)"
              stroke="rgba(255,255,255,0.95)"
              strokeWidth="2.2"
            />

            {/* Internal Crystal Water Level */}
            <path
              d="M 38 98
                 Q 80 92, 122 98
                 L 122 235
                 C 122 248, 112 255, 95 255
                 L 65 255
                 C 48 255, 38 248, 38 235
                 Z"
              fill="url(#pureWaterLiquid)"
            />

            {/* Ergonomic Ribbed Waves */}
            <path d="M 36 112 Q 80 118, 124 112" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" fill="none" />
            <path d="M 36 128 Q 80 134, 124 128" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" fill="none" />
            <path d="M 36 188 Q 80 194, 124 188" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" fill="none" />
            <path d="M 36 204 Q 80 210, 124 204" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" fill="none" />

            {/* Ocean Blue Screw Cap with Grip Ribs */}
            <rect x="63" y="10" width="34" height="18" rx="3" fill="url(#oceanCap)" stroke="#93c5fd" strokeWidth="1.2" />
            <line x1="65" y1="15" x2="95" y2="15" stroke="#dbeafe" strokeWidth="1" />
            <line x1="65" y1="19" x2="95" y2="19" stroke="#1e40af" strokeWidth="1" />
            <line x1="65" y1="23" x2="95" y2="23" stroke="#60a5fa" strokeWidth="1" />

            {/* Brand Label matching realistic reference style */}
            <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.25))">
              <rect x="40" y="132" width="80" height="50" rx="6" fill="#ffffff" stroke="rgba(2,132,199,0.2)" strokeWidth="1" />
              
              {/* Gold Ribbon Accent */}
              <rect x="40" y="132" width="80" height="3" fill="url(#goldLabelAccent)" />

              {/* Water Drop Logo */}
              <path d="M 80 137 C 76 142, 73 144, 73 147 C 73 151, 76 153, 80 153 C 84 153, 87 151, 87 147 C 87 144, 84 142, 80 137 Z" fill="#0284c7" />
              
              <text x="80" y="161" textAnchor="middle" fill="#0284c7" fontSize="10.5" fontWeight="900" fontFamily="sans-serif">
                AQUAPURE
              </text>
              <text x="80" y="168" textAnchor="middle" fill="#0369a1" fontSize="4.2" fontWeight="800" letterSpacing="0.8">
                ULTRA-PURIFIED WATER
              </text>
              <rect x="48" y="171" width="64" height="8" rx="2" fill="#0284c7" />
              <text x="80" y="177" textAnchor="middle" fill="#ffffff" fontSize="4" fontWeight="900">
                {type === 'bottle_1000'
                  ? 'PACKAGED WATER • 1 LITRE'
                  : type === 'bottle_500'
                  ? '500 ML COMPACT BOTTLE'
                  : type === 'bottle_2000'
                  ? '2 LITRE FAMILY PACK'
                  : '250 ML MINI BOTTLE'}
              </text>
            </g>

            {/* Specular White Highlights */}
            <path d="M 43 56 L 43 244" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.8" />
            <path d="M 50 62 L 50 234" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />

            {/* Fresh Condensation Water Droplets */}
            <circle cx="56" cy="80" r="2" fill="#ffffff" opacity="0.9" />
            <circle cx="112" cy="105" r="1.8" fill="#ffffff" opacity="0.85" />
            <circle cx="45" cy="165" r="2.8" fill="#ffffff" opacity="0.9" />
            <circle cx="115" cy="205" r="2.2" fill="#ffffff" opacity="0.9" />
            <circle cx="52" cy="225" r="1.5" fill="#ffffff" opacity="0.7" />
          </g>
        )}
      </svg>
    </div>
  );
};


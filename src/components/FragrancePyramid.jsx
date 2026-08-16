// The signature visual device for the site: a fragrance pyramid,
// the actual structure perfumers use to describe how a scent unfolds
// (top / heart / base notes). Reused at different scales across the
// page instead of a generic decorative shape.

export default function FragrancePyramid({ tone = 'dark', className = '' }) {
  const stroke = tone === 'dark' ? '#F1E9D8' : '#17140F';
  const fill = tone === 'dark' ? 'rgba(241,233,216,0.06)' : 'rgba(23,20,15,0.04)';
  const accent = '#A9812F';

  return (
    <svg
      viewBox="0 0 360 260"
      className={className}
      role="img"
      aria-labelledby="pyramidTitle"
      style={{ width: '100%', height: 'auto', overflow: 'visible' }}
    >
      <title id="pyramidTitle">Fragrance pyramid: top, heart and base notes</title>

      {/* base */}
      <path d="M20 230 L340 230 L280 160 L80 160 Z" fill={fill} stroke={stroke} strokeWidth="1" />
      {/* heart */}
      <path d="M80 158 L280 158 L235 95 L125 95 Z" fill={fill} stroke={stroke} strokeWidth="1" />
      {/* top */}
      <path d="M125 93 L235 93 L180 25 Z" fill={fill} stroke={stroke} strokeWidth="1" />

      <line x1="180" y1="25" x2="180" y2="230" stroke={accent} strokeWidth="1" strokeDasharray="2 4" opacity="0.6" />

      <text x="188" y="55" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.5" fill={accent}>
        TOP
      </text>
      <text x="245" y="128" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.5" fill={accent}>
        HEART
      </text>
      <text x="290" y="198" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.5" fill={accent}>
        BASE
      </text>
    </svg>
  );
}

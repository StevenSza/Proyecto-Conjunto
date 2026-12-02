// Ilustraciones del escritorio del expediente: piezas del estuche vacío de la espada, la lupa,
// la libreta con notas del caso, la pluma, la bocallave y el tirador del cajón.
// Dibujadas en SVG con degradados suaves, en la misma paleta cálida de la página.

// ---------- Estuche de la espada (piezas para la mesa en 3D) ----------
// Fondo de terciopelo visto desde arriba, con el hueco del sable: está vacío
export function Terciopelo() {
  const hoja = "M98 86 L270 81 Q 370 76 422 58 Q 374 89 270 95 L98 98 Z";
  return (
    <svg viewBox="0 0 456 176" preserveAspectRatio="none" role="img" aria-label="Estuche de la espada, vacío">
      <defs>
        <radialGradient id="ter-fondo" cx="45%" cy="40%" r="75%">
          <stop offset="0" stopColor="#a8282e" /><stop offset=".65" stopColor="#6c1418" /><stop offset="1" stopColor="#3b070a" />
        </radialGradient>
        <filter id="ter-hundido" x="-5%" y="-30%" width="110%" height="160%">
          <feOffset dx="0" dy="3" /><feGaussianBlur stdDeviation="2.5" result="s" />
          <feComposite in="SourceGraphic" in2="s" operator="over" />
        </filter>
      </defs>
      <rect width="456" height="176" fill="url(#ter-fondo)" />
      {[44, 132].map((y) => <path key={y} d={`M0 ${y} q 114 -8 228 0 t 228 0`} stroke="#2a0406" strokeOpacity=".22" strokeWidth="3" fill="none" />)}
      <g filter="url(#ter-hundido)">
        <path d={hoja} fill="#220305" />
        <rect x="84" y="60" width="12" height="62" rx="5" fill="#220305" />
        <path d="M90 66 Q 66 40 48 66 Q 34 92 52 110" stroke="#220305" strokeWidth="9" fill="none" strokeLinecap="round" />
        <rect x="44" y="80" width="44" height="20" rx="9" fill="#220305" />
        <circle cx="38" cy="90" r="13" fill="#220305" />
      </g>
      <path d={hoja} fill="none" stroke="#d65a5f" strokeOpacity=".4" strokeWidth="1.5" transform="translate(0 2)" />
    </svg>
  );
}

// Cara interior de la tapa: marco de madera y terciopelo capitoné con botones
export function TapaAcolchada() {
  const cols = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg viewBox="0 0 480 200" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="tapa-madera" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a3820" /><stop offset="1" stopColor="#3a2314" />
        </linearGradient>
        <radialGradient id="tapa-terciopelo" cx="50%" cy="85%" r="90%">
          <stop offset="0" stopColor="#9a2328" /><stop offset=".7" stopColor="#62111a" /><stop offset="1" stopColor="#3a070b" />
        </radialGradient>
        <clipPath id="tapa-dentro"><rect x="16" y="16" width="448" height="168" rx="4" /></clipPath>
      </defs>
      <rect width="480" height="200" rx="8" fill="url(#tapa-madera)" />
      <rect x="16" y="16" width="448" height="168" rx="4" fill="url(#tapa-terciopelo)" />
      <g clipPath="url(#tapa-dentro)" stroke="#2a0406" strokeOpacity=".5" strokeWidth="2">
        {cols.map((k) => <line key={`a${k}`} x1={-80 + k * 80} y1="16" x2={-80 + k * 80 + 168} y2="184" />)}
        {cols.map((k) => <line key={`b${k}`} x1={-80 + k * 80 + 168} y1="16" x2={-80 + k * 80} y2="184" />)}
      </g>
      {cols.flatMap((k) => [58, 142].map((y) => {
        const x = -80 + k * 80 + (y === 58 ? 42 : 126);
        return x > 24 && x < 456 ? <circle key={`${k}${y}`} cx={x} cy={y} r="4" fill="#d1a24d" stroke="#5a3f15" strokeWidth="1" /> : null;
      }))}
      {cols.flatMap((k) => {
        const x = -80 + k * 80 + 84;
        return x > 24 && x < 456 ? [<circle key={`c${k}`} cx={x} cy="100" r="4" fill="#d1a24d" stroke="#5a3f15" strokeWidth="1" />] : [];
      })}
      {[110, 340].map((x) => <rect key={x} x={x} y="186" width="30" height="14" rx="3" fill="#c9a250" />)}
    </svg>
  );
}

// Etiqueta de evidencia, acostada sobre la mesa, con su cuerda
export function Etiqueta() {
  return (
    <svg viewBox="0 0 150 60" aria-hidden="true">
      <path d="M0 18 C 14 10 26 30 40 26" stroke="#e9dcc0" strokeWidth="1.6" fill="none" />
      <g transform="translate(36 4)">
        <path d="M0 8 L14 0 H112 V52 H14 L0 44 Z" fill="#ead7ad" stroke="#b89b6a" strokeWidth="1" />
        <circle cx="12" cy="26" r="4" fill="#4a2d1a" />
        <text x="66" y="20" textAnchor="middle" fontFamily="'Special Elite', monospace" fontSize="10" fill="#6a1418" letterSpacing="1.5">EVIDENCIA</text>
        <text x="66" y="41" textAnchor="middle" fontFamily="'Special Elite', monospace" fontSize="17" fill="#2b241c">VACÍO</text>
      </g>
    </svg>
  );
}

// ---------- Lupa ----------
export function Lupa() {
  return (
    <svg className="lupa" viewBox="0 0 170 170" aria-hidden="true">
      <defs>
        <linearGradient id="lupa-aro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc9c" /><stop offset=".5" stopColor="#b8913f" /><stop offset="1" stopColor="#6f521f" />
        </linearGradient>
        <radialGradient id="lupa-vidrio" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#f4fbff" stopOpacity=".42" /><stop offset=".6" stopColor="#b8d6df" stopOpacity=".16" /><stop offset="1" stopColor="#6b8f99" stopOpacity=".28" />
        </radialGradient>
        <linearGradient id="lupa-mango" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2a160b" /><stop offset=".45" stopColor="#6b3f22" /><stop offset="1" stopColor="#2a160b" />
        </linearGradient>
      </defs>
      <g transform="rotate(45 112 112)">
        <rect x="104" y="100" width="18" height="16" rx="3" fill="url(#lupa-aro)" />
        <rect x="102" y="114" width="22" height="50" rx="10" fill="url(#lupa-mango)" />
        {[126, 138, 150].map((y) => <rect key={y} x="102" y={y} width="22" height="2.5" fill="#1a0d05" opacity=".5" />)}
      </g>
      <circle cx="66" cy="66" r="50" fill="url(#lupa-vidrio)" />
      <circle cx="66" cy="66" r="50" fill="none" stroke="url(#lupa-aro)" strokeWidth="9" />
      <circle cx="66" cy="66" r="45" fill="none" stroke="#4a3412" strokeOpacity=".5" strokeWidth="1.5" />
      <path d="M36 50 Q 46 32 66 28" stroke="#fff" strokeOpacity=".7" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M90 92 Q 96 84 98 76" stroke="#fff" strokeOpacity=".35" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// ---------- Libreta con notas del caso ----------
export function Libreta() {
  const lineas = ["Caso: la espada", "de Bolívar.", "Último lugar: almacén", "del Museo Nacional.", "Se fue la luz.", "¿Quién tenía la llave?"];
  return (
    <svg className="libreta" viewBox="0 0 230 280" role="img" aria-label="Libreta con notas del caso">
      <defs>
        <linearGradient id="lib-hoja" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e8cf" /><stop offset="1" stopColor="#e3d3ae" />
        </linearGradient>
      </defs>
      <rect x="14" y="16" width="206" height="256" rx="6" fill="#2d3a33" />
      <rect x="20" y="20" width="200" height="248" rx="4" fill="url(#lib-hoja)" />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1="34" y1={70 + i * 18} x2="208" y2={70 + i * 18} stroke="#9fb4c4" strokeOpacity=".55" strokeWidth="1" />)}
      <line x1="48" y1="22" x2="48" y2="266" stroke="#c9353a" strokeOpacity=".5" strokeWidth="1.2" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <circle cx={36 + i * 21} cy="20" r="5" fill="#2b241c" opacity=".25" />
          <path d={`M${36 + i * 21} 26 v-16 a5 5 0 0 1 5 -5`} stroke="#8a8378" strokeWidth="2.2" fill="none" />
        </g>
      ))}
      {lineas.map((l, i) => (
        <text key={i} x="56" y={65 + i * 32} fontFamily="Caveat, 'Segoe Print', cursive" fontSize="18" fill={i === 5 ? "#8e1418" : "#22303f"} transform={`rotate(${i % 2 ? -0.8 : 0.5} 56 ${65 + i * 32})`}>
          {l}
        </text>
      ))}
      <path d="M56 232 q 60 -7 130 0" stroke="#8e1418" strokeWidth="2" fill="none" />
    </svg>
  );
}

// ---------- Pluma ----------
export function Pluma() {
  return (
    <svg className="pluma" viewBox="0 0 260 40" aria-hidden="true">
      <defs>
        <linearGradient id="pluma-cuerpo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b1316" /><stop offset=".45" stopColor="#7a1f25" /><stop offset="1" stopColor="#2a0b0d" />
        </linearGradient>
      </defs>
      <path d="M18 20 L44 12 H200 a8 8 0 0 1 0 16 H44 Z" fill="url(#pluma-cuerpo)" />
      <rect x="150" y="10" width="8" height="20" fill="#d6b25e" />
      <rect x="196" y="9" width="4" height="22" fill="#d6b25e" />
      <path d="M200 13 h40 a4 4 0 0 1 0 6 h-40" fill="#d6b25e" />
      <path d="M18 20 L4 20 L18 16 Z" fill="#c9a75a" />
    </svg>
  );
}

// ---------- Bocallave de bronce ----------
export function Bocallave() {
  return (
    <svg className="bocallave" viewBox="0 0 40 60" aria-hidden="true">
      <defs>
        <linearGradient id="boca-bronce" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1d793" /><stop offset=".55" stopColor="#b8913f" /><stop offset="1" stopColor="#6f521f" />
        </linearGradient>
      </defs>
      <path d="M20 2 C 34 2 38 14 38 22 C 38 34 30 40 30 58 H10 C 10 40 2 34 2 22 C 2 14 6 2 20 2 Z" fill="url(#boca-bronce)" />
      <circle cx="20" cy="22" r="5.5" fill="#1a0d05" />
      <path d="M17 25 L15 40 H25 L23 25 Z" fill="#1a0d05" />
      <circle cx="20" cy="8" r="1.6" fill="#6f521f" /><circle cx="20" cy="52" r="1.6" fill="#6f521f" />
    </svg>
  );
}

// ---------- Tirador de concha ----------
export function Tirador() {
  return (
    <svg className="tirador-concha" viewBox="0 0 140 44" aria-hidden="true">
      <defs>
        <linearGradient id="tir-bronce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e2a6" /><stop offset=".45" stopColor="#c19a48" /><stop offset="1" stopColor="#6f521f" />
        </linearGradient>
      </defs>
      <path d="M8 6 H132 Q 136 6 134 12 Q 122 40 70 40 Q 18 40 6 12 Q 4 6 8 6 Z" fill="url(#tir-bronce)" />
      <path d="M24 10 H116 Q 104 30 70 30 Q 36 30 24 10 Z" fill="#2a170b" opacity=".75" />
      <circle cx="14" cy="10" r="2.4" fill="#6f521f" /><circle cx="126" cy="10" r="2.4" fill="#6f521f" />
    </svg>
  );
}

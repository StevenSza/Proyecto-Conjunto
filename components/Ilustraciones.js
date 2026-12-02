// Ilustraciones del escritorio del expediente: el estuche vacío de la espada, la lupa,
// la libreta con notas del caso, la pluma, la bocallave y el tirador del cajón.
// Dibujadas en SVG con degradados suaves, en la misma paleta cálida de la página.

// ---------- Estuche de la espada, abierto y vacío ----------
export function Estuche() {
  // hueco con la forma del sable: hoja curva, travesaño, guardamano, mango y pomo
  const hueco = "M128 196 L300 191 Q 400 186 452 168 Q 404 199 300 205 L128 208 Z";
  return (
    <svg className="estuche" viewBox="0 0 540 330" role="img" aria-label="Estuche de la espada, abierto y vacío">
      <defs>
        <linearGradient id="est-madera" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a4429" /><stop offset=".55" stopColor="#4a2d1a" /><stop offset="1" stopColor="#2f1b0f" />
        </linearGradient>
        <linearGradient id="est-tapa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2314" /><stop offset="1" stopColor="#5a3820" />
        </linearGradient>
        <radialGradient id="est-terciopelo" cx="50%" cy="40%" r="75%">
          <stop offset="0" stopColor="#9e2429" /><stop offset=".7" stopColor="#6a1317" /><stop offset="1" stopColor="#430a0d" />
        </radialGradient>
        <radialGradient id="est-terciopelo-tapa" cx="50%" cy="80%" r="80%">
          <stop offset="0" stopColor="#8a1d22" /><stop offset="1" stopColor="#4a0b0e" />
        </radialGradient>
        <linearGradient id="est-bronce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1d793" /><stop offset=".5" stopColor="#b8913f" /><stop offset="1" stopColor="#7d5d24" />
        </linearGradient>
        <filter id="est-hundido" x="-5%" y="-30%" width="110%" height="160%">
          <feOffset dx="0" dy="3" /><feGaussianBlur stdDeviation="2.5" result="s" />
          <feComposite in="SourceGraphic" in2="s" operator="over" />
        </filter>
      </defs>

      {/* tapa abierta, acolchada */}
      <path d="M44 22 H496 L474 118 H66 Z" fill="url(#est-tapa)" />
      <path d="M60 34 H480 L462 110 H78 Z" fill="url(#est-terciopelo-tapa)" />
      {[0.2, 0.4, 0.6, 0.8].map((t) => (
        <line key={t} x1={60 + 420 * t} y1="34" x2={78 + 384 * t} y2="110" stroke="#3a0709" strokeOpacity=".45" strokeWidth="1.2" />
      ))}
      <line x1="69" y1="72" x2="471" y2="72" stroke="#3a0709" strokeOpacity=".45" strokeWidth="1.2" />
      {[0.2, 0.4, 0.6, 0.8].flatMap((t) => [53, 91].map((y) => (
        <circle key={`${t}${y}`} cx={69 + 402 * t} cy={y} r="2.2" fill="#c79a45" />
      )))}

      {/* caja */}
      <rect x="22" y="118" width="496" height="190" rx="12" fill="url(#est-madera)" />
      {[150, 190, 236, 276].map((y) => (
        <path key={y} d={`M30 ${y} q 120 -6 240 0 t 240 0`} stroke="#000" strokeOpacity=".12" strokeWidth="2" fill="none" />
      ))}
      <rect x="40" y="134" width="460" height="158" rx="6" fill="url(#est-terciopelo)" />
      <rect x="40" y="134" width="460" height="158" rx="6" fill="none" stroke="#2a0507" strokeOpacity=".6" strokeWidth="6" />

      {/* el hueco de la espada: está vacío */}
      <g filter="url(#est-hundido)">
        <path d={hueco} fill="#2a0406" />
        <rect x="114" y="170" width="12" height="62" rx="5" fill="#2a0406" />
        <path d="M120 176 Q 96 150 78 176 Q 64 202 82 220" stroke="#2a0406" strokeWidth="9" fill="none" strokeLinecap="round" />
        <rect x="74" y="190" width="44" height="20" rx="9" fill="#2a0406" />
        <circle cx="68" cy="200" r="13" fill="#2a0406" />
      </g>
      <path d={hueco} fill="none" stroke="#c94a4f" strokeOpacity=".35" strokeWidth="1.5" transform="translate(0 2)" />

      {/* bisagras, esquineros y cierre de bronce */}
      {[150, 370].map((x) => <rect key={x} x={x} y="108" width="34" height="16" rx="3" fill="url(#est-bronce)" />)}
      {[[22, 118, 0], [518, 118, 90], [518, 308, 180], [22, 308, 270]].map(([x, y, r]) => (
        <path key={`${x}${y}`} d="M0 0 h24 a4 4 0 0 1 -4 4 h-16 v16 a4 4 0 0 1 -4 4 z" fill="url(#est-bronce)" transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
      <rect x="254" y="294" width="32" height="22" rx="4" fill="url(#est-bronce)" />
      <circle cx="270" cy="305" r="3" fill="#5a3f15" />

      {/* etiqueta de evidencia atada al cierre */}
      <path d="M270 306 C 300 320 330 312 352 300" stroke="#e9dcc0" strokeWidth="1.6" fill="none" />
      <g transform="translate(350 276) rotate(-9)">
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

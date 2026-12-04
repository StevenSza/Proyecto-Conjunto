// Una carta del expediente: papel viejo rasgado, cinta, sello rojo con la espada,
// sello del museo, "Razón de ser", las preguntas en rojo y la marca CONFIDENTIAL.
// Mismo estilo que las cartas que diseñó el equipo (ej. la del Museo del Oro).

// Borde rasgado: polígono con pequeños dientes, siempre igual para la misma semilla
function bordeRasgado(semilla, dientes = 34, hondo = 1.6) {
  let s = semilla * 9301 + 49297;
  const azar = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const pts = [];
  for (let i = 0; i <= dientes; i++) pts.push([(100 * i) / dientes, azar() * hondo]);
  for (let i = 0; i <= dientes; i++) pts.push([100 - azar() * hondo, (100 * i) / dientes]);
  for (let i = dientes; i >= 0; i--) pts.push([(100 * i) / dientes, 100 - azar() * hondo]);
  for (let i = dientes; i >= 0; i--) pts.push([azar() * hondo, (100 * i) / dientes]);
  return `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")})`;
}

// Mezcla un color hexadecimal con blanco (t = 0 → igual, 1 → blanco)
function aclarar(hex, t) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * t));
  return `rgb(${c.join(",")})`;
}

// Sello de lacre con la espada (el color del lacre cambia según el sobre)
export function Sello({ tam = 86, color = "#a3191f" }) {
  const puntos = Array.from({ length: 28 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 28, r = i % 2 ? 46 : 50;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg className="sello" width={tam} height={tam} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={puntos} fill={color} />
      <circle cx="50" cy="50" r="34" fill="none" stroke={aclarar(color, 0.55)} strokeWidth="2.2" />
      <circle cx="50" cy="50" r="29" fill={aclarar(color, 0.1)} />
      {/* espada en diagonal */}
      <line x1="36" y1="64" x2="66" y2="34" stroke="#fbeee6" strokeWidth="4" strokeLinecap="round" />
      <line x1="38" y1="54" x2="46" y2="62" stroke="#fbeee6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="33" cy="67" r="3.6" fill="#fbeee6" />
    </svg>
  );
}

// Un párrafo de la carta: texto normal, o { titulo }, { cita } o { nota }
function Parrafo({ p }) {
  if (typeof p === "string") return <p>{p}</p>;
  if (p.titulo) return <p className="t-titulo">{p.titulo}</p>;
  if (p.cita) return <p className="t-cita">{p.cita}</p>;
  return <p className="t-nota">{p.nota}</p>;
}
const plano = (p) => (typeof p === "string" ? p : p.titulo || p.cita || p.nota || "");
const enMuseo = (m) => (m.art ? `en ${m.art} ${m.museo}` : `en ${m.museo}`);

export default function Carta({ m, n, semilla = 1, grande = false }) {
  const c = m.carta;
  // los textos largos (más de unos 380 caracteres) usan letra un poco más pequeña
  const larga = (c?.razon || []).map(plano).join(" ").length > 380;
  const letra = { mano: "manuscrita", maquina: "maquina" }[c?.letra] || "";
  const clases = ["carta", letra, larga ? "larga" : ""].filter(Boolean).join(" ");
  const remitente = c?.de || m.museo;
  const remitenteLema = c?.de ? c.deLema : m.lema;
  return (
    <div className={`carta-sombra ${grande ? "grande" : ""}`}>
      <article className={clases} style={{ clipPath: bordeRasgado(semilla) }} aria-label={`Carta: ${m.museo}`}>
        <svg className="carta-grietas" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
          {[22, 31, 47, 63, 74].map((x, i) => (
            <path key={x} d={`M${x} 0 q ${i % 2 ? 1.5 : -1.5} 8 0 14 t ${i % 2 ? -1 : 1} 14`} />
          ))}
        </svg>
        <span className="cinta arriba" aria-hidden="true" />
        <span className="cinta abajo" aria-hidden="true" />

        <header className="carta-cabeza">
          <Sello tam={grande ? 96 : 64} />
          <div className="sello-museo">
            <b>{remitente}</b>
            {remitenteLema && <span>{remitenteLema}</span>}
          </div>
          <h3 className="carta-razon">{c?.numero && <small>Carta {c.numero}</small>}{c?.titulo || "Razón de ser"}</h3>
        </header>
        {(c?.para || c?.fecha) && (
          <p className="carta-meta">
            {c.para ? <span>Para: {c.para}</span> : <span />}
            {c.fecha && <span>{c.fecha}</span>}
          </p>
        )}
        {c?.subtitulo && <p className="carta-subtitulo">{c.subtitulo}</p>}

        {c?.imagen ? (
          <img className="carta-imagen" src={c.imagen} alt={`Carta del ${m.museo}`} />
        ) : (
          <>
            <div className="carta-texto">
              {c.razon.map((p, i) => <Parrafo key={i} p={p} />)}
            </div>
            {c.preguntas?.length > 0 && (
              <div className="carta-preguntas">
                {c.preguntas.map((q, i) => <p key={i}>{q}</p>)}
              </div>
            )}
            {c.firma && <p className="carta-firma">{c.firma}</p>}
            {m.link !== undefined && <p className="carta-sigue">Continúa la historia {enMuseo(m)}</p>}
          </>
        )}
        <span className="confidencial">Confidential</span>
        <span className="carta-num">N.º {String(n).padStart(2, "0")}</span>
      </article>
    </div>
  );
}

// ---------- Sobres ----------
// Todas las cartas llegan en un sobre cerrado con lacre. Cada sobre varía un poco:
// color del papel, forma de la solapa, color del lacre y cómo va cerrado.
const ESTILOS = [
  { papel: ["#dcb87e", "#a98450"], dentro: "#6e5232", lacre: "#a3191f", solapa: "pico", cierre: "cordon" },
  { papel: ["#f1e6cc", "#d3c09a"], dentro: "#8a7a5c", lacre: "#1f5a3a", solapa: "redonda", cierre: "bramante" },
  { papel: ["#e2e6e7", "#b9c2c6"], dentro: "#6d7a82", lacre: "#1d3a6b", solapa: "pico", cierre: "aereo", estampilla: true },
  { papel: ["#ead193", "#c2a258"], dentro: "#7d6630", lacre: "#2a2420", solapa: "recta", cierre: "cordon" },
  { papel: ["#b98f60", "#86623c"], dentro: "#4a3420", lacre: "#b8862a", solapa: "pico", cierre: "bramante", claro: true },
  { papel: ["#e6cbb9", "#c09b87"], dentro: "#7a5a4c", lacre: "#6d1430", solapa: "redonda", cierre: "ninguno", estampilla: true },
  { papel: ["#d3d8bb", "#a5ac88"], dentro: "#5d6448", lacre: "#a3191f", solapa: "recta", cierre: "ninguno", estampilla: true },
];
const BOCA = { pico: 54, redonda: 50, recta: 34 }; // hasta dónde baja la solapa (% del alto)

// estado: "cerrado" | "abriendo" (se rompe el sello y sale la carta) | "abierto" (la carta asoma)
export function Sobre({ m, n, estado = "cerrado", children }) {
  const e = ESTILOS[(n - 1) % ESTILOS.length];
  const boca = BOCA[e.solapa];
  const llego = Boolean(m.carta);
  return (
    <div
      className={`sobre ${estado} solapa-${e.solapa} ${e.claro ? "tinta-clara" : ""}`}
      style={{ "--papel1": e.papel[0], "--papel2": e.papel[1], "--dentro": e.dentro, "--boca": `${boca}%` }}
      aria-label={llego ? `Sobre del ${m.museo}` : `Sobre del ${m.museo}: la carta aún no llega`}
    >
      <span className="sobre-fondo" aria-hidden="true" />
      {children && <div className="sobre-carta">{children}</div>}
      <span className="sobre-bolsillo" aria-hidden="true">
        <svg viewBox="0 0 100 74" preserveAspectRatio="none">
          <path d="M0 74 L50 46 L100 74" /><path d="M0 0 L47 42 M100 0 L53 42" />
        </svg>
      </span>
      <span className="sobre-rotulo">
        <b>{m.museo}</b>
        <small>{llego ? `De: ${m.carta.de || "el expediente"}` : "Aún no llega"}</small>
      </span>
      {e.estampilla && (
        <span className="estampilla" aria-hidden="true">
          <svg viewBox="0 0 40 48"><rect x="4" y="4" width="32" height="40" fill="#f3ead6" /><rect x="7" y="7" width="26" height="28" fill={e.lacre} opacity=".85" />
            <line x1="12" y1="30" x2="28" y2="12" stroke="#f3ead6" strokeWidth="2.4" strokeLinecap="round" /><line x1="13" y1="24" x2="18" y2="29" stroke="#f3ead6" strokeWidth="2" strokeLinecap="round" />
            <text x="20" y="41.5" textAnchor="middle" fontSize="5" fontFamily="'Special Elite', monospace" fill="#3a2414">CORREO</text></svg>
        </span>
      )}
      <span className="sobre-solapa" aria-hidden="true">
        <span className="cara fuera">
          <span className="matasellos">{llego ? <>Recibida<br />expediente</> : <>Esperando<br />carta</>}</span>
        </span>
        <span className="cara dentro" />
      </span>
      {e.cierre === "cordon" && (
        <svg className="sobre-cierre" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true">
          <path d="M86 14 C 80 22 80 30 86 34 C 92 38 94 28 86 26 C 78 24 78 10 86 14" fill="none" stroke="#efe2c4" strokeWidth=".8" />
          <circle cx="86" cy="14" r="3" fill="#6b4a2a" stroke="#3a2414" strokeWidth=".5" />
          <circle cx="86" cy="34" r="3" fill="#6b4a2a" stroke="#3a2414" strokeWidth=".5" />
        </svg>
      )}
      {e.cierre === "bramante" && (
        <svg className="sobre-cierre" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1={boca * 0.74} x2="100" y2={boca * 0.74 + 1} stroke="#d9c49a" strokeWidth=".9" />
          <line x1="49.5" y1="0" x2="50.5" y2="74" stroke="#d9c49a" strokeWidth=".9" />
        </svg>
      )}
      {e.cierre === "aereo" && <span className="sobre-aereo" aria-hidden="true" />}
      <span className="sobre-sello" aria-hidden="true">
        <span className="sello-mitad izq"><Sello color={e.lacre} /></span>
        <span className="sello-mitad der"><Sello color={e.lacre} /></span>
      </span>
      <span className="sobre-num">N.º {String(n).padStart(2, "0")}</span>
    </div>
  );
}

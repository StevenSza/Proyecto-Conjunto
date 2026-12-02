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

// Sello de lacre con la espada
export function Sello({ tam = 86 }) {
  const puntos = Array.from({ length: 28 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 28, r = i % 2 ? 46 : 50;
    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg className="sello" width={tam} height={tam} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={puntos} fill="#a3191f" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#e8a99a" strokeWidth="2.2" />
      <circle cx="50" cy="50" r="29" fill="#b3232a" />
      {/* espada en diagonal */}
      <line x1="36" y1="64" x2="66" y2="34" stroke="#fbeee6" strokeWidth="4" strokeLinecap="round" />
      <line x1="38" y1="54" x2="46" y2="62" stroke="#fbeee6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="33" cy="67" r="3.6" fill="#fbeee6" />
    </svg>
  );
}

export default function Carta({ m, n, semilla = 1, grande = false }) {
  const c = m.carta;
  // los textos largos (más de unos 380 caracteres) usan letra un poco más pequeña
  const larga = (c?.razon || []).join(" ").length > 380;
  const clases = ["carta", c?.letra === "mano" ? "manuscrita" : "", larga ? "larga" : ""].filter(Boolean).join(" ");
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
            <b>{m.museo}</b>
            {m.lema && <span>{m.lema}</span>}
          </div>
          <h3 className="carta-razon">{c?.titulo || "Razón de ser"}</h3>
        </header>

        {c?.imagen ? (
          <img className="carta-imagen" src={c.imagen} alt={`Carta del ${m.museo}`} />
        ) : (
          <>
            <div className="carta-texto">
              {c.razon.map((l, i) => <p key={i}>{l}</p>)}
            </div>
            <div className="carta-preguntas">
              {c.preguntas.map((q, i) => <p key={i}>{q}</p>)}
            </div>
            {c.firma && <p className="carta-firma">{c.firma}</p>}
          </>
        )}
        <span className="confidencial">Confidential</span>
        <span className="carta-num">N.º {String(n).padStart(2, "0")}</span>
      </article>
    </div>
  );
}

// Carta todavía sellada: sobre de papel kraft con lacre
export function Sobre({ m, n }) {
  return (
    <div className="sobre" aria-label={`Carta sellada del ${m.museo}`}>
      <span className="sobre-solapa" aria-hidden="true" />
      <svg className="sobre-cordon" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true">
        <path d="M86 14 C 80 22 80 30 86 34 C 92 38 94 28 86 26 C 78 24 78 10 86 14" fill="none" stroke="#efe2c4" strokeWidth=".8" />
        <circle cx="86" cy="14" r="3" fill="#6b4a2a" stroke="#3a2414" strokeWidth=".5" />
        <circle cx="86" cy="34" r="3" fill="#6b4a2a" stroke="#3a2414" strokeWidth=".5" />
      </svg>
      <span className="matasellos" aria-hidden="true">Esperando<br />carta</span>
      <Sello tam={58} />
      <b>{m.museo}</b>
      <span>Carta sellada</span>
      <span className="sobre-num">N.º {String(n).padStart(2, "0")}</span>
    </div>
  );
}

"use client";
// El expediente de la espada: un escritorio con un cajón lleno de cartas, una por museo.
// Cada carta llega en un sobre sellado: al romper el sello se abre, se lee completa y se puede ir a ese museo.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Carta, { Sello, Sobre } from "./Carta";
import { Tirador } from "./Ilustraciones";
import Mesa3D from "./Mesa3D";
import { EXPEDIENTE, RUTA, alMuseo } from "../data/expediente";

// Listas que se recuerdan en el navegador de quien visita (cartas abiertas, museos visitados).
// Si no hay almacenamiento, empiezan vacías y la página funciona igual.
function useLista(llave) {
  const [lista, setLista] = useState([]);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(llave) || "[]");
      if (Array.isArray(v)) setLista(v);
    } catch {}
  }, [llave]);
  const agregar = useCallback((museo) => setLista((l) => {
    if (l.includes(museo)) return l;
    const nueva = [...l, museo];
    try { localStorage.setItem(llave, JSON.stringify(nueva)); } catch {}
    return nueva;
  }), [llave]);
  return [lista, agregar];
}
const elMuseo = (m) => (m.art ? `${m.art} ${m.museo}` : m.museo);

// Primero el sobre cerrado; al tocarlo se rompe el lacre, se levanta la solapa y sale la carta
function CartaEnSobre({ m, n, leida, onLeer }) {
  const [fase, setFase] = useState(leida ? "leida" : "sobre");
  const [recien, setRecien] = useState(false);
  const reloj = useRef();
  useEffect(() => () => clearTimeout(reloj.current), []);
  const abrir = () => {
    if (fase !== "sobre") return;
    const sinMovimiento = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setFase("abriendo");
    reloj.current = setTimeout(() => { setRecien(true); setFase("leida"); onLeer(m.museo); }, sinMovimiento ? 0 : 2000);
  };
  if (fase === "leida") {
    return <div className={recien ? "despliega" : ""}><Carta m={m} n={n} semilla={n + 2} grande /></div>;
  }
  return (
    <div className="visor-sobre">
      <button className="sobre-boton" onClick={abrir} disabled={fase !== "sobre"} aria-label={`Romper el sello y abrir la carta del ${m.museo}`}>
        <Sobre m={m} n={n} estado={fase === "abriendo" ? "abriendo" : "cerrado"}>
          <Carta m={m} n={n} semilla={n + 2} />
        </Sobre>
      </button>
      <p className="abrir-pista">{fase === "sobre" ? "Toca el sobre para romper el sello." : "Abriendo la carta…"}</p>
    </div>
  );
}

// Ajusta la carta abierta para que ella y los botones de abajo quepan en la pantalla, sin scroll.
// Primero achica un poco la letra (hasta 74 %); si aún no cabe, achica la carta completa.
// Todo en la carta se mide en cqw, así que su alto crece en proporción a su ancho.
function useCartaQueQuepa(caja, i) {
  useLayoutEffect(() => {
    const c = caja.current;
    if (!c) return;
    const ajustar = () => {
      const carta = c.querySelector(".carta-sombra.grande");
      c.style.width = "";
      if (!carta) return;
      carta.style.setProperty("--escala", "1");
      const visor = c.parentElement;
      const cs = getComputedStyle(visor);
      const resto = c.offsetHeight - carta.offsetHeight; // botones y márgenes
      const libre = visor.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - resto - 6;
      const maximo = Math.min(900, visor.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
      c.style.width = `${maximo}px`;
      let escala = 1;
      for (let k = 0; k < 4 && carta.offsetHeight > libre && escala > 0.74; k++) {
        escala = Math.max(0.74, escala * Math.sqrt(libre / carta.offsetHeight) * 0.98);
        carta.style.setProperty("--escala", escala.toFixed(3));
      }
      if (carta.offsetHeight > libre) c.style.width = `${Math.max(260, Math.floor((maximo * libre) / carta.offsetHeight))}px`;
    };
    ajustar();
    const cambios = new MutationObserver(ajustar); // del sobre a la carta abierta
    cambios.observe(c, { childList: true, subtree: true });
    window.addEventListener("resize", ajustar);
    document.fonts?.ready.then(ajustar);
    return () => { cambios.disconnect(); window.removeEventListener("resize", ajustar); };
  }, [caja, i]);
}

function Visor({ i, leidas, onLeer, visitados, onVisitar, onCerrar, onIr }) {
  const m = RUTA[i];
  const caja = useRef();
  useCartaQueQuepa(caja, i);
  const anterior = i > 0 ? () => onIr(i - 1) : null;
  const siguiente = i < RUTA.length - 1 ? () => onIr(i + 1) : null;

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Escape") onCerrar();
      if (e.key === "ArrowLeft" && anterior) anterior();
      if (e.key === "ArrowRight" && siguiente) siguiente();
    };
    window.addEventListener("keydown", tecla);
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", tecla); document.body.style.overflow = previo; };
  });

  // Se puede ir a cualquier museo, pero si aún no pasó por el anterior, primero sale un aviso
  const [aviso, setAviso] = useState(false);
  useEffect(() => setAviso(false), [i]);
  const previo = i > 0 ? RUTA[i - 1] : null;
  const falta = Boolean(previo?.link) && !visitados.includes(previo.museo);
  const ir = (e) => {
    if (falta && !aviso) { e.preventDefault(); setAviso(true); return; }
    setAviso(false);
    onVisitar(m.museo);
  };
  const boton = m.link
    ? <a className="ir" href={m.link} target="_blank" rel="noreferrer" onClick={ir} aria-label={`Continúa la historia: ir ${alMuseo(m)}`}>Continúa la historia →</a>
    : <span className="ir pendiente">Enlace pendiente</span>;

  return (
    <div className="visor" role="dialog" aria-modal="true" aria-label={`Carta ${i + 1}: ${m.museo}`} onClick={onCerrar}>
      <div className="visor-caja" ref={caja} onClick={(e) => e.stopPropagation()} key={i}>
        <button className="visor-cerrar" onClick={onCerrar} aria-label="Cerrar la carta">✕</button>
        {m.carta ? <CartaEnSobre m={m} n={i + 1} leida={leidas.includes(m.museo)} onLeer={onLeer} /> : (
          <div className="visor-sellada">
            <Sobre m={m} n={i + 1} />
            <p>Esta carta todavía no llega al expediente. Cuando el equipo del {m.museo} la entregue, aparecerá aquí.</p>
          </div>
        )}
        {aviso && (
          <div className="aviso" role="alert">
            <p><b>Antes de ir {alMuseo(m)}…</b> La espada llega aquí después de pasar por {elMuseo(previo)}. Te recomendamos ir primero allá, para no perderte la historia.</p>
            <div className="aviso-botones">
              <a className="ir" href={previo.link} target="_blank" rel="noreferrer" onClick={() => { onVisitar(previo.museo); setAviso(false); }}>Ir primero {alMuseo(previo)}</a>
              <a className="ir secundario" href={m.link} target="_blank" rel="noreferrer" onClick={ir}>Ir de todas formas</a>
              <button className="aviso-leer" onClick={() => onIr(i - 1)}>Leer su carta</button>
            </div>
          </div>
        )}
        <div className="visor-mandos">
          <button onClick={anterior || undefined} disabled={!anterior} aria-label="Carta anterior">←</button>
          {boton}
          <button onClick={siguiente || undefined} disabled={!siguiente} aria-label="Carta siguiente">→</button>
        </div>
      </div>
    </div>
  );
}

export default function Expediente() {
  const [abierto, setAbierto] = useState(false);
  const [sel, setSel] = useState(null);
  const [leidas, marcarLeida] = useLista("expediente-espada:leidas");
  const [visitados, marcarVisitado] = useLista("expediente-espada:visitados");
  const abrir = useCallback((i) => { setAbierto(true); setSel(i); }, []);
  const conCarta = RUTA.filter((m) => m.carta).length;

  return (
    <main className="escritorio">
      <div className="luz" aria-hidden="true" />

      {/* primera pantalla: el escenario completo, sin scroll */}
      <section className={`escenario ${abierto ? "abierto" : ""}`} aria-label="Escritorio con el cajón de las cartas">
        <header className="exp-cabeza">
          <span className="exp-sello">Expediente · Confidential</span>
          <h1>{EXPEDIENTE.titulo}</h1>
          <p>{EXPEDIENTE.intro}</p>
          <p className="exp-cuenta">{conCarta} de {RUTA.length} cartas recibidas</p>
        </header>
        <Mesa3D abierto={abierto} leidas={leidas} onCajon={() => setAbierto(!abierto)} onCarta={setSel} />
        <div className="mandos-cajon">
          <button className="boton-cajon" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls="cajon3d">
            <Tirador />
            {abierto ? "Cerrar el cajón" : "Abrir el cajón"}
          </button>
          <p>{abierto ? "Toca una carta para leerla completa." : "Las cartas de cada museo están guardadas en el cajón del escritorio."}</p>
        </div>
      </section>

      <nav className="ruta" aria-label="Ruta de la espada por los museos">
        <svg className="ruta-hilo" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
          <path d={RUTA.map((_, i) => {
            const x = (1000 * (i + 0.5)) / RUTA.length, xa = (1000 * (i - 0.5)) / RUTA.length;
            return i === 0 ? `M ${x} 30` : `Q ${(x + xa) / 2} ${i % 2 ? 54 : 6} ${x} 30`;
          }).join(" ")} />
        </svg>
        <ol style={{ gridTemplateColumns: `repeat(${RUTA.length}, 1fr)` }}>
          {RUTA.map((m, i) => (
            <li key={m.museo}>
              <button className={m.carta ? "con-carta" : ""} onClick={() => abrir(i)} aria-label={`Ruta ${i + 1}: ${m.museo}`}>
                <span className="chincheta">{i + 1}</span>
                <span className="ruta-nombre">{m.museo}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <footer className="exp-pie">
        <Sello tam={40} />
        <p>Proyecto de Historia y Cultura Colombiana. Las cartas forman una cadena: cada museo le cuenta al siguiente por qué la espada viaja hasta allá.</p>
      </footer>

      {sel !== null && <Visor i={sel} leidas={leidas} onLeer={marcarLeida} visitados={visitados} onVisitar={marcarVisitado} onCerrar={() => setSel(null)} onIr={setSel} />}
    </main>
  );
}

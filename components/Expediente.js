"use client";
// El expediente de la espada: un escritorio con un cajón lleno de cartas, una por museo.
// Al abrir una carta se lee completa y se puede ir a ese museo.
import { useCallback, useEffect, useState } from "react";
import Carta, { Sello, Sobre } from "./Carta";
import { Tirador } from "./Ilustraciones";
import Mesa3D from "./Mesa3D";
import { EXPEDIENTE, RUTA } from "../data/expediente";

function Visor({ i, onCerrar, onIr }) {
  const m = RUTA[i];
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

  const boton = m.link
    ? <a className="ir" href={m.link} target="_blank" rel="noreferrer" aria-label={`Ir a la página: ${m.museo}`}>Ir a su página →</a>
    : <span className="ir pendiente">Enlace pendiente</span>;

  return (
    <div className="visor" role="dialog" aria-modal="true" aria-label={`Carta ${i + 1}: ${m.museo}`} onClick={onCerrar}>
      <div className="visor-caja" onClick={(e) => e.stopPropagation()} key={i}>
        <button className="visor-cerrar" onClick={onCerrar} aria-label="Cerrar la carta">✕</button>
        {m.carta ? <Carta m={m} n={i + 1} semilla={i + 3} grande /> : (
          <div className="visor-sellada">
            <Sobre m={m} n={i + 1} />
            <p>Esta carta todavía no llega al expediente. Cuando el equipo del {m.museo} la entregue, aparecerá aquí.</p>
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
        <Mesa3D abierto={abierto} onCajon={() => setAbierto(!abierto)} onCarta={setSel} />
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
        <p>Proyecto de Historia y Cultura Colombiana. Cada carta la escribió el equipo de guion de su museo; el recorrido sigue el orden de la espada.</p>
      </footer>

      {sel !== null && <Visor i={sel} onCerrar={() => setSel(null)} onIr={setSel} />}
    </main>
  );
}

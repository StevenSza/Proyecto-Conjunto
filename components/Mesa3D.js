"use client";
// El escritorio en 3D, hecho solo con CSS: plano picado en diagonal sobre una mesa con un cajón que se abre.
// Medidas en "u" = 1 % del ancho de la escena (variable --u en el CSS). El tablero mide 62u × 34u.
// Ejes de la mesa: x hacia la derecha, y hacia el frente, z hacia arriba (0 = superficie del tablero).
import { Fragment } from "react";
import Carta, { Sobre } from "./Carta";
import { Bocallave, Etiqueta, Libreta, Lupa, Pluma, TapaAcolchada, Terciopelo, Tirador } from "./Ilustraciones";
import { RUTA } from "../data/expediente";

const u = (n) => `calc(${n} * var(--u))`;

// Rectángulo acostado, paralelo al tablero, a la altura z
function Plano({ x, y, w, h, z = 0, giro = 0, className = "", children }) {
  return (
    <div
      className={`p3 ${className}`}
      style={{ left: u(x), top: u(y), width: u(w), height: u(h), transform: `translateZ(${u(z)})${giro ? ` rotateZ(${giro}deg)` : ""}` }}
    >
      {children}
    </div>
  );
}

// Cara de pie que mira al frente (+y): su borde de abajo va sobre la línea y, a la altura z
function Frente({ x, y, w, z, alto, className = "", children, ...resto }) {
  return (
    <div
      className={`p3 ${className}`}
      style={{ left: u(x), top: u(y - alto), width: u(w), height: u(alto), transformOrigin: "50% 100%", transform: `translateZ(${u(z)}) rotateX(-90deg)` }}
      {...resto}
    >
      {children}
    </div>
  );
}

// Cara de pie que mira a la izquierda (−x): su borde de abajo va sobre la línea x, a la altura z
function Lado({ x, y, d, z, alto, className = "" }) {
  return (
    <div
      className={`p3 ${className}`}
      style={{ left: u(x), top: u(y), width: u(alto), height: u(d), transformOrigin: "0 50%", transform: `translateZ(${u(z)}) rotateY(-90deg)` }}
    />
  );
}

// ---- medidas ----
const W = 62, D = 34, T = 2, ALTO = 30;       // tablero (ancho, fondo, grueso) y alto de la mesa
const PATA = 3, MP = 1.5;                      // patas y su retiro del borde
const FALDON = 6, MF = 2;                      // tabla bajo el tablero y su retiro
const CAJON = { x: 9, w: 44, largo: 28, alto: 4, sale: 24 };
CAJON.y = D - MF - CAJON.largo;
const ZC = -T - 0.6;                           // borde de arriba del cajón
const ZF = ZC - CAJON.alto;                    // fondo del cajón
const CW = 12.5;                               // ancho de cada carta dentro del cajón
const EST = { x: 33, y: 3.5, w: 24, d: 10, alto: 3, g: 0.6 }; // estuche de la espada

// Cartas en dos filas: atrás la mitad (redondeada hacia arriba), adelante el resto
function posiciones(n) {
  const atras = Math.ceil(n / 2);
  const fila = (k, y0, margen) => Array.from({ length: k }, (_, i) => {
    const libre = CAJON.w - 0.8 - CW - 2 * margen;
    return [0.4 + margen + (k > 1 ? (libre * i) / (k - 1) : libre / 2), y0];
  });
  return [...fila(atras, 6, 0), ...fila(n - atras, 13.6, 3.5)].map(([x, y], i) => [x, y + ((i * 5) % 3) * 0.25, ((i * 37) % 7) - 3]);
}
const POS = posiciones(RUTA.length);
const corto = (nombre) => nombre.replace(/^Museo (del |de )?/, "");

export default function Mesa3D({ abierto, leidas = [], onCajon, onCarta }) {
  return (
    <div className="escena-marco">
      <div className={`escena ${abierto ? "abierta" : ""}`}>
        <div className="mundo">
          {/* piso, tapete y sombra de la mesa */}
          <Plano className="suelo" x={-80} y={-70} w={W + 160} h={D + 150} z={-ALTO} />
          <Plano className="tapete" x={-11} y={-8} w={W + 22} h={D + 20} z={-ALTO + 0.05} />
          <Plano className="sombra-mesa" x={-1} y={0} w={W + 2} h={D + 2} z={-ALTO + 0.1} />

          {/* patas (con regatón de bronce) */}
          {[[MP, MP], [W - MP - PATA, MP], [MP, D - MP - PATA], [W - MP - PATA, D - MP - PATA]].map(([px, py]) => (
            <Fragment key={`${px}-${py}`}>
              <Frente className="pata frente" x={px} y={py + PATA} w={PATA} z={-ALTO} alto={ALTO - T} />
              <Lado className="pata lado" x={px} y={py} d={PATA} z={-ALTO} alto={ALTO - T} />
            </Fragment>
          ))}

          {/* faldón: atrás y a la derecha se ve por dentro, en sombra */}
          <Frente className="faldon dentro" x={MF} y={MF} w={W - 2 * MF} z={-T - FALDON} alto={FALDON} />
          <Lado className="faldon dentro" x={W - MF} y={MF} d={D - 2 * MF} z={-T - FALDON} alto={FALDON} />
          <Lado className="faldon lado" x={MF} y={MF} d={D - 2 * MF} z={-T - FALDON} alto={FALDON} />
          <Frente className="faldon frente" x={MF} y={D - MF} w={W - 2 * MF} z={-T - FALDON} alto={FALDON}>
            <span className="hueco" style={{ left: u(CAJON.x - MF), top: u(-(ZC + T)), width: u(CAJON.w), height: u(CAJON.alto) }} />
          </Frente>

          {/* cantos del tablero */}
          <Frente className="canto frente" x={0} y={D} w={W} z={-T} alto={T} />
          <Lado className="canto lado" x={0} y={0} d={D} z={-T} alto={T} />

          {/* el cajón: se desliza hacia el frente */}
          <div
            id="cajon3d"
            className="cajon3d"
            style={{ left: u(CAJON.x), top: u(CAJON.y), width: u(CAJON.w), height: u(CAJON.largo), transform: abierto ? `translateY(${u(CAJON.sale)})` : "none" }}
          >
            <Plano className="cajon-fondo" x={0} y={0} w={CAJON.w} h={CAJON.largo} z={ZF} />
            <Frente className="cajon-pared dentro" x={0} y={0.4} w={CAJON.w} z={ZF} alto={CAJON.alto} />
            <Lado className="cajon-pared lado" x={0} y={0} d={CAJON.largo} z={ZF} alto={CAJON.alto} />
            <Lado className="cajon-pared dentro" x={CAJON.w - 0.4} y={0.4} d={CAJON.largo - 0.4} z={ZF} alto={CAJON.alto} />
            <Plano className="cajon-borde" x={0} y={0} w={CAJON.w} h={0.4} z={ZC} />
            <Plano className="cajon-borde" x={0} y={0} w={0.4} h={CAJON.largo} z={ZC} />
            <Plano className="cajon-borde" x={CAJON.w - 0.4} y={0} w={0.4} h={CAJON.largo} z={ZC} />

            {RUTA.map((m, i) => {
              const [x, y, g] = POS[i];
              const leida = Boolean(m.carta) && leidas.includes(m.museo);
              return (
                <button
                  key={m.museo}
                  className="carta3d"
                  style={{ left: u(x), top: u(y), width: u(CW), "--z": u(ZF + 0.06 + i * 0.05), "--g": `${g}deg`, "--i": i }}
                  onClick={() => onCarta(i)}
                  tabIndex={abierto ? 0 : -1}
                  aria-hidden={!abierto}
                  aria-label={`Carta ${i + 1}: ${m.museo}${!m.carta ? " (aún no llega)" : leida ? " (abierta)" : " (sobre cerrado)"}`}
                >
                  <span className="pestana3d">{String(i + 1).padStart(2, "0")} · {corto(m.museo)}</span>
                  <Sobre m={m} n={i + 1} estado={leida ? "abierto" : "cerrado"}>{leida && <Carta m={m} n={i + 1} semilla={i + 3} />}</Sobre>
                </button>
              );
            })}

            {/* frente del cajón: sobresale un poco del faldón */}
            <Plano className="cajon-borde claro" x={-0.5} y={CAJON.largo - 0.5} w={CAJON.w + 1} h={0.75} z={ZC + 0.5} />
            <Lado className="cajon-canto" x={-0.5} y={CAJON.largo - 0.5} d={0.75} z={ZF - 0.5} alto={CAJON.alto + 1} />
            <Frente className="cajon-frente3d" x={-0.5} y={CAJON.largo + 0.25} w={CAJON.w + 1} z={ZF - 0.5} alto={CAJON.alto + 1} onClick={onCajon} aria-hidden="true">
              <span className="placa"><small>Archivo</small>La espada de Bolívar</span>
              <Tirador />
              <Bocallave />
            </Frente>
          </div>

          {/* sobre el tablero: secante de cuero, libreta, pluma, lupa y mancha de café */}
          <Plano className="secante" x={3} y={10} w={28} h={21.5} z={0.03} />
          <Plano className="mancha-cafe" x={4.5} y={3} w={6} h={6} z={0.04} />
          <Plano className="objeto" x={5.5} y={12.5} w={12.5} h={15.2} z={0.12} giro={-6}><Libreta /></Plano>
          <Plano className="objeto" x={15.5} y={26.2} w={14} h={2.15} z={0.2} giro={-14}><Pluma /></Plano>
          <Plano className="objeto" x={23.5} y={14} w={8.5} h={8.5} z={0.16} giro={-28}><Lupa /></Plano>
          <Plano className="objeto" x={39.5} y={14.6} w={10} h={4} z={0.1} giro={-7}><Etiqueta /></Plano>

          {/* el estuche de la espada, abierto y vacío */}
          <div className="estuche3d" style={{ left: u(EST.x), top: u(EST.y), width: u(EST.w), height: u(EST.d) }}>
            <Plano className="estuche-sombra" x={-0.8} y={-0.2} w={EST.w + 1.6} h={EST.d + 1.4} z={0.02} />
            <Plano className="estuche-piso" x={EST.g} y={EST.g} w={EST.w - 2 * EST.g} h={EST.d - 2 * EST.g} z={0.7}><Terciopelo /></Plano>
            <Frente className="estuche-forro" x={EST.g} y={EST.g} w={EST.w - 2 * EST.g} z={0.7} alto={EST.alto - 0.7} />
            <Lado className="estuche-forro lado" x={EST.w - EST.g} y={EST.g} d={EST.d - 2 * EST.g} z={0.7} alto={EST.alto - 0.7} />
            <Lado className="estuche-pared lado" x={0} y={0} d={EST.d} z={0} alto={EST.alto} />
            <Frente className="estuche-pared" x={0} y={EST.d} w={EST.w} z={0} alto={EST.alto}>
              <span className="esq izq" /><span className="esq der" /><span className="cierre" />
            </Frente>
            <Plano className="estuche-borde" x={0} y={0} w={EST.w} h={EST.g} z={EST.alto} />
            <Plano className="estuche-borde" x={0} y={EST.d - EST.g} w={EST.w} h={EST.g} z={EST.alto} />
            <Plano className="estuche-borde" x={0} y={0} w={EST.g} h={EST.d} z={EST.alto} />
            <Plano className="estuche-borde" x={EST.w - EST.g} y={0} w={EST.g} h={EST.d} z={EST.alto} />
            {/* tapa abierta, inclinada hacia atrás */}
            <div
              className="p3 estuche-tapa"
              style={{ left: 0, top: u(-EST.d), width: u(EST.w), height: u(EST.d), transformOrigin: "50% 100%", transform: `translateZ(${u(EST.alto)}) rotateX(-74deg)` }}
            >
              <TapaAcolchada />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

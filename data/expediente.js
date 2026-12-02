// El expediente de la espada: la página que une los museos del proyecto.
// Es un sitio aparte: cada museo es su propia página y aquí solo se enlaza.
// Cada museo deja una carta con la "razón de ser" de la espada en su museo.
//
// PARA COMPLETAR (con el grupo de líderes):
//  - El orden de los museos (por ahora: el que se conoce por los chats; confirmar).
//  - "link": la página o la descarga del juego de cada museo. Si es null, la carta dice "enlace pendiente".
//  - "carta": el texto de cada carta (lo escriben los equipos de guion). Si es null, la carta sale sellada.
//    También se puede usar una imagen de la carta: carta: { imagen: "expediente/oro.png" }.

// Página del Museo Nacional (nuestro grupo). Mientras se trabaja en el computador
// apunta al servidor local del museo; al publicar, a su dirección en internet.
const MUSEO_NACIONAL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000/"
    : "https://stevensza.github.io/museo-censurado/";

export const EXPEDIENTE = {
  titulo: "La espada de Bolívar",
  intro:
    "Varios museos de Bogotá, una misma espada. En este cajón hay una carta por cada museo, escrita por el grupo del curso que lo trabajó: cada una cuenta qué significa la espada en ese lugar. Ábrelas en orden y sigue su rastro de museo en museo.",
};

export const RUTA = [
  {
    museo: "Museo Arqueológico",
    lema: null,
    carta: null,
    link: null,
  },
  {
    museo: "Museo Simón Bolívar",
    lema: null,
    carta: null,
    link: null,
  },
  {
    museo: "Museo Miguel Urrutia",
    lema: null,
    carta: null,
    link: null,
  },
  {
    museo: "Museo Nacional",
    lema: "Memoria bajo llave",
    carta: {
      razon: [
        "La espada de Bolívar llegó al almacén del museo,",
        "entre las piezas que bajaron de los muros.",
        "Allí, junto a la memoria que alguien decidió esconder,",
        "esperaba en silencio.",
        "Una noche se fueron las luces.",
        "Cuando volvieron, el pedestal estaba vacío.",
      ],
      preguntas: ["¿Quién decide qué se muestra y qué se guarda?", "¿Quién se llevó la espada?"],
    },
    link: MUSEO_NACIONAL,
  },
  {
    museo: "El Encargo",
    lema: "El juego del robo",
    carta: null,
    link: null,
  },
  {
    museo: "Museo del Oro",
    lema: "Tesoro fuera de casa",
    carta: {
      razon: [
        "La espada de Bolívar no llegó aquí por casualidad.",
        "Su oro y sus piedras hablan de poder,",
        "pero también de memoria.",
        "Como tantas piezas de oro que hoy están lejos de casa,",
        "fue arrancada de su lugar y quedó en manos ajenas.",
      ],
      preguntas: ["¿Vale más lo que pesa o lo que representa?", "¿Volverá algún día a casa?"],
    },
    link: null,
  },
  {
    museo: "Último museo",
    lema: "Por confirmar",
    carta: null,
    link: null,
  },
];

// El expediente de la espada: la página que une los museos del proyecto.
// Es un sitio aparte: cada museo es su propia página y aquí solo se enlaza.
// Cada museo deja una carta sobre la espada. El orden es el de la lista de enlaces del grupo.
//
// Campos de cada museo:
//  - "link": la página de ese museo. Si es null, la carta dice "Enlace pendiente".
//  - "carta": el texto tal como lo escribió cada equipo. Si es null, la carta sale sellada.
//      titulo    → lo que va arriba a la derecha (si no se pone: "Razón de ser")
//      razon     → los párrafos o renglones del texto
//      preguntas → las preguntas en rojo del final
//      firma     → quién firma (opcional)
//      letra     → "mano" para letra manuscrita, como en la carta original (opcional)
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
    lema: "Casa del Marqués de San Jorge",
    carta: {
      titulo: "Custodia y profecía",
      letra: "mano",
      razon: [
        "Desde el Museo Arqueológico Casa del Marqués de San Jorge se entrega esta espada como signo de resistencia, custodia de la memoria y promesa de libertad, para que el futuro no olvide lo que ocurrió en el pasado.",
        "Profecía:",
        "Llegará el día en que alguien de la estirpe opresora reconozca la barbarie de los suyos y comparta la suerte de los oprimidos, marcado por el sutil desprecio de no haber nacido en España. Entonces alzará la espada en de una libertad que, aun sin devolvernos los tiempos de esperanza perdidos, logrará romper el yugo español.",
      ],
      preguntas: ["¿Será ese filo el principio del quiebre?"],
    },
    link: null,
  },
  {
    museo: "MAMBO",
    lema: "Museo de Arte Moderno de Bogotá",
    carta: null,
    link: "https://superlative-dusk-bf0a79.netlify.app",
  },
  {
    museo: "Quinta de Bolívar",
    lema: "Museo casa",
    carta: {
      titulo: "Traslado por seguridad",
      razon: [
        "Bogotá, diciembre de 2026.",
        "Recibimos la espada enviada desde el MAMBO con la promesa de devolverla al lugar donde Simón Bolívar habitó, descansó y pensó la República. Durante un instante, pareció que la pieza volvía a su casa, entre estos muros y jardines que guardan la intimidad del Libertador más allá del bronce y los discursos.",
        "No es un acero cualquiera: acompaña el relato de las campañas libertadoras y las victorias que marcaron el rumbo de la independencia —desde el cruce de los Andes y la Campaña Libertadora en Boyacá hasta la consolidación de la Gran Colombia en Carabobo y Pichincha—. En esta casa, esa memoria no es solo reliquia militar: es el símbolo de un proyecto político y de las tensiones de un poder que nunca fue sencillo de sostener.",
        "Sin embargo, ante rumores e insinuaciones de robo, decidimos no arriesgar la pieza y trasladarla por seguridad hacia el Museo del Roble. Preferimos moverla a tiempo antes que lamentar una pérdida irreparable en medio de tantas sombras.",
      ],
      preguntas: ["¿Logrará mantenerse a salvo en su nuevo destino? ¿Qué se esconde detrás de estas amenazas?"],
      firma: "Custodios de la Quinta de Bolívar",
    },
    link: "https://yuneider.github.io/la-quinta-a-la-luz/",
  },
  {
    museo: "El Encargo",
    lema: "El juego del robo",
    carta: null,
    link: null,
  },
  {
    museo: "Museo Nacional",
    lema: null,
    carta: {
      titulo: "Alerta en museo",
      letra: "mano",
      razon: [
        "Se detectan indicios de amenaza sobre la Espada de Bolivar, justo antes de su traslado e ingreso a la exposición del Museo Nacional. Frente a estos indicios, las autoridades reforzaron los dispositivos de seguridad en el Museo Nacional.",
      ],
      preguntas: ["¿La pieza estará segura? ¿Quienes pretenden robarla?", "¿Para qué?"],
    },
    link: MUSEO_NACIONAL,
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
    link: "https://nicoc216.github.io/Museo_copia/",
  },
  {
    museo: "Personajes",
    lema: null,
    carta: null,
    link: null,
  },
];

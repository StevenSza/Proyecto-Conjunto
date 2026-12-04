// El expediente de la espada: la página que une los museos del proyecto.
// Es un sitio aparte: cada museo es su propia página y aquí solo se enlaza.
// Las cartas forman una cadena (documento del grupo "Cartas de la Ruta de la Espada de Bolívar"):
// cada museo le escribe al siguiente y le cuenta por qué la espada viaja hasta allá.
// En el cajón, el sobre de cada museo guarda la carta que llevó la espada a ese museo,
// y su botón "Continúa la historia" abre la página de ese museo.
// Orden acordado en el grupo: Arqueológico, MAMBO, Quinta, Nacional, Saqueo, Oro, Personajes.
//
// Campos de cada museo:
//  - art: "el" o "la" para escribir "al MAMBO", "a la Quinta de Bolívar" (vacío si el nombre ya lo trae)
//  - link: la página de ese museo. Si es null, la carta dice "Enlace pendiente".
//  - carta: null si aún no llega (el sobre sale sellado). Si llegó:
//      numero, titulo → "Carta I" y el título, arriba a la derecha
//      de, deLema     → quién la escribe (va en el sello rojo)
//      para, fecha    → destinatario y fecha
//      subtitulo      → línea en rojo bajo el encabezado (opcional)
//      razon          → los párrafos; también { titulo }, { cita } o { nota }
//      letra          → "mano" (manuscrita) o "maquina" (máquina de escribir); si no, la normal
//    También se puede usar una imagen de la carta: carta: { imagen: "expediente/oro.png" }.

// Página del Museo Nacional (nuestro grupo), publicada en Vercel
const MUSEO_NACIONAL = "https://museo-censurado.vercel.app/";

export const EXPEDIENTE = {
  titulo: "La espada de Bolívar",
  intro:
    "Varios museos de Bogotá, una misma espada. En este cajón están las cartas que la siguieron de museo en museo: cada sobre guarda la carta que llevó la espada a ese lugar. Ábrelas en orden y sigue su rastro.",
};

export const RUTA = [
  {
    museo: "Museo Arqueológico",
    art: "el",
    lema: "Casa del Marqués de San Jorge",
    // proyecto en StackBlitz: tarda un poco en abrir porque se instala en el navegador de quien lo visita
    link: "https://stackblitz.com/edit/vitejs-vite-xhihadnn?file=index.html",
    // Carta de inicio: el documento del grupo no trae una para el primer museo.
    // Este texto es provisional (escrito para la página); el equipo puede cambiarlo.
    carta: {
      titulo: "Aquí empieza el viaje",
      de: "El expediente",
      deLema: "La espada de Bolívar",
      para: "Museo Arqueológico Casa del Marqués de San Jorge",
      fecha: "Bogotá, noviembre de 2026",
      razon: [
        "Este expediente guarda las cartas que siguieron a la espada del Libertador de museo en museo. Cada una cuenta por qué la espada viajó hasta el lugar siguiente.",
        "El viaje empieza en el Museo Arqueológico Casa del Marqués de San Jorge, entre el barro y la piedra que guardan la memoria de quienes habitaron esta tierra mucho antes de la Independencia.",
        "Visita el museo, sigue la espada y vuelve a este cajón por la siguiente carta.",
      ],
    },
  },
  {
    museo: "MAMBO",
    art: "el",
    lema: "Museo de Arte Moderno de Bogotá",
    link: "https://sweet-malasada-743ee2.netlify.app/",
    carta: {
      numero: "I",
      titulo: "El origen y la profecía",
      de: "Museo Arqueológico",
      deLema: "Casa del Marqués de San Jorge",
      para: "Museo de Arte Moderno de Bogotá (MAMBO)",
      fecha: "Bogotá, noviembre de 2026",
      razon: [
        "Desde el Museo Arqueológico Casa del Marqués de San Jorge se entrega esta espada como signo de resistencia, custodia de la memoria y promesa de libertad, para que el futuro no olvide lo que ocurrió en el pasado.",
        { titulo: "Profecía" },
        { cita: "«Llegará el día en que alguien de la estirpe opresora reconozca la barbarie de los suyos y comparta la suerte de los oprimidos, marcado por el sutil desprecio de no haber nacido en España. Entonces alzará la espada en nombre de una libertad que, aun sin devolvernos los tiempos de esperanza perdidos, logrará romper el yugo español.»" },
        "El acero sale de nuestras bóvedas de barro y piedra hacia el encuentro con el arte y la mirada crítica de nuestro tiempo. Queda ahora bajo su resguardo.",
      ],
    },
  },
  {
    museo: "Quinta de Bolívar",
    art: "la",
    lema: "Casa Museo",
    link: "https://yuneider.github.io/la-quinta-a-la-luz/",
    carta: {
      numero: "II",
      titulo: "El retorno a la morada",
      de: "MAMBO",
      deLema: "Museo de Arte Moderno de Bogotá",
      para: "Casa Museo Quinta de Bolívar",
      fecha: "Bogotá, noviembre de 2026",
      razon: [
        "La espada del Libertador estuvo estas semanas bajo nuestro cuidado, pero nunca fue nuestra. Estamos en la casa de Simón Bolívar, y aquí es donde siempre debió estar: por eso hoy la devolvemos al lugar al que en realidad pertenece.",
        "Confiamos en que la reciban como merece una pieza de su importancia: a la vista, cuidada, con su historia contada a quien quiera escucharla. No es un objeto más; es la memoria de quien la empuñó y de lo que representa para el país.",
        "Sabemos, sin embargo, cómo terminan a veces estas historias. Las piezas más valiosas no siempre llegan a las vitrinas: muchas acaban en algún rincón escondido del museo, lejos de la luz y de los ojos de quien las busca.",
      ],
    },
  },
  {
    museo: "Museo Nacional",
    art: "el",
    lema: "de Colombia",
    link: MUSEO_NACIONAL,
    carta: {
      numero: "III",
      titulo: "El préstamo nacional",
      de: "Quinta de Bolívar",
      deLema: "Casa Museo",
      para: "Museo Nacional de Colombia",
      fecha: "Bogotá, diciembre de 2026",
      razon: [
        "Recibimos la espada enviada desde el MAMBO con la promesa de devolverla al lugar donde Simón Bolívar habitó, descansó y pensó la República. Durante un instante, pareció que la pieza volvía a su casa, entre estos muros y jardines que guardan la intimidad del Libertador más allá del bronce y los discursos.",
        "No es un acero cualquiera: acompaña el relato de las campañas libertadoras y las victorias que marcaron el rumbo de la independencia —desde el cruce de los Andes y la Campaña Libertadora en Boyacá hasta la consolidación de la Gran Colombia en Carabobo y Pichincha—. En esta casa, esa memoria no es solo reliquia militar: es el símbolo de un proyecto político y de las tensiones de un poder que nunca fue sencillo de sostener.",
        "Sin embargo, atendiendo a la convocatoria histórica de unir en un mismo recinto las obras más icónicas de la nación, hemos decidido cederla temporalmente en calidad de préstamo al Museo Nacional de Colombia. Allí, junto a los grandes tesoros que los demás museos han confiado para esta magna exposición, la espada brillará en el corazón de la memoria colectiva del país.",
      ],
    },
  },
  {
    museo: "El Saqueo",
    art: "",
    lema: "Saqueador de museos · el juego",
    link: "https://natzuo1728.itch.io/saqueador-de-museos",
    carta: {
      numero: "IV",
      titulo: "La noche del saqueo",
      de: "Museo Nacional",
      deLema: "de Colombia",
      subtitulo: "Comunicado oficial de desaparición · Perspectiva de los saqueadores",
      fecha: "Bogotá, diciembre de 2026",
      letra: "maquina",
      razon: [
        "Con profundo pesar comunicamos a la nación que la espada del Libertador ha desaparecido de nuestras salas. La magna exposición que reunía las reliquias más sagradas de nuestros museos se ha visto empañada por la audacia de las sombras.",
        "Según el testimonio estremecido de uno de los guardias que custodiaba el ala principal durante aquella oscura noche, no fue un simple hurto; fue una operación silenciosa y precisa. Entre el eco de los pasos apresurados y el frío de las vitrinas vulneradas, el vigilante alcanzó a distinguir siluetas furtivas desvaneciéndose entre los muros centenarios de la antigua penitenciaría, llevándose consigo el símbolo más alto de nuestra emancipación. La espada ha caído en manos de quienes operan al margen de la ley, y su rastro se pierde en la noche bogotana.",
      ],
    },
  },
  {
    museo: "Museo del Oro",
    art: "el",
    lema: "Tesoro fuera de casa",
    link: "https://nicoc216.github.io/Museo_copia/",
    carta: {
      numero: "V",
      titulo: "El despacho interceptado",
      de: "Testimonio confidencial",
      deLema: "Arrebatado tras el atraco",
      para: "Autoridades de Custodia Patrimonial y Museo del Oro",
      fecha: "Bogotá, diciembre de 2026",
      letra: "mano",
      razon: [
        "A quien corresponda en las altas esferas de custodia patrimonial:",
        "Fui testigo involuntario de la infamia ocurrida en los claustros del Museo Nacional. Vi los rostros ocultos y escuché el susurro de sus planes mientras aseguraban el botín: su ambición no termina en las calles de esta ciudad. Pretenden sacar la espada del Libertador fuera de nuestras fronteras, vender nuestra historia al mejor postor en mercados clandestinos del extranjero.",
        "Pero la tierra misma parece reclamar lo que es suyo. Alerto a las autoridades portuarias y aduaneras: la pieza intenta cruzar los filtros de exportación camuflada entre cargamentos ordinarios. Si logran interceptarla a tiempo antes de que abandone el país, no la devuelvan a una vitrina convencional; llévenla donde el brillo ancestral de nuestra tierra la proteja: al Museo del Oro.",
        { nota: "Nota al margen: Este documento fue hallado en poder de los autores del robo antes de que la inspección aduanera frustrara la fuga de la reliquia." },
      ],
    },
  },
  {
    museo: "Museo de Personajes",
    art: "el",
    lema: null,
    link: null,
    carta: {
      numero: "VI",
      titulo: "El santuario definitivo",
      de: "Museo del Oro",
      deLema: "Tesoro fuera de casa",
      para: "Museo de Personajes",
      fecha: "Bogotá, diciembre de 2026",
      razon: [
        "Interceptada en los umbrales de la frontera, cuando intentaban desterrarla de su propia patria, la espada del Libertador llegó hasta nuestras bóvedas doradas. Aquí, rodeada del metal sagrado que nuestros ancestros forjaron antes de cualquier conquista, el acero descansó a salvo de la codicia.",
        "Sin embargo, hemos comprendido que ni siquiera nuestras cámaras acorazadas son su destino final. La espada de Bolívar no puede pertenecer a un solo recinto, ni quedar jamás a merced de los vaivenes de quien ostente el poder de turno. Su espíritu es libre y pertenece a la memoria viva de quienes forjaron este suelo.",
        "Por ello, hoy la confiamos al Museo de Personajes, un santuario donde convergen las voces, los rostros y las almas que dieron forma a nuestra historia. Allí, lejos del peligro y de la ambición de unos pocos, la espada reposará finalmente junto a la eternidad de su pueblo.",
      ],
    },
  },
];

// "al MAMBO", "a la Quinta de Bolívar", "a El Saqueo"; y "en el …", "del …"
export const alMuseo = (m) => (m.art === "la" ? `a la ${m.museo}` : m.art === "el" ? `al ${m.museo}` : `a ${m.museo}`);
export const enMuseo = (m) => (m.art ? `en ${m.art} ${m.museo}` : `en ${m.museo}`);

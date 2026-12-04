/* ---------------------------------------------------------------------------
   El guion de la landing conversacional de Itza (03/12/2026).

   Johnny: «que la misma Itza te enseñe su producto… una pantalla con la
   pastilla de Itza abajo, el logotipo arriba a la izquierda, a la derecha
   los idiomas». Las pastillas dan estas respuestas, escritas por el estudio
   con los datos de la landing (textos.ts): no las genera la IA, así que no
   se equivocan con un precio ni cuestan una llamada. Lo que se escribe a
   mano sí va a la IA (/api/chat, itza-worker/index.ts).

   Cada tema: la pastilla que lo pregunta, las burbujas de la respuesta (una
   por párrafo, como en el plugin) y los temas que propone después. Los
   precios salen de textos.ts para que no se separen nunca de la landing.
   --------------------------------------------------------------------------- */

export interface Tema {
  pregunta: string;
  respuesta: string[];
  siguen: string[];
  /* Pastillas que son enlaces (correo, agenda), al final de la respuesta. */
  enlaces?: { texto: string; href: string }[];
}

export interface Guion {
  titulo: string; descripcion: string;
  saludo: string; saludoH1: string; intro: string; introVoz: string; introSinVoz: string; hablarItza: string; barra: string; escribe: string; enLinea: string; cerrar: string; conversacion: string;
  responder: string; hablar: string; escuchando: string; escribiendo: string; tu: string; yo: string;
  error: string; limite: string; marca: string; idioma: string; saltar: string; inicio: string;
  libre: string[];
  inicioTemas: string[];
  temas: Record<string, Tema>;
}

/* ---------------------------------------------------------------------------
   Los caminos por sector (Johnny, 03/12/2026: «como en un videojuego: cada
   misión funciona diferente según tu decisión»). Al elegir el sector, Itza
   ofrece tres soluciones de ese sector; cada una cuenta cómo ayuda, con un
   ejemplo, y lleva a las otras dos, al precio y a la demo.
   --------------------------------------------------------------------------- */
interface Mision { pregunta: string; intro: string[]; soluciones: [string, string, string[]][] }
const SECTORES: Record<string, Mision> = {
  escuela: {
    pregunta: 'Una escuela o academia',
    intro: ['En una escuela las preguntas casi siempre son las mismas, y llegan todas a la vez cuando se abre la matrícula. Te puedo ayudar con esto:'],
    soluciones: [
      ['inscripciones', 'Las inscripciones', ['Explico cómo apuntarse a cada curso, qué plazos hay y si quedan plazas, paso a paso.', 'Por ejemplo: “¿Cómo me inscribo en el curso de inglés de enero?”. Le doy los pasos, el precio y el enlace a la matrícula. Si se atasca, os paso su mensaje con sus datos.']],
      ['horarios', 'Los horarios y el calendario', ['Contesto sobre horarios de clase, festivos, fechas de exámenes y horario de secretaría.', 'Por ejemplo: “¿El viernes 6 hay clase?”. Si está en vuestro calendario, lo respondo al momento, a cualquier hora.']],
      ['requisitos', 'Los requisitos y la documentación', ['Explico qué nivel se pide, qué documentos hay que traer y si hay pruebas de acceso o descuentos.', 'Por ejemplo: “¿Necesito un certificado de nivel para entrar en B2?”. Le cuento qué se pide y, si su caso es especial, os paso la consulta.']],
    ],
  },
  congreso: {
    pregunta: 'Un congreso',
    intro: ['En un congreso hay mucha información y poco tiempo, y cada persona busca solo lo suyo. Te puedo ayudar con esto:'],
    soluciones: [
      ['tarifas', 'La inscripción y las tarifas', ['Ayudo a cada persona a encontrar su tarifa y le explico cómo inscribirse y hasta cuándo.', 'Por ejemplo: “Soy estudiante y socia, ¿qué tarifa me toca?”. Le digo cuál es, cuánto cuesta y dónde se paga.']],
      ['programa', 'El programa y las ponencias', ['Contesto sobre el programa, las salas y las fechas para enviar comunicaciones.', 'Por ejemplo: “¿A qué hora es la mesa sobre inclusión?”. Le doy la hora, la sala y quién participa.']],
      ['viaje', 'El viaje y la sede', ['Explico cómo llegar a la sede, qué hoteles recomendáis y qué accesibilidad tiene el espacio.', 'Por ejemplo: “¿La sede tiene acceso para silla de ruedas?”. Le contesto con lo que hayáis contado y, si no lo sé, os paso la pregunta. Y en inglés, si viene de fuera.']],
    ],
  },
  ong: {
    pregunta: 'Una ONG',
    intro: ['En una ONG escriben personas muy distintas, y cada una necesita una respuesta diferente. Te puedo ayudar con esto:'],
    soluciones: [
      ['voluntariado', 'El voluntariado', ['Explico qué programas tienen voluntariado, qué se necesita y cómo empezar.', 'Por ejemplo: “Me gustaría ayudar los fines de semana”. Le cuento las opciones y le propongo dejar sus datos para que el equipo le llame.']],
      ['donaciones', 'Las donaciones y las personas socias', ['Contesto cómo colaborar: hacerse socia, donar una vez o colaborar desde una empresa, y qué desgravación tiene.', 'Por ejemplo: “¿Puedo desgravar si dono 50 € al año?”. Le explico lo que hayáis indicado y le doy el enlace para donar.']],
      ['atencion', 'Las personas que necesitan ayuda', ['Oriento a quien busca apoyo: qué servicios tenéis, a quién se dirigen y cómo pedir cita.', 'Por ejemplo: “Necesito ayuda con el alquiler, ¿me podéis atender?”. Le digo qué programa hay, dónde y cuándo, y a quien llega con una urgencia le doy enseguida el teléfono.']],
    ],
  },
  cultural: {
    pregunta: 'Una asociación cultural',
    intro: ['En una asociación cultural casi siempre preguntan por lo próximo. Te puedo ayudar con esto:'],
    soluciones: [
      ['agenda', 'La agenda de actividades', ['Contesto qué hay esta semana, a qué hora, dónde y si hay que reservar.', 'Por ejemplo: “¿Qué actividades hay este sábado para niños?”. Le digo cuáles, a qué hora y si quedan plazas.']],
      ['talleres', 'Las inscripciones a talleres', ['Explico a quién va dirigido cada taller, qué hay que llevar y cómo apuntarse.', 'Por ejemplo: “¿El taller de cerámica es para principiantes?”. Le respondo y le doy el enlace para inscribirse.']],
      ['socias', 'Hacerse socia o socio', ['Cuento qué ventajas tiene ser socia, cuánto cuesta la cuota y cómo darse de alta.', 'Por ejemplo: “¿Las socias tienen descuento en los talleres?”. Se lo explico y, si quiere hacerse socia, os paso sus datos.']],
    ],
  },
  fundacion: {
    pregunta: 'Una fundación',
    intro: ['Una fundación suele tener varios públicos a la vez. Te puedo ayudar con esto:'],
    soluciones: [
      ['becas', 'Las becas y convocatorias', ['Explico qué convocatorias hay, los requisitos, las fechas y los documentos.', 'Por ejemplo: “¿Cuándo se abre la convocatoria de becas?”. Le doy las fechas, los requisitos y el enlace a las bases.']],
      ['colaborar', 'Las colaboraciones', ['Oriento a empresas y personas que quieren colaborar: patrocinio, donaciones o voluntariado.', 'Por ejemplo: “Somos una empresa y queremos patrocinar un proyecto”. Le cuento las opciones y os paso su contacto.']],
      ['proyectos', 'Dar a conocer vuestros proyectos', ['Contesto sobre lo que hacéis: proyectos, resultados y cómo participar.', 'Por ejemplo: “¿Qué hacéis en educación?”. Le resumo vuestros proyectos con palabras sencillas y le llevo a la página de cada uno.']],
    ],
  },
  publica: {
    pregunta: 'Un ayuntamiento o entidad pública',
    intro: ['En una entidad pública la información está, pero repartida en muchas páginas. Te puedo ayudar con esto:'],
    soluciones: [
      ['tramites', 'Los trámites', ['Explico cada trámite paso a paso, qué documentos hacen falta y dónde se presenta, en lenguaje claro.', 'Por ejemplo: “¿Cómo pido la tarjeta de aparcamiento para personas con movilidad reducida?”. Le doy los pasos y el enlace a la sede electrónica.']],
      ['citas', 'Los horarios y la cita previa', ['Contesto sobre horarios de atención, oficinas y cómo pedir cita.', 'Por ejemplo: “¿Hasta qué hora abre la oficina de empadronamiento?”. Se lo digo y le llevo a la cita previa.']],
      ['ayudas', 'Las ayudas y subvenciones', ['Oriento sobre las ayudas abiertas: a quién se dirigen, plazos y requisitos.', 'Por ejemplo: “¿Hay ayudas para rehabilitar mi vivienda?”. Le cuento cuáles hay abiertas y dónde pedirlas.']],
    ],
  },
};

const MISIONES: Record<string, Tema> = {};
for (const [k, m] of Object.entries(SECTORES)) {
  const ids = m.soluciones.map(([id]) => `${k}-${id}`);
  MISIONES[k] = { pregunta: m.pregunta, respuesta: m.intro, siguen: [...ids, 'sectores'] };
  for (const [id, pregunta, respuesta] of m.soluciones) {
    MISIONES[`${k}-${id}`] = { pregunta, respuesta, siguen: [...ids.filter((x) => x !== `${k}-${id}`), 'precio', 'demo'] };
  }
}

export const GUION: { es: Guion } = {
  es: {
    titulo: 'Itza® · Asistente accesible para organizaciones con impacto social',
    descripcion: 'Itza responde las preguntas de quienes visitan la web de tu organización, las 24 horas, con teclado, voz y lector de pantalla. Desde 19 € al mes más IVA.',
    saludo: 'Hola, soy Itza.',
    /* El h1 (Johnny, 04/12/2026): «Hola, soy» y el logotipo de Itza. Debajo,
       el texto con el micrófono dentro (o sin él, si el navegador no tiene
       reconocimiento de voz). */
    saludoH1: 'Hola, soy',
    intro: 'Pregúntame lo que quieras sobre mí.',
    introVoz: 'Lo puedes hacer escribiendo en la barra flotante o con tu voz, presionando aquí:',
    introSinVoz: 'Escríbeme en la barra de abajo.',
    hablarItza: 'Hablar con Itza',
    barra: 'Pregúntame lo que necesites',
    escribe: 'Escribe tu mensaje…',
    enLinea: 'En línea',
    cerrar: 'Cerrar la conversación',
    conversacion: 'Conversación con Itza',
    responder: 'Enviar',
    hablar: 'Hablar', escuchando: 'Escuchando…',
    escribiendo: 'Itza está escribiendo',
    tu: 'Tú:', yo: 'Itza:',
    error: 'Perdona, no me ha llegado bien. ¿Me lo repites? Si sigue fallando, escribe al equipo a proyectos@accesibilidadprimero.com.',
    limite: 'Hasta aquí llega esta demo. Si quieres seguir hablando, el equipo te responde en proyectos@accesibilidadprimero.com.',
    marca: 'Itza · Accesibilidad Primero',
    idioma: 'Idioma', saltar: 'Salta a la conversación', inicio: 'Itza, inicio',
    /* Tras una pregunta escrita a mano, lo que aún no se ha visto. */
    libre: ['que', 'contacto', 'web'],
    /* Sin pastillas al empezar (04/12/2026): aparecen con la conversación. */
    inicioTemas: [],
    temas: {
      que: {
        pregunta: '¿Qué haces?',
        respuesta: [
          'Soy un asistente virtual para la web de tu organización. Vivo en una barra como esta y contesto, por escrito o hablando, a las personas que entran con una duda.',
          'Respondo con vuestra información, a cualquier hora. Cuando algo no lo sé, no me lo invento: lo digo y doy vuestro contacto. Y si alguien quiere que le escribáis, os paso su mensaje.',
          'Puedo estar en tu web de dos maneras:',
        ],
        /* Johnny, 04/12/2026: después de «qué haces», las dos modalidades.
           La de contacto es genérica; la de toda la web lleva a los caminos
           por sector. */
        siguen: ['contacto', 'web'],
      },
      sectores: {
        pregunta: 'Otro tipo de organización',
        respuesta: ['Claro. ¿Cuál se parece más a la tuya?'],
        siguen: ['escuela', 'congreso', 'ong', 'cultural', 'fundacion', 'publica', 'otro'],
      },
      ...MISIONES,
      otro: {
        pregunta: 'Otro tipo',
        respuesta: ['Cuéntame a qué os dedicáis y qué preguntas os llegan más, y te digo cómo te ayudaría.'],
        siguen: [],
      },
      para: {
        pregunta: 'Para qué organizaciones',
        respuesta: [
          'Si sois una asociación, una fundación, una ONG, un centro educativo o un proyecto cultural, probablemente sí.',
          'Estoy pensada para equipos pequeños que reciben muchas preguntas y no tienen a nadie dedicado solo a contestarlas. ¿Te suena?',
        ],
        siguen: ['web', 'contacto', 'precio'],
      },
      web: {
        pregunta: 'Que conteste dudas en toda la web',
        respuesta: [
          'Me quedo en todas las páginas, en una barra como esta, y contesto sobre todo vuestro contenido: horarios, inscripciones, servicios, ayudas.',
          'Cada mes os cuento qué preguntas no supe responder, para que podáis completar la información. Y si alguien quiere hablar con el equipo, os paso su mensaje.',
          'Es Itza en toda la web: 36 € al mes más IVA, y lleva también la versión de contacto.',
          'Para contártelo mejor: ¿en qué tipo de organización me imaginas?',
        ],
        siguen: ['escuela', 'congreso', 'ong', 'cultural', 'fundacion', 'publica', 'otro'],
      },
      contacto: {
        pregunta: 'Que ordene los mensajes de contacto',
        respuesta: [
          'Me pongo en vuestra página de contacto, en lugar del formulario. Pregunto qué necesita la persona, con opciones para que escriba poco, como estoy haciendo contigo.',
          'A vosotros os llega cada mensaje ordenado, con lo que busca y sus datos, y podéis responder más rápido.',
          'Es Itza Contacto: 19 € al mes más IVA.',
        ],
        siguen: ['precio', 'puesta', 'demo'],
      },
      precio: {
        pregunta: 'Ver precios',
        respuesta: [
          'Itza Contacto cuesta 19 € al mes más IVA. Itza en toda la web, 36 €. Si pagáis el año entero, 228 € o 432 €.',
          'En las dos entran hasta 1.000 conversaciones al mes. Para que te hagas una idea, una asociación pequeña suele tener unas 100.',
          'Ponerme en marcha cuesta 360 €, y no los pagas si te quedas conmigo un año.',
        ],
        siguen: ['puesta', 'permanencia', 'conversacion'],
      },
      puesta: {
        pregunta: 'Cómo la ponemos en marcha',
        respuesta: [
          'Empezamos con una videollamada para entender qué preguntas os llegan y qué queréis que conteste.',
          'Después leo vuestra web, el equipo prepara lo que tengo que saber y lo repasáis con calma. Configuramos mi nombre, vuestros colores y el mensaje de bienvenida, y me probamos con teclado y lector de pantalla antes de publicar.',
          'Os dejamos también un texto para vuestra política de privacidad y media hora de formación. En unos 5 días laborables estoy contestando.',
        ],
        siguen: ['permanencia', 'como', 'demo'],
      },
      permanencia: {
        pregunta: 'Permanencia y baja',
        respuesta: [
          'Es lo que pedimos, porque la puesta en marcha va incluida y es el trabajo más grande.',
          'Si necesitas darme de baja antes, solo pagas la parte de la puesta en marcha que falta. Sin más letra pequeña.',
        ],
        siguen: ['conversacion', 'actualizar', 'demo'],
      },
      conversacion: {
        pregunta: 'Qué cuenta como conversación',
        respuesta: [
          'Cada vez que alguien habla conmigo, de la primera pregunta a la última. No cuenta cada mensaje.',
          'Si algún mes pasáis de 1.000, las de más van a 0,01 € cada una. Sería una buena señal: muchas personas os están buscando.',
        ],
        siguen: ['actualizar', 'datos', 'demo'],
      },
      como: {
        pregunta: 'Sin equipo técnico',
        respuesta: [
          'Para vosotros, no. No necesitáis a nadie técnico.',
          'Nos dais la dirección de vuestra web, yo la leo, y el equipo de Accesibilidad Primero lo prepara y lo instala. Vosotros solo repasáis que lo que digo sea correcto.',
        ],
        siguen: ['actualizar', 'idiomas', 'precio'],
      },
      actualizar: {
        pregunta: 'Si cambia vuestra web',
        respuesta: [
          'No leo vuestra web en tiempo real, así que cuando cambiáis algo importante nos lo decís y lo pongo al día.',
          'Una actualización de hasta 10 páginas cuesta 60 €. Si la web es nueva o cambia entera, 180 €.',
        ],
        siguen: ['datos', 'accesible', 'demo'],
      },
      accesible: {
        pregunta: 'Accesible para todas las personas',
        respuesta: [
          'Es lo primero que se pensó al diseñarme. Un chat que solo funciona con ratón deja fuera justo a quien más necesita ayuda.',
          'Me puedes usar entera con teclado, el lector de pantalla anuncia cada respuesta, me puedes hablar y escuchar, y si prefieres menos movimiento, lo respeto. Estoy hecha con las WCAG 2.2 AA y probada antes de publicarme.',
        ],
        siguen: ['idiomas', 'datos', 'demo'],
      },
      idiomas: {
        pregunta: 'En tres idiomas',
        respuesta: ['Contesto por escrito en castellano, catalán o inglés, en el idioma en que me escriban. Hablando, de momento en castellano.'],
        siguen: ['datos', 'precio', 'demo'],
      },
      datos: {
        pregunta: 'Privacidad y datos',
        respuesta: [
          'Para contestar, envío la pregunta a la IA de Anthropic a través del servidor del estudio. No guardo las conversaciones.',
          'Solo cuando alguien quiere que le escribáis, os llega su nombre, su correo y lo que me ha contado.',
        ],
        siguen: ['precio', 'demo'],
      },
      demo: {
        pregunta: 'Verlo en mi web',
        respuesta: [
          'Me alegra. Lo más fácil es que hables un rato con el equipo y te enseñen cómo quedaría en vuestra web.',
          'Puedes escribirles o reservar directamente una llamada de 20 minutos.',
        ],
        siguen: [],
        enlaces: [
          { texto: 'Escribir a proyectos@accesibilidadprimero.com', href: 'mailto:proyectos@accesibilidadprimero.com' },
          { texto: 'Concertar una llamada', href: 'https://calendar.app.google/dQSj4D7tNMUHkrLn7' },
        ],
      },
    },
  },
};

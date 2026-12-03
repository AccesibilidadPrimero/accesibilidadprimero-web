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
  saludo: string; barra: string; escribe: string; enLinea: string; cerrar: string; conversacion: string;
  responder: string; hablar: string; escuchando: string; escribiendo: string; tu: string; yo: string;
  error: string; limite: string; marca: string; idioma: string; saltar: string; inicio: string;
  libre: string[];
  inicioTemas: string[];
  temas: Record<string, Tema>;
}

export const GUION: { es: Guion } = {
  es: {
    titulo: 'Itza® · Asistente accesible para organizaciones con impacto social',
    descripcion: 'Itza responde las preguntas de quienes visitan la web de tu organización, las 24 horas, con teclado, voz y lector de pantalla. Desde 19 € al mes más IVA.',
    saludo: 'Hola, soy Itza. Pregúntame lo que quieras sobre mí.',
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
    libre: ['web', 'contacto', 'demo'],
    inicioTemas: ['que', 'web', 'contacto', 'precio', 'accesible'],
    temas: {
      que: {
        pregunta: '¿Qué haces?',
        respuesta: [
          'Soy un asistente virtual para la web de tu organización. Vivo en una barra como esta y contesto, por escrito o hablando, a las personas que entran con una duda.',
          'Respondo con vuestra información, a cualquier hora. Cuando algo no lo sé, no me lo invento: lo digo y doy vuestro contacto. Y si alguien quiere que le escribáis, os paso su mensaje.',
          'Para contártelo mejor: ¿en qué tipo de organización me imaginas?',
        ],
        siguen: ['escuela', 'congreso', 'ong', 'cultural', 'fundacion', 'publica', 'otro'],
      },
      sectores: {
        pregunta: 'Otro tipo de organización',
        respuesta: ['Claro. ¿Cuál se parece más a la tuya?'],
        siguen: ['escuela', 'congreso', 'ong', 'cultural', 'fundacion', 'publica', 'otro'],
      },
      escuela: {
        pregunta: 'Una escuela o academia',
        respuesta: [
          'En una escuela las preguntas casi siempre son las mismas, y llegan todas a la vez cuando se abre la matrícula.',
          'Por ejemplo, alguien me escribe: “¿Quedan plazas en el curso de inglés de enero?”. Le digo si hay plazas, el horario, el precio y cómo apuntarse, y si quiere hablar con secretaría, os paso su mensaje.',
          'Así el teléfono de secretaría descansa un poco.',
        ],
        siguen: ['web', 'contacto', 'sectores'],
      },
      congreso: {
        pregunta: 'Un congreso',
        respuesta: [
          'En un congreso hay mucha información y poco tiempo: programa, tarifas, plazos, cómo llegar. Y cada persona busca solo lo suyo.',
          'Por ejemplo: “Soy estudiante, ¿qué tarifa me toca y hasta cuándo puedo enviar mi comunicación?”. Le respondo con su tarifa, la fecha límite y dónde se inscribe, sin que tenga que leerse toda la web.',
          'Y en inglés, si quien pregunta viene de fuera.',
        ],
        siguen: ['web', 'contacto', 'sectores'],
      },
      ong: {
        pregunta: 'Una ONG',
        respuesta: [
          'En una ONG escriben personas muy distintas: quien necesita ayuda, quien quiere ser voluntaria y quien quiere colaborar con una donación.',
          'Por ejemplo: “Me gustaría hacer voluntariado los fines de semana, ¿cómo empiezo?”. Le cuento qué programas hay, qué se necesita y le ofrezco dejar sus datos para que el equipo le llame.',
          'A quien llega con una urgencia, le doy enseguida el teléfono o el lugar donde atendéis.',
        ],
        siguen: ['web', 'contacto', 'sectores'],
      },
      cultural: {
        pregunta: 'Una asociación cultural',
        respuesta: [
          'En una asociación cultural casi siempre preguntan por lo próximo: qué hay esta semana, cuánto cuesta y si hay que reservar.',
          'Por ejemplo: “¿El taller de cerámica del sábado es para principiantes?”. Le explico a quién va dirigido, el horario y cómo apuntarse, y si es socia, si tiene descuento.',
          'Vosotros seguís con la programación, y yo atiendo las dudas.',
        ],
        siguen: ['web', 'contacto', 'sectores'],
      },
      fundacion: {
        pregunta: 'Una fundación',
        respuesta: [
          'Una fundación suele tener varios públicos a la vez: quien busca una beca o una ayuda, quien quiere colaborar y quien quiere conocer vuestro trabajo.',
          'Por ejemplo: “¿Cuándo se abre la convocatoria de becas y qué documentos necesito?”. Le doy las fechas, los requisitos y el enlace a las bases, y si tiene un caso especial, os paso su consulta.',
        ],
        siguen: ['web', 'contacto', 'sectores'],
      },
      publica: {
        pregunta: 'Un ayuntamiento o entidad pública',
        respuesta: [
          'En una entidad pública lo difícil suele ser encontrar el trámite. La información está, pero repartida en muchas páginas.',
          'Por ejemplo: “¿Cómo pido la tarjeta de aparcamiento para personas con movilidad reducida?”. Le explico los pasos, qué documentos llevar y dónde se presenta, en lenguaje claro.',
          'Y estoy hecha con las WCAG 2.2 en el nivel AA, el que la ley pide a las webs públicas.',
        ],
        siguen: ['web', 'contacto', 'sectores'],
      },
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
        ],
        siguen: ['puesta', 'contacto', 'demo'],
      },
      contacto: {
        pregunta: 'Que ordene los mensajes de contacto',
        respuesta: [
          'Me pongo en vuestra página de contacto, en lugar del formulario. Pregunto qué necesita la persona, con opciones para que escriba poco, como estoy haciendo contigo.',
          'A vosotros os llega cada mensaje ordenado, con lo que busca y sus datos, y podéis responder más rápido.',
          'Es Itza Contacto: 19 € al mes más IVA.',
        ],
        siguen: ['puesta', 'web', 'demo'],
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

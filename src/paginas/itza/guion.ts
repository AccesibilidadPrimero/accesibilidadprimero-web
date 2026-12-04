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
/* Textos revisados el 04/12/2026 (Johnny, pasados por otra revisión de
   tono). La pastilla es también lo que «dice» la persona en su burbuja. */
const SECTORES: Record<string, Mision> = {
  escuela: {
    pregunta: 'Ver ejemplos para escuelas y academias',
    intro: ['Cuando abrís la matrícula, puede que varias personas os hagan la misma pregunta el mismo día. Puedo explicarles cómo apuntarse, qué horario tiene un curso o qué necesitan para entrar. ¿Por dónde empezamos?'],
    soluciones: [
      ['inscripciones', 'Orientar sobre la matrícula', ['Si alguien me pregunta “¿Cómo me apunto al curso de inglés de enero?”, le explico los pasos, le digo cuánto cuesta y le doy el enlace a la matrícula.', 'También puedo indicarle el plazo y si quedan plazas, según vuestra información. Si necesita ayuda para terminar, os paso su mensaje con sus datos.']],
      ['horarios', 'Consultar horarios y calendario', ['“¿El viernes 6 hay clase?” Si la respuesta está en vuestro calendario, puedo dársela en el momento, incluso cuando secretaría está cerrada.', 'También puedo decirle a qué hora empieza una clase, cuándo hay exámenes o en qué horario puede hablar con secretaría.']],
      ['requisitos', 'Consultar requisitos de acceso', ['Si alguien me pregunta “¿Necesito un certificado de nivel para entrar en B2?”, le explico qué nivel pedís y qué documentos tiene que presentar.', 'También puedo aclarar si hay prueba de acceso o descuentos. Si su caso necesita que lo veáis vosotros, os paso la consulta.']],
    ],
  },
  congreso: {
    pregunta: 'Ver ejemplos para congresos',
    intro: ['Quien está pensando en inscribirse quizá quiera saber cuánto le costará. Quien ya se ha inscrito puede que solo necesite encontrar su sala. Puedo ayudar en ambos momentos.'],
    soluciones: [
      ['tarifas', 'Consultar tarifas de inscripción', ['“Soy estudiante y socia, ¿qué tarifa me corresponde?” Con la información que me dais, puedo decirle cuánto le cuesta inscribirse y dónde se paga.', 'También le explico cómo hacer la inscripción y hasta qué fecha tiene de plazo.']],
      ['programa', 'Consultar el programa', ['Si alguien me pregunta “¿A qué hora es la mesa sobre inclusión?”, le digo cuándo empieza, en qué sala se celebra y quién participa.', 'También puedo ayudar a quien quiera presentar una comunicación y necesite saber hasta cuándo puede enviarla.']],
      ['viaje', 'Preparar la visita a la sede', ['Puedo explicar cómo llegar, qué hoteles recomendáis y qué encontrará cada persona al llegar a la sede. También puedo responder por escrito en inglés.', 'Si alguien me pregunta “¿Puedo entrar con mi silla de ruedas?”, le contesto con la información que me habéis dado sobre el acceso. Si me falta ese dato, os paso la pregunta.']],
    ],
  },
  ong: {
    pregunta: 'Ver ejemplos para ONG',
    intro: ['Si alguien os escribe para ofrecer ayuda, puedo orientarle sobre voluntariado o donaciones. Si es esa persona la que necesita apoyo, le explico cómo pedíroslo. ¿Qué caso te gustaría ver?'],
    soluciones: [
      ['voluntariado', 'Orientar sobre voluntariado', ['Si alguien me dice “Me gustaría ayudar los fines de semana”, le cuento en cuáles de vuestros programas podría participar, qué necesita y cómo empezar.', 'Si le interesa, le propongo dejar sus datos para que podáis llamarle.']],
      ['donaciones', 'Orientar sobre donaciones y altas', ['Puedo explicar cómo hacerse socio o socia, hacer una donación puntual o colaborar desde una empresa.', 'Si me preguntan “¿Puedo desgravar si dono 50 € al año?”, respondo con lo que vosotros hayáis indicado y doy el enlace para donar.']],
      ['atencion', 'Orientar a quien necesita ayuda', ['Si alguien me escribe “Necesito ayuda con el alquiler, ¿me podéis atender?”, le explico qué programa tenéis, a quién va dirigido y dónde y cuándo atendéis.', 'También le cuento cómo pedir cita. Si necesita ayuda urgente, le doy enseguida vuestro teléfono.']],
    ],
  },
  cultural: {
    pregunta: 'Ver ejemplos para asociaciones culturales',
    intro: ['Si alguien entra en vuestra web para hacer planes, puedo contarle qué habéis programado o cómo apuntarse a un taller. También puedo ayudar a quien quiera formar parte de la asociación.'],
    soluciones: [
      ['agenda', 'Consultar la agenda cultural', ['“¿Qué actividades hay este sábado para niñas y niños?” Puedo contarle qué habéis preparado, a qué hora empieza cada actividad y dónde se hace.', 'Con vuestra información, también le digo si hace falta reservar y si quedan plazas.']],
      ['talleres', 'Orientar sobre talleres', ['Si alguien me pregunta “¿El taller de cerámica es para principiantes?”, le explico a quién va dirigido y qué tiene que llevar.', 'Si le apetece apuntarse, le doy el enlace de inscripción.']],
      ['socias', 'Explicar cómo asociarse', ['“¿Las socias tienen descuento en los talleres?” Puedo explicar qué ventajas ofrecéis, cuánto cuesta la cuota y cómo darse de alta.', 'Si esa persona quiere asociarse, os paso sus datos.']],
    ],
  },
  fundacion: {
    pregunta: 'Ver ejemplos para fundaciones',
    intro: ['Puedo ayudar a quien llega buscando una beca, a una empresa que quiere colaborar o a quien tiene curiosidad por uno de vuestros proyectos. ¿Qué ejemplo te interesa?'],
    soluciones: [
      ['becas', 'Consultar becas y convocatorias', ['Si alguien me pregunta “¿Cuándo se abre la convocatoria de becas?”, le doy las fechas y el enlace a las bases.', 'También puedo orientarle si aún está buscando una convocatoria. Le cuento cuáles tenéis, qué requisitos pedís y qué documentos tiene que preparar.']],
      ['colaborar', 'Explorar formas de colaboración', ['Si alguien me escribe “Somos una empresa y queremos patrocinar un proyecto”, le cuento qué opciones ofrecéis y os paso su contacto.', 'También puedo orientar a las personas que quieran colaborar con una donación o como voluntarias.']],
      ['proyectos', 'Dar a conocer los proyectos', ['Si alguien me pregunta “¿Qué hacéis en educación?”, le cuento en pocas palabras en qué proyectos trabajáis y le doy el enlace a cada uno.', 'También puedo explicarle qué resultados habéis conseguido y cómo puede participar.']],
    ],
  },
  publica: {
    pregunta: 'Ver ejemplos para entidades públicas',
    intro: ['Si alguien entra en vuestra web para pedir una ayuda o hacer un trámite, puedo explicarle por dónde empezar. Si necesita ir a una oficina, también le ayudo a encontrar el horario y la cita previa.'],
    soluciones: [
      ['tramites', 'Guiar en un trámite', ['Si me preguntan “¿Cómo pido la tarjeta de aparcamiento para personas con movilidad reducida?”, explico los pasos con palabras sencillas.', 'Indico qué documentos hacen falta, dónde se presenta la solicitud y cuál es el enlace a vuestra sede electrónica.']],
      ['citas', 'Consultar horarios y cita previa', ['“¿Hasta qué hora abre la oficina de empadronamiento?” Puedo decirle a qué hora cierra y darle el enlace para pedir cita.', 'Si aún no sabe a qué oficina acudir, también puedo orientarle.']],
      ['ayudas', 'Consultar ayudas y subvenciones', ['Si alguien me pregunta “¿Hay ayudas para rehabilitar mi vivienda?”, le cuento cuáles están abiertas y a quién van dirigidas.', 'Le explico los requisitos, hasta cuándo puede presentar la solicitud y dónde hacerlo.']],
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
    descripcion: 'Respondo a quienes visitan vuestra web las 24 horas. Pueden escribirme, hablarme o usar un lector de pantalla. Desde 19 € al mes más IVA.',
    saludo: 'Hola, soy Itza.',
    /* El h1 (Johnny, 04/12/2026): «Hola, soy» y el logotipo de Itza. Debajo,
       el texto con el micrófono dentro (o sin él, si el navegador no tiene
       reconocimiento de voz). Estas dos frases son las que dictó Johnny: la
       revisión de tono proponía otras (ver PR). */
    saludoH1: 'Hola, soy',
    intro: 'Pregúntame lo que quieras sobre mí.',
    introVoz: 'Lo puedes hacer escribiendo en la barra flotante o con tu voz, presionando aquí:',
    introSinVoz: 'Escríbeme en la barra de conversación.',
    hablarItza: 'Hablar con Itza',
    barra: 'Pregúntame lo que necesites',
    escribe: 'Escribe tu mensaje…',
    enLinea: 'En línea',
    cerrar: 'Cerrar la conversación',
    conversacion: 'Conversación con Itza',
    responder: 'Enviar',
    hablar: 'Hablar', escuchando: 'Escuchando…',
    escribiendo: 'Estoy escribiendo…',
    tu: 'Tú:', yo: 'Itza:',
    error: 'No me ha llegado tu mensaje. ¿Puedes enviármelo otra vez? Si vuelve a fallar, puedes escribir a mi equipo en proyectos@accesibilidadprimero.com.',
    limite: 'Has llegado al límite de preguntas de esta prueba. Si te queda alguna duda, puedes escribir a mi equipo en proyectos@accesibilidadprimero.com.',
    marca: 'Itza · Accesibilidad Primero',
    idioma: 'Idioma', saltar: 'Salta a la conversación', inicio: 'Itza, inicio',
    /* Tras una pregunta escrita a mano, lo que aún no se ha visto. */
    libre: ['que', 'contacto', 'web'],
    /* Sin pastillas al empezar (04/12/2026): aparecen con la conversación. */
    inicioTemas: [],
    temas: {
      que: {
        pregunta: 'Conocer a Itza',
        respuesta: [
          'Me encontrarás en una barra como esta. Si alguien entra en vuestra web con una duda, le contesto por escrito o por voz, a cualquier hora.',
          'Para responder, uso vuestra información. Si me falta un dato, lo digo y le doy vuestro contacto. Si prefiere que le escribáis, os paso su mensaje.',
          'Puedo atender a las personas en vuestra página de contacto o acompañarlas por toda la web. ¿Qué te interesa más?',
        ],
        /* Johnny, 04/12/2026: después de «qué haces», las dos modalidades.
           La de contacto es genérica; la de toda la web lleva a los caminos
           por sector. */
        siguen: ['contacto', 'web'],
      },
      sectores: {
        pregunta: 'Ver otras organizaciones',
        respuesta: ['¿Dónde te gustaría verme en acción? Elige una organización y te cuento qué preguntas podría atender allí.'],
        siguen: ['escuela', 'congreso', 'ong', 'cultural', 'fundacion', 'publica', 'otro'],
      },
      ...MISIONES,
      otro: {
        pregunta: 'Contar mi caso',
        respuesta: ['¿A qué os dedicáis y qué os suelen preguntar? Cuéntamelo con tus palabras y te digo cómo podría ayudaros.'],
        siguen: [],
      },
      para: {
        pregunta: 'Ver a quién puede ayudar Itza',
        respuesta: [
          'Puedo echaros una mano si sois un equipo pequeño, os llegan muchas preguntas y nadie se dedica solo a responderlas.',
          'Quizá trabajes en un centro educativo, un congreso, una ONG, una asociación cultural, una fundación o una entidad pública. En todos esos casos puedo atender vuestro contacto o resolver dudas en toda la web.',
        ],
        siguen: ['web', 'contacto', 'precio'],
      },
      contacto: {
        pregunta: 'Organizar los mensajes de contacto',
        respuesta: [
          'En vuestra página de contacto, ocupo el lugar del formulario. Pregunto a cada persona qué necesita y le doy opciones para que tenga que escribir menos.',
          'A vosotros os llega un mensaje con sus datos y el motivo de la consulta. Así podéis ir directamente a lo que necesita y responderle antes.',
          'Esta opción se llama Itza Contacto y cuesta 19 € al mes más IVA.',
        ],
        siguen: ['precio', 'puesta', 'demo'],
      },
      web: {
        pregunta: 'Resolver dudas en toda la web',
        respuesta: [
          'Puedo acompañar a quien os visita en cualquiera de vuestras páginas. Si busca un horario, quiere inscribirse o tiene dudas sobre un servicio o una ayuda, le contesto con vuestra información.',
          'Si quiere hablar con vosotros, os paso su mensaje. Y cada mes os cuento qué preguntas me quedaron por responder, para que podáis completar esa información.',
          /* La revisión decía «también me encargo del contacto por 36 €», que
             se podía leer como que el contacto cuesta 36 €. */
          'Itza en toda la web cuesta 36 € al mes más IVA, y también me encargo de vuestro contacto.',
          'Elige el tipo de organización que más se parezca a la vuestra y te doy un ejemplo.',
        ],
        siguen: ['escuela', 'congreso', 'ong', 'cultural', 'fundacion', 'publica', 'otro'],
      },
      precio: {
        pregunta: 'Ver precios de Itza',
        respuesta: [
          'Con Itza Contacto, organizo vuestros mensajes por 19 € al mes más IVA. Si pagáis el año entero, son 228 €.',
          'Con Itza en toda la web, también respondo en todas vuestras páginas por 36 € al mes más IVA. Si pagáis el año entero, son 432 €.',
          'En ambos casos, atiendo hasta 1.000 conversaciones al mes dentro del precio. Para que te hagas una idea, una asociación pequeña suele tener unas 100.',
          'La puesta en marcha cuesta 360 €. Si os quedáis conmigo un año, la puesta en marcha está incluida.',
        ],
        siguen: ['puesta', 'permanencia', 'conversacion'],
      },
      puesta: {
        pregunta: 'Ver cómo se instala',
        respuesta: [
          'En una videollamada, mi equipo os pregunta qué dudas os llegan y cuáles queréis que atienda. Después leo vuestra web y el equipo prepara mis respuestas para que podáis revisarlas con calma.',
          'Antes de que empiece a atender, mi equipo configura mi nombre, vuestros colores y mi saludo. También comprueba que puedas hablar conmigo usando el teclado o un lector de pantalla.',
          'Os dejamos un texto para vuestra política de privacidad y os dedicamos media hora de formación. En unos 5 días laborables ya estoy respondiendo en vuestra web.',
        ],
        siguen: ['permanencia', 'como', 'demo'],
      },
      permanencia: {
        pregunta: 'Consultar permanencia y baja',
        respuesta: [
          'Os pedimos un año de permanencia para incluir la puesta en marcha, que es cuando mi equipo hace la mayor parte del trabajo.',
          'Si necesitáis darme de baja antes de que termine el año, solo pagáis la parte pendiente de la puesta en marcha.',
        ],
        siguen: ['conversacion', 'actualizar', 'demo'],
      },
      conversacion: {
        pregunta: 'Entender el límite mensual',
        respuesta: [
          'Cuento una conversación desde que una persona me hace la primera pregunta hasta que termina de hablar conmigo. Puede enviarme varios mensajes y todos cuentan como una sola conversación.',
          'Si en un mes pasáis de 1.000 conversaciones, cada conversación de más cuesta 0,01 €.',
        ],
        siguen: ['actualizar', 'datos', 'demo'],
      },
      como: {
        pregunta: 'Instalar Itza sin equipo técnico',
        respuesta: [
          'De instalarme se encarga mi equipo, en Accesibilidad Primero. Podéis contar conmigo aunque no tengáis a nadie con conocimientos técnicos.',
          'Vosotros nos dais la dirección de la web y yo leo el contenido. Mi equipo lo prepara todo y vosotros revisáis que mis respuestas sean correctas.',
        ],
        siguen: ['actualizar', 'idiomas', 'precio'],
      },
      actualizar: {
        pregunta: 'Actualizar la información de la web',
        respuesta: [
          'Si cambiáis algo importante en vuestra web, avisad a mi equipo para que pueda responder con la información nueva. Por mi cuenta no veo los cambios en el momento en que los publicáis.',
          'Actualizar mi información cuesta 60 € si el cambio abarca hasta 10 páginas. Si la web es nueva o cambia entera, cuesta 180 €.',
        ],
        siguen: ['datos', 'accesible', 'demo'],
      },
      accesible: {
        pregunta: 'Explorar las opciones de accesibilidad',
        respuesta: [
          'Puedes conversar conmigo de principio a fin usando solo el teclado. Si usas un lector de pantalla, te anuncia cada respuesta que doy.',
          'Si te resulta más cómodo, puedes hablarme y escuchar mis respuestas. Si has elegido ver menos movimiento en pantalla, respeto esa preferencia.',
          'Mi equipo me ha diseñado siguiendo las pautas de accesibilidad WCAG 2.2, nivel AA, y comprueba cómo funciono antes de ponerme en vuestra web.',
        ],
        siguen: ['idiomas', 'datos', 'demo'],
      },
      idiomas: {
        pregunta: 'Consultar los idiomas',
        respuesta: ['Si me escribes en castellano, catalán o inglés, te respondo en ese mismo idioma. Si prefieres hablarme, de momento puedo conversar por voz en castellano.'],
        siguen: ['datos', 'precio', 'demo'],
      },
      datos: {
        pregunta: 'Saber qué pasa con los datos',
        respuesta: [
          'Para responderte, envío tu pregunta a la inteligencia artificial de Anthropic. Lo hago a través del servidor del estudio. No guardo nuestras conversaciones.',
          'Solo si alguien quiere que le escribáis os hago llegar su nombre, su correo y lo que me ha contado.',
        ],
        siguen: ['precio', 'demo'],
      },
      demo: {
        pregunta: 'Ver Itza en mi web',
        respuesta: ['Si te gustaría verme en vuestra web, mi equipo puede enseñarte cómo quedaría. Puedes escribirles un correo o reservar una llamada de 20 minutos.'],
        siguen: [],
        enlaces: [
          { texto: 'Escribir a proyectos@accesibilidadprimero.com', href: 'mailto:proyectos@accesibilidadprimero.com' },
          { texto: 'Reservar una llamada de 20 minutos', href: 'https://calendar.app.google/dQSj4D7tNMUHkrLn7' },
        ],
      },
    },
  },
};

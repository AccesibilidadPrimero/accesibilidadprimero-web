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
    libre: ['precio', 'versiones', 'demo'],
    inicioTemas: ['que', 'para', 'versiones', 'precio', 'accesible'],
    temas: {
      que: {
        pregunta: '¿Qué haces?',
        respuesta: [
          'Contesto a las personas que entran en la web de tu organización y tienen una duda: cómo apuntarse, qué horario tenéis, si quedan plazas, si hay becas.',
          'Seguro que en tu equipo respondéis esas mismas preguntas muchas veces a la semana. Yo las contesto a cualquier hora, con vuestra información, y así tenéis más tiempo para lo demás.',
          'Y cuando algo no lo sé, no me lo invento: lo digo y doy vuestro contacto.',
        ],
        siguen: ['para', 'versiones', 'precio'],
      },
      para: {
        pregunta: '¿Es para mi organización?',
        respuesta: [
          'Si sois una asociación, una fundación, una ONG, un centro educativo o un proyecto cultural, probablemente sí.',
          'Estoy pensada para equipos pequeños que reciben muchas preguntas y no tienen a nadie dedicado solo a contestarlas. ¿Te suena?',
        ],
        siguen: ['versiones', 'como', 'precio'],
      },
      versiones: {
        pregunta: '¿Cómo me usaríais?',
        respuesta: [
          'Hay dos maneras, según lo que necesites.',
          'Si lo que quieres es que las personas os escriban mejor, me pones en tu página de contacto en lugar del formulario. Pregunto qué necesita la persona, con opciones como estas para que escriba poco, y te llega su mensaje ordenado. Es Itza Contacto.',
          'Si además quieres que resuelva dudas, estoy en todas las páginas, como ahora, contestando sobre todo vuestro contenido. Y te cuento qué preguntas no supe responder, para que podáis completarlo. Es Itza en toda la web, y lleva también la de contacto.',
        ],
        siguen: ['precio', 'como', 'accesible'],
      },
      precio: {
        pregunta: '¿Cuánto cuesta?',
        respuesta: [
          'Itza Contacto cuesta 19 € al mes más IVA. Itza en toda la web, 36 €. Si pagáis el año entero, 228 € o 432 €.',
          'En las dos entran hasta 1.000 conversaciones al mes. Para que te hagas una idea, una asociación pequeña suele tener unas 100.',
          'Ponerme en marcha cuesta 360 €, y no los pagas si te quedas conmigo un año.',
        ],
        siguen: ['puesta', 'permanencia', 'conversacion'],
      },
      puesta: {
        pregunta: '¿Qué hacéis para ponerla en marcha?',
        respuesta: [
          'Empezamos con una videollamada para entender qué preguntas os llegan y qué queréis que conteste.',
          'Después leo vuestra web, el equipo prepara lo que tengo que saber y lo repasáis con calma. Configuramos mi nombre, vuestros colores y el mensaje de bienvenida, y me probamos con teclado y lector de pantalla antes de publicar.',
          'Os dejamos también un texto para vuestra política de privacidad y media hora de formación. En unos 5 días laborables estoy contestando.',
        ],
        siguen: ['permanencia', 'como', 'demo'],
      },
      permanencia: {
        pregunta: '¿Tengo que quedarme un año?',
        respuesta: [
          'Es lo que pedimos, porque la puesta en marcha va incluida y es el trabajo más grande.',
          'Si necesitas darme de baja antes, solo pagas la parte de la puesta en marcha que falta. Sin más letra pequeña.',
        ],
        siguen: ['conversacion', 'actualizar', 'demo'],
      },
      conversacion: {
        pregunta: '¿Qué cuenta como conversación?',
        respuesta: [
          'Cada vez que alguien habla conmigo, de la primera pregunta a la última. No cuenta cada mensaje.',
          'Si algún mes pasáis de 1.000, las de más van a 0,01 € cada una. Sería una buena señal: muchas personas os están buscando.',
        ],
        siguen: ['actualizar', 'datos', 'demo'],
      },
      como: {
        pregunta: '¿Es complicado?',
        respuesta: [
          'Para vosotros, no. No necesitáis a nadie técnico.',
          'Nos dais la dirección de vuestra web, yo la leo, y el equipo de Accesibilidad Primero lo prepara y lo instala. Vosotros solo repasáis que lo que digo sea correcto.',
        ],
        siguen: ['actualizar', 'idiomas', 'precio'],
      },
      actualizar: {
        pregunta: '¿Y si cambia mi web?',
        respuesta: [
          'No leo vuestra web en tiempo real, así que cuando cambiáis algo importante nos lo decís y lo pongo al día.',
          'Una actualización de hasta 10 páginas cuesta 60 €. Si la web es nueva o cambia entera, 180 €.',
        ],
        siguen: ['datos', 'accesible', 'demo'],
      },
      accesible: {
        pregunta: '¿Eres accesible?',
        respuesta: [
          'Es lo primero que se pensó al diseñarme. Un chat que solo funciona con ratón deja fuera justo a quien más necesita ayuda.',
          'Me puedes usar entera con teclado, el lector de pantalla anuncia cada respuesta, me puedes hablar y escuchar, y si prefieres menos movimiento, lo respeto. Estoy hecha con las WCAG 2.2 AA y probada antes de publicarme.',
        ],
        siguen: ['idiomas', 'datos', 'demo'],
      },
      idiomas: {
        pregunta: '¿Hablas otros idiomas?',
        respuesta: ['Contesto por escrito en castellano, catalán o inglés, en el idioma en que me escriban. Hablando, de momento en castellano.'],
        siguen: ['datos', 'precio', 'demo'],
      },
      datos: {
        pregunta: '¿Qué pasa con los datos?',
        respuesta: [
          'Para contestar, envío la pregunta a la IA de Anthropic a través del servidor del estudio. No guardo las conversaciones.',
          'Solo cuando alguien quiere que le escribáis, os llega su nombre, su correo y lo que me ha contado.',
        ],
        siguen: ['precio', 'demo'],
      },
      demo: {
        pregunta: 'Quiero verlo en mi web',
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

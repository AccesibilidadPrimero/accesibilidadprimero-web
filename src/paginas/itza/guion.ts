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
    error: 'No he podido responder. Prueba otra vez o escríbenos a proyectos@accesibilidadprimero.com.',
    limite: 'Hemos llegado al límite de esta demo. Si quieres saber más, escríbenos a proyectos@accesibilidadprimero.com.',
    marca: 'Itza · Accesibilidad Primero',
    idioma: 'Idioma', saltar: 'Salta a la conversación', inicio: 'Itza, inicio',
    /* Tras una pregunta escrita a mano, lo que aún no se ha visto. */
    libre: ['precio', 'versiones', 'demo'],
    inicioTemas: ['que', 'versiones', 'precio', 'como', 'accesible'],
    temas: {
      que: {
        pregunta: '¿Qué haces?',
        respuesta: [
          'Respondo las preguntas de quien visita la web de tu organización, las 24 horas: cómo apuntarse, qué servicios hay, horarios, plazas, becas.',
          'Lo que no sé, no me lo invento: lo digo y ofrezco el contacto del equipo. Y si alguien quiere que le escribáis, recojo su nombre y su correo.',
        ],
        siguen: ['para', 'versiones', 'precio'],
      },
      para: {
        pregunta: '¿Para quién eres?',
        respuesta: ['Para asociaciones, fundaciones, ONG, centros educativos, escuelas y proyectos culturales. Equipos pequeños que reciben muchas preguntas y tienen poco tiempo para contestarlas.'],
        siguen: ['versiones', 'como', 'precio'],
      },
      versiones: {
        pregunta: '¿Qué versiones hay?',
        respuesta: [
          'Dos. Itza Contacto: estoy en tu página de contacto, en lugar del formulario. Pregunto qué necesita la persona, con opciones como estas, y te envío su mensaje.',
          'Itza en toda la web: una barra como esta en todas las páginas. Respondo sobre todo vuestro contenido, recojo contactos y te digo qué preguntas no supe responder. Incluye también la versión Contacto.',
        ],
        siguen: ['precio', 'como', 'accesible'],
      },
      precio: {
        pregunta: '¿Cuánto cuestas?',
        respuesta: [
          'Itza Contacto: 19 € al mes + IVA, o 228 € al año.',
          'Itza en toda la web: 36 € al mes + IVA, o 432 € al año.',
          'Las dos incluyen hasta 1.000 conversaciones al mes; las de más, a 0,01 € cada una. La puesta en marcha son 360 €, incluida si te quedas un año.',
        ],
        siguen: ['puesta', 'permanencia', 'conversacion'],
      },
      puesta: {
        pregunta: '¿Qué incluye la puesta en marcha?',
        respuesta: [
          'Una videollamada para decidir qué debo responder, la lectura de tu web y la redacción de lo que sé, una ronda de correcciones contigo, la configuración, las pruebas con teclado y lector de pantalla, un texto modelo para tu política de privacidad y 30 minutos de formación para tu equipo.',
          'En unos 5 días laborables estoy funcionando.',
        ],
        siguen: ['permanencia', 'como', 'demo'],
      },
      permanencia: {
        pregunta: '¿Hay permanencia?',
        respuesta: ['Sí, de un año, porque la puesta en marcha va incluida. Si me das de baja antes, pagas la parte de la puesta en marcha que falta. Con el pago anual, el servicio termina al acabar el año pagado.'],
        siguen: ['conversacion', 'actualizar', 'demo'],
      },
      conversacion: {
        pregunta: '¿Qué es una conversación?',
        respuesta: ['La visita de una persona que habla conmigo, de la primera pregunta a la última, no cada mensaje. Una asociación pequeña suele estar más cerca de 100 al mes que de 1.000.'],
        siguen: ['actualizar', 'datos', 'demo'],
      },
      como: {
        pregunta: '¿Cómo funcionas?',
        respuesta: [
          'Me dices la dirección de tu web y la leo para preparar la configuración. Lo revisamos contigo: nombre, colores, mensaje de bienvenida y preguntas sugeridas.',
          'Me instalamos en tu web y empiezo a responder desde el primer día. No hace falta equipo técnico.',
        ],
        siguen: ['actualizar', 'idiomas', 'precio'],
      },
      actualizar: {
        pregunta: '¿Y si cambio mi web?',
        respuesta: ['No leo tu web en tiempo real. Si cambias algo, preparamos de nuevo lo que sé: 60 € por una actualización de hasta 10 páginas y 180 € si la web es nueva o cambia entera.'],
        siguen: ['datos', 'accesible', 'demo'],
      },
      accesible: {
        pregunta: '¿Eres accesible?',
        respuesta: [
          'Estoy diseñada con las WCAG 2.2 AA y probada con teclado y lector de pantalla.',
          'Me abres, me usas y me cierras con teclado, y el foco vuelve a su sitio. Cada respuesta se anuncia sola en el lector de pantalla, puedes preguntarme hablando y respeto la preferencia de reducir el movimiento.',
        ],
        siguen: ['idiomas', 'datos', 'demo'],
      },
      idiomas: {
        pregunta: '¿En qué idiomas hablas?',
        respuesta: ['Contesto por escrito en castellano, catalán o inglés, según el idioma en que me escriban. Por voz, en castellano.'],
        siguen: ['datos', 'precio', 'demo'],
      },
      datos: {
        pregunta: '¿Qué pasa con los datos?',
        respuesta: ['Las preguntas se envían a la API de Claude, de Anthropic, a través del servidor del estudio, para generar la respuesta. Los contactos llegan a tu organización por correo. Las demás conversaciones no se guardan.'],
        siguen: ['precio', 'demo'],
      },
      demo: {
        pregunta: 'Quiero una demo',
        respuesta: ['Escríbenos o concierta una llamada de 20 minutos y te contamos cómo quedaría en tu web.'],
        siguen: [],
        enlaces: [
          { texto: 'Escribir a proyectos@accesibilidadprimero.com', href: 'mailto:proyectos@accesibilidadprimero.com' },
          { texto: 'Concertar una llamada', href: 'https://calendar.app.google/dQSj4D7tNMUHkrLn7' },
        ],
      },
    },
  },
};

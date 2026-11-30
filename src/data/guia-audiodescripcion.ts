/* ---------------------------------------------------------------------------
   Descripción de cada vídeo de la guía, para el lector de pantalla
   (Johnny, 30/11/2026: «audiodescripción solo para los lectores de pantalla
   de cada animación»).

   Los vídeos no tienen sonido. Lo que pasa en pantalla (qué se ve, qué dice
   el texto de abajo que imita al lector o al teclado, cuándo la carita se
   pone triste y cuándo sonríe) solo llegaba a quien mira. Esto lo cuenta en
   orden, como una audiodescripción escrita. Es la alternativa de 1.2.1
   (solo vídeo, pregrabado) y lo que la propia guía promete en el punto
   1.2.5: “un texto al lado que lo cuente entero”.

   · Sale en `.sr-only` junto a cada vídeo (VideoPausable, `descripcion`).
     La pauta de debajo sigue contándolo para todo el mundo.
   · La plantilla (título de la guía, carita, frase final) está en
     src/paginas/guia.astro; aquí solo lo que cambia en cada vídeo.
   · Hecho a partir del vídeo esquemático (Capsulas accesibilidad/
     video-esquematico/video-esquematico.html, la fuente de los vídeos).
     Las frases entre comillas en castellano son las que salen en pantalla;
     en catalán y en inglés se describe lo que pasa sin citar literalmente,
     porque esta descripción no se ha cotejado con esos vídeos fotograma a
     fotograma. Si cambia un vídeo, cambia su descripción.
   · Sin rayas: comas, puntos y comillas curvas (AGENTS.md §6).
   --------------------------------------------------------------------------- */
import type { Lang } from '../i18n/config';

export interface Audiodescripcion {
  /** Lo que se lee abajo a la izquierda: qué prueba se hace. */
  prueba: string;
  /** La versión que no es accesible, en una o dos frases. */
  antes: string;
  /** La versión arreglada. */
  despues: string;
}

export const AUDIODESCRIPCION: Record<string, Record<Lang, Audiodescripcion>> = {
  'punto-1-4-3': {
    es: {
      prueba: 'contraste del texto con su fondo',
      antes: 'las tarjetas de las actividades tienen la fecha y el nombre en blanco sobre rosa y sobre verde claro, y casi no se leen. Abajo se lee: “Blanco sobre rosa: 1,4 a 1. Mínimo: 4,5 a 1.”',
      despues: 'el mismo texto pasa a una pastilla negra y se lee en blanco sobre negro. Abajo: “Blanco sobre tinta: 17,9 a 1.”',
    },
    ca: {
      prueba: 'contrast del text amb el fons',
      antes: 'les targetes de les activitats tenen la data i el nom en blanc sobre rosa i sobre verd clar, i gairebé no es llegeixen. A sota s’indica un contrast d’1,4 a 1, quan el mínim és 4,5 a 1.',
      despues: 'el mateix text passa a una pastilla negra i es llegeix en blanc sobre negre. A sota, el contrast puja a 17,9 a 1.',
    },
    en: {
      prueba: 'text contrast against its background',
      antes: 'the event cards show the date and name in white on pink and on light green, and they can barely be read. Below, the contrast is given as 1.4 to 1, against a minimum of 4.5 to 1.',
      despues: 'the same text moves onto a black label and reads as white on black. Below, the contrast goes up to 17.9 to 1.',
    },
  },
  'punto-1-4-11': {
    es: {
      prueba: 'contraste del borde de campos y casillas',
      antes: 'un formulario con el campo del correo y la casilla de la política de privacidad, con bordes de un gris tan claro que casi no se ven. Abajo: “Borde gris claro sobre blanco: 1,3 a 1. Mínimo: 3 a 1.”',
      despues: 'los bordes del campo y de la casilla pasan a negro y se distinguen bien. Abajo: “Borde en tinta sobre blanco: 17,9 a 1.”',
    },
    ca: {
      prueba: 'contrast de la vora dels camps i les caselles',
      antes: 'un formulari amb el camp del correu i la casella de la política de privacitat, amb vores d’un gris tan clar que gairebé no es veuen. A sota, 1,3 a 1, quan el mínim és 3 a 1.',
      despues: 'les vores del camp i de la casella passen a negre i es distingeixen bé. A sota, 17,9 a 1.',
    },
    en: {
      prueba: 'contrast of field and checkbox borders',
      antes: 'a form with the email field and the privacy policy checkbox, with borders in a grey so light they can hardly be seen. Below, 1.3 to 1, against a minimum of 3 to 1.',
      despues: 'the borders of the field and the checkbox turn black and stand out clearly. Below, 17.9 to 1.',
    },
  },
  'punto-1-4-1': {
    es: {
      prueba: 'vista sin color',
      antes: 'un párrafo con dos enlaces, “memoria anual” y “escribirnos”, que solo cambian de color. La página pasa a gris y los enlaces se confunden con el resto del texto. Abajo: “Los enlaces solo cambian de color: 1,7 a 1 con el texto.”',
      despues: 'los enlaces aparecen subrayados y, en gris, siguen viéndose. Abajo: “Los enlaces están subrayados: se ven también sin color.”',
    },
    ca: {
      prueba: 'vista sense color',
      antes: 'un paràgraf amb dos enllaços que només canvien de color. La pàgina passa a gris i els enllaços es confonen amb la resta del text: només tenen un contrast d’1,7 a 1 amb el text.',
      despues: 'els enllaços apareixen subratllats i, en gris, continuen veient-se.',
    },
    en: {
      prueba: 'view without colour',
      antes: 'a paragraph with two links that only change colour. The page turns grey and the links blend into the rest of the text: their contrast with the text is only 1.7 to 1.',
      despues: 'the links appear underlined and, in grey, they can still be seen.',
    },
  },
  'punto-1-1-1': {
    es: {
      prueba: 'lector de pantalla, imágenes',
      antes: 'la sección “Aliados”, con tres logos dibujados como formas sencillas: un círculo, un triángulo y un cuadrado. El lector pasa por ellos y dice el nombre del archivo: “logo-final-02”, “IMG_4471” y “banner”, imagen.',
      despues: 'el lector vuelve a pasar por los tres logos y dice el nombre de cada entidad: “Fundación Ejemplo”, “Ayuntamiento de Ejemplo” y “Red de Barrios”.',
    },
    ca: {
      prueba: 'lector de pantalla, imatges',
      antes: 'la secció d’entitats aliades, amb tres logos dibuixats com a formes senzilles: un cercle, un triangle i un quadrat. El lector hi passa i diu el nom del fitxer de cada imatge, que no diu res de qui col·labora.',
      despues: 'el lector torna a passar pels tres logos i diu el nom de cada entitat.',
    },
    en: {
      prueba: 'screen reader, images',
      antes: 'the partners section, with three logos drawn as simple shapes: a circle, a triangle and a square. The screen reader goes through them and reads out each image’s file name, which says nothing about who the partners are.',
      despues: 'the screen reader goes through the three logos again and reads out the name of each organisation.',
    },
  },
  'punto-2-4-9': {
    es: {
      prueba: 'lector de pantalla, enlaces por separado',
      antes: 'la sección “Proyectos propios” con dos tarjetas, “Cultura en los barrios” y “Laboratorio cultural”. El foco pasa por el enlace de cada una y el lector dice dos veces lo mismo: “Conoce más”, enlace.',
      despues: 'el texto de cada enlace se alarga hasta decir su destino. El lector dice “Conocer Cultura en los barrios”, enlace, y “Conocer Laboratorio cultural”, enlace.',
    },
    ca: {
      prueba: 'lector de pantalla, enllaços per separat',
      antes: 'una secció de projectes amb dues targetes. El focus passa per l’enllaç de cadascuna i el lector diu dues vegades el mateix text genèric, sense dir on porta cada enllaç.',
      despues: 'el text de cada enllaç s’allarga fins a dir el nom del seu projecte, i el lector diu on porta cadascun.',
    },
    en: {
      prueba: 'screen reader, links out of context',
      antes: 'a projects section with two cards. Focus moves through each card’s link and the screen reader reads out the same vague text twice, without saying where either link goes.',
      despues: 'the text of each link grows until it names its project, and the screen reader says where each one goes.',
    },
  },
  'punto-1-4-4': {
    es: {
      prueba: 'texto ampliado',
      antes: 'una tarjeta de “Mentoría”. El texto se amplía al 200 % y la tarjeta no crece: el título se lee, pero la explicación queda cortada por abajo. Abajo: “Texto al 200 %: la tarjeta lo corta.”',
      despues: 'con el texto también al 200 %, la tarjeta crece hacia abajo y se lee entera. Abajo: “Texto al 200 %: la tarjeta crece con él.”',
    },
    ca: {
      prueba: 'text ampliat',
      antes: 'una targeta de mentoria. El text s’amplia al 200 % i la targeta no creix: el títol es llegeix, però l’explicació queda tallada per baix.',
      despues: 'amb el text també al 200 %, la targeta creix cap avall i es llegeix sencera.',
    },
    en: {
      prueba: 'enlarged text',
      antes: 'a mentoring card. The text is enlarged to 200% and the card does not grow: the title can be read, but the explanation is cut off at the bottom.',
      despues: 'with the text still at 200%, the card grows downwards and can be read in full.',
    },
  },
  'punto-1-4-10': {
    es: {
      prueba: 'pantalla de 320 px, como un zoom al 400 %',
      antes: 'la web de muestra se estrecha hasta 320 píxeles y el contenido no cabe: las líneas se salen por la derecha. Abajo: “El contenido se sale: hay que desplazarse a los lados.”',
      despues: 'en el mismo ancho, el contenido se coloca en una sola columna y el menú se recoge en un botón. Abajo: “Todo se lee de arriba abajo, sin desplazarse a los lados.”',
    },
    ca: {
      prueba: 'pantalla de 320 px, com un zoom al 400 %',
      antes: 'la web de mostra s’estreny fins a 320 píxels i el contingut no hi cap: les línies surten per la dreta i cal desplaçar-se als costats.',
      despues: 'amb la mateixa amplada, el contingut es col·loca en una sola columna i el menú es recull en un botó. Tot es llegeix de dalt a baix.',
    },
    en: {
      prueba: 'a 320 px screen, like 400% zoom',
      antes: 'the sample website narrows to 320 pixels and the content does not fit: lines run off the right-hand side and you have to scroll sideways.',
      despues: 'at the same width, the content falls into a single column and the menu folds into a button. Everything reads from top to bottom.',
    },
  },
  'punto-1-2-2': {
    es: {
      prueba: 'vídeo sin sonido',
      antes: 'la sección “Experiencias” tiene un vídeo de muestra: una participante del taller de radio habla a cámara. Se le mueve la boca, pero no aparece ningún texto. Abajo: “Subtítulos: no hay.”',
      despues: 'mientras habla, aparecen subtítulos en una franja negra en la parte de abajo del vídeo. Abajo: “Subtítulos: sí.”',
    },
    ca: {
      prueba: 'vídeo sense so',
      antes: 'la secció d’experiències té un vídeo de mostra: una participant del taller de ràdio parla a càmera. Se li mou la boca, però no apareix cap text.',
      despues: 'mentre parla, apareixen subtítols en una franja negra a la part de baix del vídeo.',
    },
    en: {
      prueba: 'video with the sound off',
      antes: 'the experiences section has a sample video: a participant from the radio workshop talks to camera. Her mouth moves, but no text appears.',
      despues: 'as she talks, subtitles appear on a black strip at the bottom of the video.',
    },
  },
  'punto-1-2-5': {
    es: {
      prueba: 'escuchar el vídeo sin verlo',
      antes: 'un vídeo de muestra enseña en grande la cifra “18 asociaciones”. Abajo: “Solo se oye música. La cifra se pierde.”',
      despues: 'el mismo vídeo, y abajo: “La voz cuenta la cifra.” Es decir, una voz dice que participaron 18 asociaciones.',
    },
    ca: {
      prueba: 'escoltar el vídeo sense veure’l',
      antes: 'un vídeo de mostra ensenya en gran la xifra de 18 associacions, però només sona música: qui escolta sense veure es perd la xifra.',
      despues: 'el mateix vídeo, i ara una veu explica la xifra: hi van participar 18 associacions.',
    },
    en: {
      prueba: 'listening to the video without watching it',
      antes: 'a sample video shows the figure of 18 associations in large type, but only music can be heard: anyone listening without watching misses the figure.',
      despues: 'the same video, and now a voice gives the figure: 18 associations took part.',
    },
  },
  'punto-2-1-1': {
    es: {
      prueba: 'solo con teclado',
      antes: 'abajo: “Hacemos se abre solo al pasar el ratón.” El foco recorre el menú con el tabulador: “Somos” y después “Experiencias”. El submenú de “Hacemos” no se abre y “Formación” no aparece.',
      despues: 'el foco va a “Somos” y después a “Hacemos”, que ahora es un botón. Se pulsa Intro, se abre el submenú y el siguiente tabulador llega a “Formación”.',
    },
    ca: {
      prueba: 'només amb teclat',
      antes: 'el submenú d’un apartat del menú només s’obre en passar-hi el ratolí. El focus recorre el menú amb el tabulador, salta aquest apartat i l’opció de formació no apareix mai.',
      despues: 'ara l’apartat és un botó: el focus hi arriba, es prem Retorn, s’obre el submenú i el tabulador següent arriba a l’opció de formació.',
    },
    en: {
      prueba: 'keyboard only',
      antes: 'one menu item’s submenu only opens on mouse hover. Focus moves through the menu with the Tab key, skips past that item and the training option never appears.',
      despues: 'the menu item is now a button: focus reaches it, Enter is pressed, the submenu opens and the next Tab reaches the training option.',
    },
  },
  'punto-2-4-7': {
    es: {
      prueba: 'solo con teclado',
      antes: 'la sección “Hablemos” con tres botones: “Escribir un correo”, “Pedir una cita” y “Ver la dirección”. Se tabula tres veces y en pantalla no cambia nada. Abajo: “¿Dónde está el foco?”, “¿Y ahora?”, “No se ve nada.”',
      despues: 'se tabula otra vez y cada botón se rodea de un anillo de foco claro, primero “Escribir un correo”, luego “Pedir una cita” y luego “Ver la dirección”.',
    },
    ca: {
      prueba: 'només amb teclat',
      antes: 'una secció de contacte amb tres botons. Es tabula tres vegades i a la pantalla no canvia res: no se sap on és el focus.',
      despues: 'es torna a tabular i cada botó, un rere l’altre, queda envoltat d’un anell de focus clar.',
    },
    en: {
      prueba: 'keyboard only',
      antes: 'a contact section with three buttons. Tab is pressed three times and nothing changes on screen: there is no way to tell where focus is.',
      despues: 'Tab is pressed again and each button in turn is surrounded by a clear focus ring.',
    },
  },
  'punto-2-4-1': {
    es: {
      prueba: 'solo con teclado',
      antes: 'el foco recorre uno a uno los ocho enlaces del menú. Abajo se van contando: “Tabulador × 1 · todavía en el menú”, y así hasta ocho, sin llegar al contenido.',
      despues: 'al primer tabulador aparece arriba el enlace “Saltar al contenido”. Se pulsa Intro y el foco llega directo a “Nuestras actividades”.',
    },
    ca: {
      prueba: 'només amb teclat',
      antes: 'el focus recorre un a un els vuit enllaços del menú. A sota es compten les pulsacions del tabulador, fins a vuit, sense arribar al contingut.',
      despues: 'amb el primer tabulador apareix a dalt l’enllaç per saltar al contingut. Es prem Retorn i el focus arriba directament a les activitats.',
    },
    en: {
      prueba: 'keyboard only',
      antes: 'focus moves through the eight menu links one by one. Below, the Tab presses are counted, up to eight, without reaching the content.',
      despues: 'on the first Tab, a skip to content link appears at the top. Enter is pressed and focus goes straight to the activities.',
    },
  },
  'punto-2-2-2': {
    es: {
      prueba: 'animación junto al texto',
      antes: 'junto al texto de “Mentoría”, una tira de formas se desliza sin parar. Abajo: “Se mueve sin parar junto al texto. No hay forma de pararlo.”',
      despues: 'junto a la animación hay ahora un botón. El foco llega a “Pausar animación”, se pulsa Intro y la tira se queda quieta. Abajo: “Parado. El texto se lee tranquilo.”',
    },
    ca: {
      prueba: 'animació al costat del text',
      antes: 'al costat del text d’una targeta, una tira de formes llisca sense parar i no hi ha manera d’aturar-la.',
      despues: 'ara hi ha un botó al costat de l’animació. El focus hi arriba, es prem Retorn i la tira es queda quieta. El text es llegeix tranquil·lament.',
    },
    en: {
      prueba: 'animation next to text',
      antes: 'next to a card’s text, a strip of shapes slides by without stopping and there is no way to stop it.',
      despues: 'there is now a button next to the animation. Focus reaches it, Enter is pressed and the strip stops. The text can be read in peace.',
    },
  },
  'punto-2-2-1': {
    es: {
      prueba: 'formulario con tiempo límite, acelerado',
      antes: 'Lucía rellena un formulario de inscripción. Abajo: “El tiempo corre sin avisar.” Antes de que termine, todo lo escrito se borra: “Se ha borrado todo. Hay que volver a empezar.”',
      despues: 'el formulario enseña cuánto tiempo queda. Abajo: “El tiempo corre…” y “Aviso antes de que se acabe.” Aparece un aviso, se pulsa Intro y se añaden 20 minutos: “No se pierde nada.”',
    },
    ca: {
      prueba: 'formulari amb temps límit, accelerat',
      antes: 'la Lucía omple un formulari d’inscripció. El temps corre sense avisar i, abans que acabi, tot el que ha escrit s’esborra: ha de tornar a començar.',
      despues: 'el formulari mostra quant de temps queda. Abans que s’acabi apareix un avís, es prem Retorn i s’afegeixen 20 minuts. No es perd res.',
    },
    en: {
      prueba: 'form with a time limit, sped up',
      antes: 'Lucía is filling in a registration form. Time runs out without warning and, before she finishes, everything she typed is erased: she has to start again.',
      despues: 'the form shows how much time is left. Before it runs out a warning appears, Enter is pressed and 20 more minutes are added. Nothing is lost.',
    },
  },
  'punto-2-5-8': {
    es: {
      prueba: 'pantalla táctil',
      antes: 'los iconos de redes sociales del pie son diminutos y están casi pegados. Abajo: “Iconos de 14 × 14 px, casi pegados.” Un dedo toca y cubre dos a la vez: “El dedo toca dos a la vez.”',
      despues: 'cada icono tiene ahora una zona más grande y separada. Abajo: “Zonas de 44 × 44 px. Mínimo: 24 × 24 px.” El dedo toca solo uno: “Cada toque, un botón: LinkedIn.”',
    },
    ca: {
      prueba: 'pantalla tàctil',
      antes: 'les icones de xarxes socials del peu són diminutes, de 14 per 14 píxels, i gairebé enganxades. Un dit toca i en cobreix dues alhora.',
      despues: 'cada icona té ara una zona de 44 per 44 píxels, separada de les altres. El dit en toca només una.',
    },
    en: {
      prueba: 'touchscreen',
      antes: 'the social media icons in the footer are tiny, 14 by 14 pixels, and almost touching. A finger taps and covers two at once.',
      despues: 'each icon now has a 44 by 44 pixel area, with space between them. The finger taps just one.',
    },
  },
  'punto-1-3-1': {
    es: {
      prueba: 'lector de pantalla, saltar de título en título',
      antes: '“Proyectos propios”, “Cultura en los barrios” y “Laboratorio cultural” se ven grandes, como títulos. Se pulsa la tecla H y el lector dice: “No hay títulos en esta página.” Abajo: “Parecen títulos, pero en el código son párrafos.”',
      despues: 'con la tecla H el lector va de uno en uno: “Proyectos propios”, título de nivel 2; “Cultura en los barrios”, nivel 3; “Laboratorio cultural”, nivel 3.',
    },
    ca: {
      prueba: 'lector de pantalla, saltar de títol en títol',
      antes: 'tres textos es veuen grans, com a títols. Es prem la tecla H i el lector diu que a la pàgina no hi ha cap títol: en el codi són paràgrafs.',
      despues: 'amb la tecla H el lector va d’un en un: el primer és un títol de nivell 2 i els dos projectes, de nivell 3.',
    },
    en: {
      prueba: 'screen reader, jumping from heading to heading',
      antes: 'three pieces of text look large, like headings. The H key is pressed and the screen reader says there are no headings on the page: in the code they are paragraphs.',
      despues: 'with the H key the screen reader goes through them one by one: the first is a level 2 heading and the two projects are level 3.',
    },
  },
  'punto-3-3-2': {
    es: {
      prueba: 'rellenar con teclado y lector de pantalla',
      antes: 'un formulario con dos campos que solo tienen un texto de ejemplo dentro. Al llegar, el lector dice “campo de edición, sin nombre”. Se escribe “Lucía” y “lucia@” y el texto de ejemplo desaparece. Abajo: “La pista desaparece al escribir. ¿Qué era cada campo?”',
      despues: 'cada campo tiene su etiqueta encima, “Nombre” y “Correo”. Al llegar, el lector dice “Nombre”, campo de edición, y “Correo”, campo de edición, y se escribe en cada uno.',
    },
    ca: {
      prueba: 'omplir amb teclat i lector de pantalla',
      antes: 'un formulari amb dos camps que només tenen un text d’exemple a dins. En arribar-hi, el lector no diu el nom del camp. S’hi escriu i el text d’exemple desapareix: ja no se sap què era cada camp.',
      despues: 'cada camp té la seva etiqueta a sobre, nom i correu. En arribar-hi, el lector diu el nom de cada camp i s’hi escriu.',
    },
    en: {
      prueba: 'filling in with keyboard and screen reader',
      antes: 'a form with two fields that only have example text inside. When focus arrives, the screen reader does not say the field’s name. Typing starts and the example text disappears: you can no longer tell what each field was for.',
      despues: 'each field has its label above it, name and email. When focus arrives, the screen reader says each field’s name, and text is typed into each.',
    },
  },
  'punto-3-3-1': {
    es: {
      prueba: 'enviar con teclado y lector de pantalla',
      antes: 'un formulario con el correo mal escrito. Se pulsa Intro en “Enviar” y solo se pone rojo el borde del campo. Abajo: “Solo cambia el color del borde. El lector no dice nada.”',
      despues: 'se vuelve a pulsar Intro en “Enviar”. Junto al campo aparece un mensaje escrito y el lector dice: “Correo”, no válido. Falta la @ en tu correo. Se corrige y se envía.',
    },
    ca: {
      prueba: 'enviar amb teclat i lector de pantalla',
      antes: 'un formulari amb el correu mal escrit. Es prem Retorn al botó d’enviar i només es posa vermella la vora del camp. El lector no diu res.',
      despues: 'es torna a prémer Retorn. Al costat del camp apareix un missatge escrit que diu que hi falta l’arrova, i el lector l’anuncia. Es corregeix i s’envia.',
    },
    en: {
      prueba: 'submitting with keyboard and screen reader',
      antes: 'a form with a mistyped email address. Enter is pressed on the send button and only the field’s border turns red. The screen reader says nothing.',
      despues: 'Enter is pressed again. A written message appears next to the field saying the @ is missing, and the screen reader announces it. It is corrected and sent.',
    },
  },
  'punto-3-1-1': {
    es: {
      prueba: 'lector de pantalla, voz según el idioma',
      antes: 'la web de muestra está en castellano, pero el código dice que está en inglés. Abajo: “Voz en inglés: asoshiéishon cúltural del bárrio.”',
      despues: 'el código dice que está en castellano. Abajo: “Voz en español: asociación cultural del barrio.”',
    },
    ca: {
      prueba: 'lector de pantalla, veu segons l’idioma',
      antes: 'la web de mostra està en castellà, però el codi diu que està en anglès, i el lector pronuncia el nom de l’associació amb veu anglesa i malament.',
      despues: 'el codi diu l’idioma de debò i el lector el pronuncia bé.',
    },
    en: {
      prueba: 'screen reader, voice by language',
      antes: 'the sample website is in Spanish, but the code says it is in English, so the screen reader mispronounces the association’s name with an English voice.',
      despues: 'the code states the real language and the screen reader pronounces it correctly.',
    },
  },
  'punto-lenguaje-claro': {
    es: {
      prueba: 'leer y entender a la primera',
      antes: 'un aviso dice: “La actividad se dirige a entidades de ámbito local previa formalización de la inscripción.” Abajo: “¿Puede apuntarse mi asociación? No queda claro.”',
      despues: 'el aviso cambia a: “Si tu asociación trabaja en el barrio, puede participar. Inscríbela antes del taller.” Abajo: “Dice quién puede participar y qué tiene que hacer.”',
    },
    ca: {
      prueba: 'llegir i entendre a la primera',
      antes: 'un avís escrit amb frases llargues i paraules administratives. No queda clar si una associació s’hi pot apuntar.',
      despues: 'l’avís es reescriu amb frases curtes i paraules de cada dia: diu qui pot participar i què ha de fer.',
    },
    en: {
      prueba: 'reading and understanding first time',
      antes: 'a notice written in long sentences and official wording. It is not clear whether an association can sign up.',
      despues: 'the notice is rewritten in short sentences and everyday words: it says who can take part and what they need to do.',
    },
  },
  'punto-3-2-3': {
    es: {
      prueba: 'ir de una página a otra',
      antes: 'en la página Inicio, el menú dice: Somos, Hacemos, Experiencias, Hablemos. Al pasar a la página Hacemos, el menú cambia de orden.',
      despues: 'se repite el paso de Inicio a Hacemos y el menú se queda con el mismo orden y en el mismo sitio.',
    },
    ca: {
      prueba: 'anar d’una pàgina a una altra',
      antes: 'a la pàgina d’inici el menú té un ordre i, en passar a una altra pàgina, el mateix menú canvia d’ordre.',
      despues: 'es repeteix el pas d’una pàgina a l’altra i el menú es queda amb el mateix ordre i al mateix lloc.',
    },
    en: {
      prueba: 'moving from one page to another',
      antes: 'on the home page the menu has one order and, on moving to another page, the same menu changes order.',
      despues: 'the move from one page to the other is repeated and the menu keeps the same order and the same place.',
    },
  },
  'punto-4-1-2': {
    es: {
      prueba: 'lector de pantalla y teclado',
      antes: 'la tarjeta de “Mentoría” tiene un “+ Leer más”. El lector lo lee como texto: “Leer más”. No dice que es un botón. Abajo: “Con el teclado no se puede llegar a él.”',
      despues: 'el tabulador llega al “+ Leer más” y el lector dice: “Leer más”, botón, contraído. Se pulsa Intro, se abre el texto y el lector dice: “Leer más”, botón, expandido.',
    },
    ca: {
      prueba: 'lector de pantalla i teclat',
      antes: 'una targeta té un “+ Llegir-ne més” que el lector llegeix com a text, sense dir que és un botó. Amb el teclat no s’hi pot arribar.',
      despues: 'el tabulador hi arriba i el lector diu que és un botó contret. Es prem Retorn, s’obre el text i el lector diu que ara està desplegat.',
    },
    en: {
      prueba: 'screen reader and keyboard',
      antes: 'a card has a “+ Read more” that the screen reader reads as plain text, without saying it is a button. The keyboard cannot reach it.',
      despues: 'Tab reaches it and the screen reader says it is a collapsed button. Enter is pressed, the text opens and the screen reader says it is now expanded.',
    },
  },
  'punto-documentos': {
    es: {
      prueba: 'lector de pantalla en un PDF',
      antes: 'se abre la “Memoria anual” en PDF. El lector dice: “Memoria anual”, imagen escaneada. No hay texto.',
      despues: 'el PDF es ahora un documento con texto. Con la tecla H el lector llega a “Resultados”, título de nivel 1.',
    },
    ca: {
      prueba: 'lector de pantalla en un PDF',
      antes: 's’obre la memòria anual en PDF. És una imatge escanejada i el lector no hi troba cap text.',
      despues: 'el PDF és ara un document amb text. Amb la tecla H el lector arriba al títol de resultats, de nivell 1.',
    },
    en: {
      prueba: 'screen reader in a PDF',
      antes: 'the annual report PDF is opened. It is a scanned image and the screen reader finds no text in it.',
      despues: 'the PDF is now a document with text. With the H key the screen reader reaches the results heading, level 1.',
    },
  },
};

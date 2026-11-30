/* ---------------------------------------------------------------------------
   El recorrido de teclado del menú, comprobado de verdad.

   Es el modo de fallo n.º 2 de la lista de AGENTS.md y el que ningún linter
   detecta: la trampa de foco mal cerrada, el foco que no vuelve al botón, el
   fondo que sigue siendo tabulable. Se comprueba pulsando teclas, no leyendo
   el HTML.
   --------------------------------------------------------------------------- */
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { servir } from './serve.mjs';

const PUERTO = 4398;
const servidor = await servir(PUERTO);
const ejecutable = '/opt/pw-browsers/chromium';
const navegador = await chromium.launch(existsSync(ejecutable) ? { executablePath: ejecutable } : {});
const page = await navegador.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });

const comprobaciones = [];
const check = (nombre, ok, detalle = '') => {
  comprobaciones.push({ nombre, ok, detalle });
  console.log(`${ok ? '✓' : '✗'} ${nombre}${detalle ? ` — ${detalle}` : ''}`);
};

const activo = () => page.evaluate(() => {
  const el = document.activeElement;
  if (!el) return null;
  /* El espacio que no se parte (src/lib/particulas.ts) cuenta como espacio:
     el lector lo lee igual y el texto que se compara lo escribe una persona. */
  return { tag: el.tagName.toLowerCase(), texto: (el.textContent ?? '').replace(/\u00A0/g, ' ').trim().slice(0, 40), id: el.id };
});

// 1. El skip link es el primer elemento enfocable (2.4.1).
await page.keyboard.press('Tab');
let a = await activo();
check('El primer Tab llega al skip link', a?.texto.includes('Saltar al contenido'), a?.texto);

// 2. Y lleva de verdad al contenido: el destino tiene que recibir el foco.
await page.keyboard.press('Enter');
/* El navegador mueve el foco al destino del salto en el tick siguiente a la
   navegación, no en el mismo. Sin esta espera la comprobación lee el estado
   anterior y falla de forma intermitente: es un fallo del test, no del salto. */
await page.waitForFunction(() => location.hash === '#contenido');
await page.waitForTimeout(100);
a = await activo();
check('El skip link aterriza en <main>', a?.id === 'contenido', `foco en <${a?.tag} id="${a?.id}">`);

// 3. Abrir el menú con teclado.
await page.evaluate(() => document.querySelector('[data-menu-trigger]')?.focus());
await page.keyboard.press('Enter');
const abierto = await page.getAttribute('[data-menu-trigger]', 'aria-expanded');
check('El botón abre y marca aria-expanded="true"', abierto === 'true', `aria-expanded="${abierto}"`);

// 4. El foco ha entrado en el panel.
a = await activo();
const dentro = await page.evaluate(() => !!document.querySelector('[data-menu-panel]')?.contains(document.activeElement));
check('El foco entra en el panel al abrir', dentro, a?.texto);

// 5. El fondo está inerte: tabulando muchas veces no se sale del menú.
let escapes = 0;
for (let i = 0; i < 20; i++) {
  await page.keyboard.press('Tab');
  const fuera = await page.evaluate(() => {
    const panel = document.querySelector('[data-menu-panel]');
    const boton = document.querySelector('[data-menu-trigger]');
    const el = document.activeElement;
    if (!el || el === document.body) return false;
    return !panel?.contains(el) && el !== boton;
  });
  if (fuera) escapes++;
}
check('El foco no se escapa al fondo en 20 tabulaciones', escapes === 0, `${escapes} escape(s)`);

// 6. Esc cierra y devuelve el foco al botón (2.4.3).
await page.keyboard.press('Escape');
const cerrado = await page.getAttribute('[data-menu-trigger]', 'aria-expanded');
const vuelve = await page.evaluate(() => document.activeElement === document.querySelector('[data-menu-trigger]'));
check('Esc cierra el panel', cerrado === 'false', `aria-expanded="${cerrado}"`);
check('Al cerrar, el foco vuelve al botón', vuelve);

// 7. El carrusel: pausar detiene de verdad, y la etiqueta pasa a Reproducir.
//    A 1440: desde el 30/10/2026, en móvil el hero es un slider sin este
//    control (lo comprueba `npm run movimiento`).
await page.setViewportSize({ width: 1440, height: 900 });
await page.waitForTimeout(400);
const titularInicial = (await page.textContent('h1'))?.trim();
await page.evaluate(() => document.querySelector('[data-carrusel-control]')?.scrollIntoView());
/* Desde el 14/11/2026 la margarita está sola 3 s y el carrusel arranca
   después (y la margarita no lleva frase): se espera a que rote. */
await page.mouse.move(0, 0);
await page.waitForFunction(() => document.querySelector('.hero__lamina[data-activa]')?.getAttribute('data-indice') !== '0', null, { timeout: 15000 });
await page.waitForTimeout(400);
await page.click('[data-carrusel-control]');
const etiqueta = (await page.textContent('[data-carrusel-control-label]'))?.trim();
check('Al pausar, el control dice «Reproducir»', etiqueta === 'Reproducir', etiqueta);

const antes = await page.getAttribute('.hero__lamina[data-activa]', 'data-indice');
await page.waitForTimeout(6400);   // más de dos ciclos de 3 s
const despues = await page.getAttribute('.hero__lamina[data-activa]', 'data-indice');
check('Pausar detiene el temporizador, no solo la animación', antes === despues, `${antes} → ${despues}`);

// 8. Al pausar aparece la frase, y lleva el idioma de ESA ilustración.
//    Se compara contra la lámina activa y no contra un idioma fijo: cuál está
//    delante al pausar depende de los milisegundos, y un test que depende de
//    eso falla solo de vez en cuando, que es la peor clase de test.
const frase = (await page.textContent('[data-carrusel-frase]'))?.trim();
const esperadoLang = await page.getAttribute('.hero__lamina[data-activa]', 'data-frase-lang');
const idioma = await page.getAttribute('[data-carrusel-frase]', 'lang');
const marcado = esperadoLang === 'es' ? idioma === null : idioma === esperadoLang;
const visible = await page.evaluate(() => {
  const e = document.querySelector('[data-carrusel-frase]');
  const b = document.querySelector('.hero__frase--base');
  return e && b
    ? { principio: parseFloat(getComputedStyle(e).opacity), base: parseFloat(getComputedStyle(b).opacity) }
    : null;
});
check('Al pausar aparece la frase de la ilustración', !!frase, frase?.slice(0, 40));
// Que el texto esté en el DOM no significa que se vea.
check('…y se VE: la frase del principio sustituye a la frase base',
  !!visible && visible.principio === 1 && visible.base === 0,
  `principio=${visible?.principio} base=${visible?.base}`);
check('El fragmento en otro idioma va marcado con lang (3.1.2)', marcado, `lámina=${esperadoLang} · lang=${idioma}`);

// 9. El control es un <button> de verdad, no un div con role.
const etiquetaControl = await page.evaluate(() => {
  const c = document.querySelector('[data-carrusel-control]');
  return { tag: c?.tagName, rol: c?.getAttribute('role') };
});
check('El control del carrusel es un <button>, no un div con role',
  etiquetaControl.tag === 'BUTTON' && !etiquetaControl.rol,
  `<${etiquetaControl.tag?.toLowerCase()}> role=${etiquetaControl.rol}`);

// 10. El h1 NO cambia de texto al pausar.
const h1 = (await page.textContent('h1'))?.trim();
check('El h1 no se reescribe al pausar', h1 === titularInicial, h1?.slice(0, 40));

// 11. Toda ilustración del hero lleva alternativa textual escrita. No es el
//     mismo texto que la frase del principio: el alt describe lo que SE VE,
//     la frase dice lo que el estudio PIENSA. Un lector de pantalla necesita
//     las dos cosas, y repetir una en la otra no informa de nada.
const laminas = await page.$$eval('.hero__lamina', (n) => n.map((l) => ({
  /* La margarita es un <img>; las demás, un hueco role="img" con aria-label (14/11/2026). */
  alt: l.querySelector('img')?.getAttribute('alt') ?? l.querySelector('[role="img"]')?.getAttribute('aria-label') ?? '',
  frase: l.getAttribute('data-frase') ?? '',
})));
const utiles = laminas.filter((l) => l.alt.trim().length > 20);
const repetidos = laminas.filter((l) => l.frase && l.alt.trim() === l.frase.trim());
check('Todas las ilustraciones llevan alternativa textual con contenido',
  utiles.length === laminas.length,
  `${laminas.length} imágenes, ${utiles.length} con alt útil`);
check('El alt describe la imagen y no repite la frase',
  repetidos.length === 0,
  repetidos.length ? `${repetidos.length} repite(n) la frase` : 'ninguno repite');

/* 12. El puntero: lo que para el carrusel es el DIBUJO, no el escenario.
   Johnny, 08/10/2026: «el area de "stop" "reproducir" debe ser sobre la
   imagen, para que sea intuitivo el juego de mover el cursor sobre las
   imágenes». Antes el escucha estaba en el escenario, que llega hasta los
   márgenes de la página: el carrusel se paraba al pasar el cursor por zonas
   vacías, lejos de cualquier dibujo. Esto se comprueba moviendo el ratón de
   verdad a dos sitios: el centro del dibujo y el hueco que queda a su lado.
   A 1440 ese hueco es de 287 px como mínimo —la ilustración más ancha es la
   trompeta, 770 dentro de un escenario de 1344—, así que el punto de prueba
   está holgadamente fuera del control. */
{
  const p = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
  await p.waitForTimeout(400);
  const pts = await p.evaluate(() => {
    const c = document.querySelector('.hero__control').getBoundingClientRect();
    const e = document.querySelector('.hero__escenario').getBoundingClientRect();
    return { dx: c.left + c.width / 2, dy: c.top + c.height / 2,
             vx: e.left + 8, vy: c.top + c.height / 2, hueco: c.left - e.left };
  });
  const parado = () => p.evaluate(() => document.querySelector('.hero').hasAttribute('data-parado'));

  await p.mouse.move(pts.vx, pts.vy);
  await p.waitForTimeout(250);
  const alLado = await parado();
  await p.mouse.move(pts.dx, pts.dy);
  await p.waitForTimeout(250);
  const encima = await parado();

  check('El cursor sobre el dibujo para el carrusel', encima);
  check('El cursor en el hueco de al lado NO lo para', !alLado,
    `hueco de ${pts.hueco.toFixed(0)} px al borde del dibujo`);
  await p.close();
}

/* 13. El vídeo de Itza y el criterio 2.2.2.
   Lo que EXIGE la norma es una pareja: si algo se mueve solo más de cinco
   segundos —o va en bucle, que no acaba nunca—, tiene que haber un mecanismo
   para pararlo. Un clip corto sin control cumple; uno largo CON control
   también. Lo que no cumple es largo y sin control.

   Esto estuvo mal escrito hasta el 09/10: la comprobación fallaba por la
   duración sola. El comentario del componente decía 4,94 s y el archivo que
   sirve la web dura 9,28, así que la web estuvo incumpliendo 2.2.2 sin que
   nadie se enterara, y cuando se enteró, la comprobación pedía acortar el
   vídeo en vez de pedir el control. Ahora se afirma la pareja, que es la
   norma, y la duración se queda como AVISO: Johnny quiere el clip por debajo
   de 5 s, pero eso es una preferencia de diseño, no un incumplimiento.

   Se lee la duración del ARCHIVO que sirve la web, nunca la de un comentario:
   ese fue justamente el fallo. */
{
  const p = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
  const v = await p.evaluate(async () => {
    const video = document.querySelector('[data-video-producto]');
    if (!video) return null;
    if (video.readyState < 1) {
      await new Promise((ok) => {
        video.addEventListener('loadedmetadata', ok, { once: true });
        video.load();
        setTimeout(ok, 5000);
      });
    }
    return { loop: video.loop, duracion: video.duration, control: !!document.querySelector('.producto [data-video-control]') };
  });
  if (v) {
    const corto = Number.isFinite(v.duracion) && v.duracion <= 5;
    const necesitaControl = !corto || v.loop;
    check('El vídeo de producto no va en bucle', !v.loop);
    check(
      'El vídeo que se mueve solo más de 5 s tiene mecanismo de pausa (2.2.2)',
      !necesitaControl || v.control,
      `${v.duracion?.toFixed(2)} s · control ${v.control ? 'sí' : 'NO'}`,
    );
    if (necesitaControl && v.control) {
      console.log(`  ⚠ aviso · el clip dura ${v.duracion?.toFixed(2)} s. Cumple 2.2.2 porque lleva`);
      console.log('    botón de pausa, pero Johnny lo quiere por debajo de 5 s: al reexportarlo,');
      console.log('    el control puede quitarse y esta comprobación seguirá cuadrando.');
    }
  } else {
    /* Desde el 04/11/2026 los tres productos llevan imagen fija. Si vuelve
       un vídeo, esta comprobación vuelve a aplicarse sola. */
    console.log('  · sin vídeo de producto en la Home: nada que comprobar');
  }
  await p.close();
}

/* 14. «Sobre la mesa» (rejilla de tres desde el 05/11/2026; antes, una tira
   horizontal que tenía que recorrerse sin ratón).
   Es el fallo clásico de los feeds horizontales — se arrastran con el dedo y
   con nada más—. Y el desbordamiento tiene que quedarse DENTRO del carril: si
   arrastra la página entera, se rompe 1.4.10 a 320. Las dos cosas se afirman
   aquí porque las dos las di por buenas una vez sin medirlas. */
{
  const p = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
  const hay = await p.evaluate(() => !!document.querySelector('.mesa__lista'));
  if (hay) {
    /* Desde el 05/11/2026 es una rejilla de tres, sin desplazamiento: ya no
       hay tira que recorrer con las flechas. Se afirma que no se desplaza. */
    const quieta = await p.evaluate(() => {
      const e = document.querySelector('.mesa__lista');
      return e.scrollWidth <= e.clientWidth + 1 && document.querySelectorAll('.mesa__nota').length <= 3;
    });
    check('«Sobre la mesa»: tres notas como mucho y sin desplazamiento', quieta);

    /* Cada tarjeta enlaza a SU post: cuatro enlaces llamados igual serían
       cuatro destinos indistinguibles en la lista de enlaces (2.4.4). */
    const nombres = await p.evaluate(() =>
      [...document.querySelectorAll('.mesa__enlace')].map((a) => (a.textContent ?? '').replace(/\s+/g, ' ').trim()));
    check('Cada nota tiene un nombre de enlace distinto',
      new Set(nombres).size === nombres.length, `${nombres.length} enlace(s)`);

    const alt = await p.evaluate(() =>
      [...document.querySelectorAll('.mesa__nota')].every((li) => (li.querySelector('[data-alt]')?.textContent ?? '').trim().length > 20));
    check('La alternativa de cada imagen se anuncia', alt);
  } else {
    check('«Sobre la mesa» no está: nada que comprobar', true, 'no hay notas recientes');
  }
  for (const w of [320, 390]) {
    const q = await navegador.newPage({ viewport: { width: w, height: 800 } });
    await q.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
    const r = await q.evaluate(() => ({
      doc: document.documentElement.scrollWidth, win: window.innerWidth,
    }));
    check(`${w} px · el desbordamiento no arrastra la página (1.4.10)`, r.doc <= r.win, `${r.doc} vs ${r.win}`);
    await q.close();
  }
  await p.close();
}

/* 15. El botón de pausa VISIBLE del hero (30/11/2026). Se llega con el
   tabulador, para de verdad el temporizador, dice «Reproducir» y vuelve a
   arrancar. Y el control transparente ya no es parada de teclado (si no,
   habría dos «Pausar» seguidos). */
{
  const p = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
  await p.mouse.move(0, 0);
  await p.waitForFunction(() => document.querySelector('.hero__lamina[data-activa]')?.getAttribute('data-indice') !== '0', null, { timeout: 15000 });
  const visible = await p.evaluate(() => {
    const b = document.querySelector('[data-carrusel-pausa]');
    const r = b?.getBoundingClientRect();
    return !!r && r.width >= 44 && r.height >= 44 && getComputedStyle(b).display !== 'none';
  });
  check('Hero · el botón de pausa se ve y mide 44', visible);
  const transparente = await p.evaluate(() => {
    const c = document.querySelector('[data-carrusel-control]');
    return { tab: c?.tabIndex, oculto: c?.getAttribute('aria-hidden') };
  });
  check('Hero · el control transparente no es parada de teclado', transparente.tab === -1 && transparente.oculto === 'true',
    `tabindex=${transparente.tab} aria-hidden=${transparente.oculto}`);
  /* Llegar con el teclado: se tabula hasta el botón (sin contar pasos). */
  let llega = false;
  for (let i = 0; i < 40 && !llega; i++) {
    await p.keyboard.press('Tab');
    llega = await p.evaluate(() => document.activeElement?.hasAttribute('data-carrusel-pausa') ?? false);
  }
  check('Hero · se llega al botón de pausa con el tabulador', llega);
  const nombreAntes = await p.evaluate(() => document.querySelector('[data-carrusel-pausa]')?.textContent?.trim());
  check('Hero · antes de pulsar dice «Pausar» (el foco no lo para)', nombreAntes?.startsWith('Pausar'), nombreAntes);
  await p.keyboard.press('Enter');
  const nombre = await p.evaluate(() => document.querySelector('[data-carrusel-pausa]')?.textContent?.trim());
  check('Hero · al pulsarlo dice «Reproducir»', nombre?.startsWith('Reproducir'), nombre);
  const a = await p.getAttribute('.hero__lamina[data-activa]', 'data-indice');
  await p.waitForTimeout(6400);
  const b = await p.getAttribute('.hero__lamina[data-activa]', 'data-indice');
  check('Hero · el botón para el temporizador', a === b, `${a} → ${b}`);
  await p.keyboard.press('Enter');
  await p.waitForTimeout(3400);
  const c = await p.getAttribute('.hero__lamina[data-activa]', 'data-indice');
  check('Hero · y lo vuelve a arrancar', c !== b, `${b} → ${c}`);
  await p.close();
}

/* 16. «Leer más» solo a la vista (30/11/2026). El lector tiene el texto
   entero sin botón, y el teclado sigue pudiendo abrirlo: el panel plegado es
   la parada, se despliega al recibir el foco y el foco nunca se queda en
   algo que no se ve. */
{
  const p = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
  const r = await p.evaluate(() => {
    const panel = document.querySelector('[data-disclosure-panel]');
    const boton = document.querySelector('[data-disclosure-trigger]');
    return {
      plegado: panel?.hasAttribute('data-plegado'),
      enArbol: !panel?.hidden && getComputedStyle(panel).display !== 'none' && getComputedStyle(panel).visibility !== 'hidden',
      botonOculto: boton?.getAttribute('aria-hidden') === 'true' && boton?.tabIndex === -1,
      tab: panel?.tabIndex,
    };
  });
  check('«Leer más» · el texto plegado sigue en el árbol de accesibilidad', r.plegado && r.enArbol);
  check('«Leer más» · el botón no existe para el lector ni para el tabulador', r.botonOculto);
  check('«Leer más» · el panel plegado es la parada del teclado', r.tab === 0, `tabindex=${r.tab}`);
  await p.evaluate(() => document.querySelector('[data-disclosure-panel]').focus());
  const abierto = await p.evaluate(() => {
    const panel = document.querySelector('[data-disclosure-panel]');
    const rr = panel.getBoundingClientRect();
    return { plegado: panel.hasAttribute('data-plegado'), alto: rr.height, foco: document.activeElement === panel };
  });
  check('«Leer más» · al recibir el foco se despliega a la vista', !abierto.plegado && abierto.alto > 20 && abierto.foco,
    `alto ${Math.round(abierto.alto)} px`);
  await p.keyboard.press('Tab');
  const despues = await p.evaluate(() => {
    const panel = document.querySelector('[data-disclosure-panel]');
    return { tab: panel.getAttribute('tabindex'), body: document.activeElement === document.body };
  });
  check('«Leer más» · abierto deja de ser parada y el foco no se pierde', despues.tab === null && !despues.body);
  await p.close();
}

await navegador.close();
servidor.close();

const fallos = comprobaciones.filter((c) => !c.ok);
if (fallos.length) {
  console.error(`\n${fallos.length} comprobación(es) de teclado fallan.`);
  process.exit(1);
}
console.log('\nRecorrido de teclado correcto.');

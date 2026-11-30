/* ---------------------------------------------------------------------------
   Movimiento que empieza solo · 2.2.2 (Pausar, detener, ocultar), medido.

   Regla de la casa: lo que se mueve solo y dura más de 5 s junto a otro
   contenido lleva un control para pararlo, o termina antes de 5 s.

   UNA EXCEPCIÓN DECLARADA: el emblema de Estudio chispea en bucle y sin botón
   (licencia de Johnny, 13/10/2026). Está nombrada como incumplimiento en la
   Declaración de accesibilidad. Esto comprueba que sigue siendo la ÚNICA:
   · el emblema: 241 cuadrados en bucle, con y sin JS, y quieto con «reducir
     movimiento»;
   · la Declaración lo sigue nombrando (si se quita el bucle, se quita de
     allí; si se quita de allí, falla);
   · y el titular de Estudio: entero en el h1, quieto sin JS, y todo en su
     sitio antes de 2 s.
   Lo mide en el navegador, con las animaciones reales (AGENTS.md §2.9).
   No recorre el resto de la web: el carrusel de la Home tiene su propia
   comprobación (teclado), y cualquier bucle nuevo se añade aquí. Desde el
   14/10/2026 mide también la entrada de las tarjetas de los listados, y
   desde el 29/10/2026 los vídeos de los casos.
   --------------------------------------------------------------------------- */
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { servir } from './serve.mjs';

const PUERTO = 4399;
const PAGINA = `http://localhost:${PUERTO}/estudio/`;
const LIMITE_MS = 5000;
const CUADRADOS = 241;
const servidor = await servir(PUERTO);
const ejecutable = '/opt/pw-browsers/chromium';
const navegador = await chromium.launch(existsSync(ejecutable) ? { executablePath: ejecutable } : {});
let fallos = 0;
const anota = (ok, texto) => { if (!ok) fallos++; console.log(`${ok ? '✓' : '✗'} ${texto}`); };

const medir = (page) => page.evaluate(() => {
  const svg = document.querySelector('[data-simbolo-animado]');
  const anims = svg ? svg.getAnimations({ subtree: true }) : [];
  const fin = anims.map((a) => a.effect.getComputedTiming().endTime);
  const boton = document.querySelector('.simbolo button');
  const r = boton?.getBoundingClientRect();
  return {
    cuadrados: svg ? svg.querySelectorAll('rect').length : 0,
    animaciones: anims.length,
    infinitas: fin.filter((t) => !Number.isFinite(t)).length,
    finMax: fin.filter(Number.isFinite).reduce((a, b) => Math.max(a, b), 0),
    enMarcha: anims.filter((a) => a.playState === 'running').length,
    pausadas: anims.filter((a) => a.playState === 'paused').length,
    boton: Boolean(r && r.width > 0 && r.height > 0),
    medida: r ? [Math.round(r.width), Math.round(r.height)] : [0, 0],
    nombre: boton ? boton.textContent.trim().replace(/\s+/g, ' ') : '',
  };
});

for (const js of [false, true]) {
  const ctx = await navegador.newContext({ javaScriptEnabled: js, viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const n = js ? 'con JS' : 'sin JS';
  await p.goto(PAGINA, { waitUntil: 'load' });
  const m = await medir(p);
  anota(m.cuadrados === CUADRADOS, `${n} · el emblema está en el hero (${m.cuadrados} cuadrados)`);
  anota(m.infinitas === CUADRADOS, `${n} · en bucle, la excepción declarada (${m.infinitas} de ${CUADRADOS})`);
  anota(!m.boton, `${n} · sin botón de pausa, como se decidió`);
  await ctx.close();
}
{
  const p = await navegador.newPage();
  await p.goto(`http://localhost:${PUERTO}/declaracion-de-accesibilidad/`, { waitUntil: 'load' });
  const dice = await p.evaluate(() => document.body.innerText.includes('2.2.2') && /emblema\sde\sla\spágina\sEstudio/.test(document.body.innerText) /* \s: también el espacio que no se parte */);
  anota(dice, 'la Declaración de accesibilidad nombra el bucle del emblema como incumplimiento (2.2.2)');
  await p.close();
}

/* 3 · Reducir movimiento. */
{
  const ctx = await navegador.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.goto(PAGINA, { waitUntil: 'load' });
  const m = await medir(p);
  anota(m.animaciones === 0 && !m.boton, `reducido · quieto y sin botón (${m.animaciones} animaciones)`);
  await ctx.close();
}

/* 4 · La entrada del titular de Estudio, en golpes. El <h1> tiene que estar
   entero en el HTML, sin JS no se anima nada, y con JS todo acaba antes de
   2 s: dos golpes y después el texto (tres hasta el 03/11/2026). */
{
  const TITULAR = 'Código, diseño y palabra.';
  const golpes = (page) => page.evaluate(() => {
    const h1 = document.querySelector('.apertura__titulo');
    const piezas = [...document.querySelectorAll('.apertura--golpes .golpe__dentro, .apertura--golpes .apertura__texto')];
    const anims = piezas.flatMap((e) => e.getAnimations());
    return {
      texto: h1.textContent.replace(/\s+/g, ' ').trim(),
      golpes: document.querySelectorAll('.golpe__dentro').length,
      animaciones: anims.length,
      fin: anims.reduce((m, a) => Math.max(m, a.effect.getComputedTiming().endTime), 0),
      quietos: piezas.every((e) => ['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(e).transform) && getComputedStyle(e).opacity === '1'),
    };
  });
  for (const [n, opciones] of [['sin JS', { javaScriptEnabled: false }], ['con JS', {}], ['reducido', { reducedMotion: 'reduce' }]]) {
    const ctx = await navegador.newContext({ ...opciones, viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(PAGINA, { waitUntil: 'load' });
    let g = await golpes(p);
    anota(g.texto === TITULAR && g.golpes === 2, `titular · ${n} · el h1 dice «${g.texto}» entero, en ${g.golpes} golpes`);
    if (n === 'sin JS') anota(g.animaciones === 0 && g.quietos, `titular · ${n} · no se anima: se ve quieto desde el principio`);
    else anota(g.animaciones === 3 && g.fin <= 2000, `titular · ${n} · dos golpes y el texto, todo acaba a los ${(g.fin / 1000).toFixed(2)} s`);
    await p.waitForTimeout(2100);
    g = await golpes(p);
    anota(g.quietos, `titular · ${n} · al terminar, todo en su sitio y opaco`);
    await ctx.close();
  }
}

/* ---- Listados de tarjetas: entrada y cambio de filtro (14/10/2026) ----
   src/styles/listados.css y src/scripts/tarjetas.ts. Se comprueba:
   · sin JS, ninguna animación y todas las tarjetas visibles;
   · con JS, las de arriba entran solas, todo acaba antes de 2 s y al final
     cada tarjeta está entera (opacidad 1, sin desplazamiento); las de abajo
     esperan pausadas y entran al asomar;
   · con reducir movimiento, solo fundido (ningún desplazamiento);
   · el CSS declara la transición entre documentos de los filtros. */
console.log('\n── Listados: entrada de las tarjetas ──\n');
const estado = (p) => p.evaluate(() => {
  const lis = [...document.querySelectorAll('.tarjetas > li')];
  const anims = lis.flatMap((li) => li.getAnimations({ subtree: true }));
  return {
    tarjetas: lis.length,
    animaciones: anims.length,
    nombres: [...new Set(anims.map((a) => a.animationName))].sort().join(' '),
    finMax: anims.map((a) => a.effect.getComputedTiming().endTime).reduce((a, b) => Math.max(a, b), 0),
    pausadas: lis.filter((li) => li.getAnimations().some((a) => a.playState === 'paused')).length,
    abajo: lis.filter((li) => li.getBoundingClientRect().top >= innerHeight * 0.92).length,
    enteras: lis.filter((li) => getComputedStyle(li).opacity === '1' && ['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(li).transform)).length,
    transicion: [...document.styleSheets].some((h) => { try { return [...h.cssRules].some((r) => r.cssText.includes('@view-transition') || (r.cssRules && [...r.cssRules].some((q) => q.cssText.includes('@view-transition')))); } catch { return false; } }),
    nombresTransicion: lis.filter((li) => getComputedStyle(li).viewTransitionName.startsWith('t-')).length,
  };
});
for (const url of ['/proyectos/', '/blog/']) {
  for (const [n, opciones] of [['sin JS', { javaScriptEnabled: false }], ['con JS', {}], ['reducido', { reducedMotion: 'reduce' }]]) {
    /* 700 de alto: así en Proyectos también queda una fila por debajo. */
    const ctx = await navegador.newContext({ viewport: { width: 1440, height: 700 }, ...opciones });
    const p = await ctx.newPage();
    await p.goto(`http://localhost:${PUERTO}${url}`, { waitUntil: 'load' });
    const a = await estado(p);
    if (n === 'sin JS') {
      anota(a.animaciones === 0 && a.enteras === a.tarjetas, `${url} · sin JS · quietas y enteras (${a.enteras} de ${a.tarjetas})`);
    } else if (n === 'con JS') {
      anota(a.animaciones > 0 && a.finMax < 2000, `${url} · con JS · entran solas y acaban antes de 2 s (${Math.round(a.finMax)} ms)`);
      anota(a.pausadas === a.abajo, `${url} · con JS · las que quedan por debajo esperan (${a.pausadas} pausadas de ${a.abajo})`);
      anota(a.transicion && a.nombresTransicion === a.tarjetas, `${url} · transición entre filtros declarada y ${a.nombresTransicion} de ${a.tarjetas} tarjetas con nombre`);
      await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await p.waitForTimeout(2600);
      const b = await estado(p);
      anota(b.pausadas === 0 && b.enteras === b.tarjetas, `${url} · con JS · al bajar entran todas y quedan enteras (${b.enteras} de ${b.tarjetas})`);
    } else {
      anota(a.animaciones > 0 && a.nombres === 'tarjeta-aparece', `${url} · reducido · solo fundido (${a.nombres || 'nada'})`);
    }
    await ctx.close();
  }
}

/* ---- Esquema del sistema modular · caso ECI (30/10/2026) ----
   Desde la tarde del 30/10 va EN BUCLE con botón de pausa (Johnny: «poner
   la animación con Play/pause»). Se mide sobre la página servida (§2.9):
   · con JS: al llegar a la zona de lectura se mueve; el botón «Pausar · …»
     mide 44; pulsarlo lo para de verdad (nada se mueve en 3 s y el tiempo
     no cambia) y pasa a «Reproducir»; el lienzo sigue aria-hidden;
   · reducir movimiento: nada viaja, se queda en el último tiempo y no hay
     botón;
   · sin JS: el último tiempo, completo y quieto, sin botón. */
console.log('\n── Caso ECI: esquema del sistema modular ──\n');
for (const [tam, w, h, sel] of [['escritorio', 1440, 900, '.esquema--columna'], ['movil', 390, 844, '.esquema--linea']]) {
  for (const [modo, opciones] of [['con JS', {}], ['reducido', { reducedMotion: 'reduce' }], ['sin JS', { javaScriptEnabled: false }]]) {
    const ctx = await navegador.newContext({ viewport: { width: w, height: h }, ...opciones });
    const p = await ctx.newPage();
    await p.goto(`http://localhost:${PUERTO}/proyectos/eci-conference/`, { waitUntil: 'load' });
    const id = `${tam} · ${modo}`;
    const estado = () => p.$eval(sel, (e) => ({
      estado: e.dataset.estado,
      moviendo: e.getAnimations({ subtree: true }).length,
      oculto: e.querySelector('.esquema__lienzo')?.getAttribute('aria-hidden') === 'true',
      modulos: e.querySelectorAll('.modulo').length,
      boton: (() => { const b = e.querySelector('[data-esquema-control]'); return { visible: !!b?.offsetParent, nombre: b?.textContent.replace(/\s+/g, ' ').trim() ?? '', alto: b?.getBoundingClientRect().height ?? 0 }; })(),
    }));
    if (modo === 'sin JS') {
      const r = await estado();
      anota(r.estado === '5' && r.moviendo === 0 && r.modulos > 0 && !r.boton.visible, `${id} · el último tiempo, completo y quieto (${r.modulos} módulos), sin botón`);
      await ctx.close();
      continue;
    }
    await p.$eval(sel, (e) => e.closest('section').scrollIntoView({ block: 'center' }));
    /* Se mira durante 2,5 s si algo viaja y qué. */
    const visto = await p.$eval(sel, (e) => new Promise((res) => {
      const t0 = performance.now(); const nombres = new Set(); let mov = 0;
      const tick = () => {
        const a = e.getAnimations({ subtree: true });
        if (a.length) mov++;
        a.forEach((x) => nombres.add(x.transitionProperty ?? x.animationName));
        if (performance.now() - t0 > 2500) return res({ mov, nombres: [...nombres] });
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }));
    const r = await estado();
    if (modo === 'con JS') {
      anota(visto.mov > 0 && r.oculto, `${id} · se mueve solo al llegar y el lienzo va aria-hidden`);
      anota(r.boton.visible && /^Pausar · /.test(r.boton.nombre) && r.boton.alto >= 44, `${id} · botón «${r.boton.nombre}» de ${r.boton.alto} px`);
      await p.click(`${sel} [data-esquema-control]`);
      await p.waitForTimeout(800);   // lo que estuviera a medio camino acaba
      const t1 = (await estado()).estado;
      await p.waitForTimeout(3000);
      const r2 = await estado();
      anota(r2.estado === t1 && r2.moviendo === 0 && /^Reproducir · /.test(r2.boton.nombre), `${id} · «Pausar» lo para en el tiempo ${t1} y el botón pasa a «${r2.boton.nombre}»`);
    } else {
      const viaja = visto.nombres.some((n) => ['left', 'top', 'width', 'height', 'transform'].includes(n));
      anota(!viaja && r.estado === '5' && !r.boton.visible, `${id} · nada viaja (${visto.nombres.join(', ') || 'nada'}), último tiempo y sin botón`);
    }
    await ctx.close();
  }
}

/* ---- Retícula editorial · caso Izaskun (30/10/2026) ----
   CSS en bucle de 9 s con botón de pausa (2.2.2):
   · con JS: se anima; el botón «Pausar · …» mide 44; pulsarlo deja las
     animaciones en pausa y pasa a «Reproducir»; el dibujo va aria-hidden;
   · reducir movimiento y sin JS: nada se anima y no hay botón. */
console.log('\n── Caso Izaskun: retícula editorial ──\n');
for (const [modo, opciones] of [['con JS', {}], ['reducido', { reducedMotion: 'reduce' }], ['sin JS', { javaScriptEnabled: false }]]) {
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, ...opciones });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:${PUERTO}/proyectos/izaskun-etxebarria/`, { waitUntil: 'load' });
  if (modo !== 'sin JS') await p.$eval('[data-reticula]', (e) => e.scrollIntoView({ block: 'center' }));
  await p.waitForTimeout(800);
  const estado = () => p.$eval('[data-reticula]', (e) => {
    const an = e.getAnimations({ subtree: true });
    const b = e.querySelector('[data-reticula-control]');
    return {
      corriendo: an.filter((a) => a.playState === 'running').length,
      pausadas: an.filter((a) => a.playState === 'paused').length,
      oculto: e.querySelector('.reticula__lienzo').getAttribute('aria-hidden') === 'true',
      boton: { visible: !!b.offsetParent, nombre: b.textContent.replace(/\s+/g, ' ').trim(), alto: b.getBoundingClientRect().height },
    };
  });
  const r = await estado();
  if (modo === 'con JS') {
    anota(r.corriendo > 0 && r.oculto, `con JS · se anima (${r.corriendo} animaciones) y el dibujo va aria-hidden`);
    anota(r.boton.visible && /^Pausar · /.test(r.boton.nombre) && r.boton.alto >= 44, `con JS · botón «${r.boton.nombre}» de ${r.boton.alto} px`);
    await p.click('[data-reticula-control]');
    await p.waitForTimeout(300);
    const r2 = await estado();
    anota(r2.corriendo === 0 && r2.pausadas > 0 && /^Reproducir · /.test(r2.boton.nombre), `con JS · «Pausar» la congela (${r2.pausadas} en pausa) y el botón pasa a «${r2.boton.nombre}»`);
  } else {
    anota(r.corriendo === 0 && r.pausadas === 0 && !r.boton.visible, `${modo} · quieta, en su último tiempo, y sin botón`);
  }
  await ctx.close();
}

/* ---- Vídeos de los casos (VideoPausable, 29/10/2026) ----
   Cada vídeo de cada caso: un archivo por tamaño, en bucle, con el control
   del slider de la Home. Se mide sobre el archivo SERVIDO (AGENTS.md §2.9):
   · empieza en pausa (Johnny, 29/10/2026), sin descargar nada, con el
     control visible de 44 de alto y nombre propio («Reproducir · …»);
   · Reproducir carga el archivo de SU tamaño y lo arranca; Pausar lo para
     de verdad; nombre e icono cambian con el estado;
   · igual con reducir movimiento;
   · sin JS, la imagen fija con su alternativa y sin botón. */
console.log('\n── Casos: vídeos ──\n');
const CASOS = ['/proyectos/foc-i-cor/', '/proyectos/eci-conference/', '/proyectos/izaskun-etxebarria/', '/proyectos/elogio-de-la-linea/', '/proyectos/itza/'];
const TAMANOS = [['escritorio', 1440, 900], ['tableta', 820, 1180], ['movil', 390, 844]];
const estadoVideo = (p, i) => p.evaluate((i) => {
  const raiz = document.querySelectorAll('[data-video-pausable]')[i];
  if (!raiz) return null;
  const v = raiz.querySelector('video');
  const b = raiz.querySelector('[data-vp-control]');
  const img = raiz.querySelector('img');
  const r = b.getBoundingClientRect();
  const clave = innerWidth >= 1024 ? 'videoEscritorio' : innerWidth >= 768 ? 'videoTableta' : 'videoMovil';
  return {
    src: v.getAttribute('src'), paused: v.paused, t: v.currentTime, loop: v.loop, duracion: v.duration,
    listo: v.classList.contains('is-listo'), oculto: v.getAttribute('aria-hidden') === 'true',
    visible: getComputedStyle(b).display !== 'none', nombre: b.textContent.replace(/\s+/g, ' ').trim(),
    alto: r.height, parado: raiz.hasAttribute('data-parado'),
    alt: img?.alt ?? '', esperado: raiz.dataset[clave], auto: raiz.hasAttribute('data-vp-auto'),
  };
}, i);
const alVideo = (p, i) => p.evaluate((i) => document.querySelectorAll('[data-video-pausable]')[i]?.scrollIntoView({ block: 'center' }), i);
const cuantos = async (url) => { const p = await navegador.newPage(); await p.goto(`http://localhost:${PUERTO}${url}`, { waitUntil: 'load' }); const n = await p.evaluate(() => document.querySelectorAll('[data-video-pausable]').length); await p.close(); return n; };
for (const caso of CASOS) {
  const n = await cuantos(caso);
  anota(n > 0, `${caso} · ${n} vídeo(s)`);
  for (const [tam, w, h] of TAMANOS) {
    for (let i = 0; i < n; i++) {
      const id = `${caso} · ${tam} · vídeo ${i + 1}`;
      for (const [modo, opciones] of [['con JS', {}], ['reducido', { reducedMotion: 'reduce' }]]) {
        const ctx = await navegador.newContext({ viewport: { width: w, height: h }, ...opciones });
        const p = await ctx.newPage();
        await p.goto(`http://localhost:${PUERTO}${caso}`, { waitUntil: 'load' });
        // 1300 y no 900 (04/11/2026): los vídeos de los casos entran ahora con la
        // aparición al hacer scroll (1,2 s), y a mitad del desplazamiento el alto
        // del botón se mide en 43,99 px por el redondeo del subpíxel.
        await alVideo(p, i); await p.waitForTimeout(1300);
        // Empieza en pausa (Johnny, 29/10/2026): quieto, sin descargar nada y con el icono de reproducir.
        // Salvo `auto` (hero de Itza, 04/11/2026): arranca solo, una vez, con «Pausar» desde el
        // principio; con reducir movimiento, quieto como los demás.
        const a = await estadoVideo(p, i);
        const boton = p.locator('[data-vp-control]').nth(i);
        if (a.auto && modo === 'con JS') {
          await p.waitForFunction((i) => { const v = document.querySelectorAll('[data-video-pausable] video')[i]; return v && !v.paused && v.currentTime > 0; }, i, { timeout: 20000 }).catch(() => {});
          const a2 = await estadoVideo(p, i);
          anota(!a2.paused && !a2.loop && a2.src === a2.esperado && a2.visible && a2.alto >= 44 && a2.nombre.startsWith('Pausar · ') && a2.oculto && a2.alt.length >= 20,
            `${id} · ${modo} · arranca solo, una vez (${a2.duracion?.toFixed(1)} s), con «${a2.nombre}»`);
          await boton.click();
          const t1 = (await estadoVideo(p, i)).t; await p.waitForTimeout(400);
          const c = await estadoVideo(p, i);
          anota(c.paused && c.t === t1 && c.parado && c.nombre.startsWith('Reproducir · '), `${id} · ${modo} · Pausar lo para`);
          await ctx.close();
          continue;
        }
        anota(a.paused && !a.src && a.parado && a.visible && a.alto >= 44 && a.nombre.startsWith('Reproducir · ') && a.oculto && a.alt.length >= 20,
          `${id} · ${modo} · empieza en pausa, sin descargar, con «${a.nombre}» de ${Math.round(a.alto)} px`);
        await boton.click();
        await p.waitForFunction((i) => { const v = document.querySelectorAll('[data-video-pausable] video')[i]; return v && !v.paused && v.currentTime > 0 && v.classList.contains('is-listo'); }, i, { timeout: 20000 }).catch(() => {});
        const b = await estadoVideo(p, i);
        anota(b.src === b.esperado && !b.paused && !b.parado && b.nombre.startsWith('Pausar · '),
          `${id} · ${modo} · Reproducir carga su archivo (${b.src}) y lo arranca (${b.duracion.toFixed(1)} s, ${b.loop ? 'en bucle' : 'una vez'})`);
        await boton.click();
        const t1 = (await estadoVideo(p, i)).t; await p.waitForTimeout(400);
        const c = await estadoVideo(p, i);
        anota(c.paused && c.t === t1 && c.parado && c.nombre.startsWith('Reproducir · '), `${id} · ${modo} · Pausar lo para`);
        await ctx.close();
      }
    }
    { // sin JS: todos de una vez
      const ctx = await navegador.newContext({ viewport: { width: w, height: h }, javaScriptEnabled: false });
      const p = await ctx.newPage();
      await p.goto(`http://localhost:${PUERTO}${caso}`, { waitUntil: 'load' });
      const todos = await Promise.all([...Array(n).keys()].map((i) => estadoVideo(p, i)));
      anota(todos.every((a) => a && !a.src && !a.visible && a.alt.length >= 20), `${caso} · ${tam} · sin JS · imágenes fijas con alternativa y sin botón`);
      await ctx.close();
    }
  }
}

/* ---- Home en móvil: una ilustración al azar (03/11/2026) -----------------
   Sustituye al slider del 30/10. Nada se mueve, así que no hay botón:
   · con JS: una sola lámina a la vista, sin botón de pausa en el hero, y que
     no cambie mientras se mira; en diez cargas sale más de una distinta;
   · sin JS: la primera, la flor. */
console.log('\n── Home en móvil: ilustración del hero ──\n');
{
  const vista = (p) => p.$$eval('.hero__lamina', (l) => l.filter((x) => getComputedStyle(x).opacity === '1').map((x) => x.dataset.indice));
  const ctx = await navegador.newContext({ viewport: { width: 390, height: 844 } });
  const vistas = new Set();
  for (let i = 0; i < 10; i++) {
    const p = await ctx.newPage();
    await p.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
    const v = await vista(p);
    if (i === 0) {
      anota(v.length === 1, `con JS · una sola ilustración a la vista (${v.length})`);
      anota(await p.$('.hero [data-slider-control]') === null, 'con JS · sin botón de pausa en el hero');
      await p.waitForTimeout(3500);
      anota(JSON.stringify(await vista(p)) === JSON.stringify(v), 'con JS · no cambia mientras se mira');
    }
    vistas.add(v[0]);
    await p.close();
  }
  anota(vistas.size > 1, `con JS · cambia de una carga a otra (${vistas.size} distintas en 10)`);
  await ctx.close();
  const sin = await navegador.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await sin.newPage();
  await p.goto(`http://localhost:${PUERTO}/`, { waitUntil: 'load' });
  const v = await vista(p);
  anota(v.length === 1 && v[0] === '0', `sin JS · la flor (${v.join(', ')})`);
  await sin.close();
}

/* ---- Servicios: la banda del hero da UNA vuelta (03/11/2026) -----------
   Pasa por los tres colores en 5 s y vuelve al primero, sin botón: no se
   mueve más de 5 s (2.2.2). Se comprueba:
   · con JS: a 1 s ya ha cambiado; a 6 s ha vuelto al primero y ahí se queda;
     no hay botón de pausa;
   · reducir movimiento y sin JS: el color no cambia. */
console.log('\n── Servicios: fondo del hero ──\n');
for (const [modo, opciones] of [['con JS', {}], ['reducido', { reducedMotion: 'reduce' }], ['sin JS', { javaScriptEnabled: false }]]) {
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, ...opciones });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:${PUERTO}/servicios/`, { waitUntil: 'load' });
  const color = () => p.$eval('[data-fondos]', (e) => getComputedStyle(e).getPropertyValue('--surface-accent').trim());
  const c0 = await color();
  await p.waitForTimeout(1000);
  const c1 = await color();
  await p.waitForTimeout(5000);
  const c2 = await color();
  await p.waitForTimeout(3000);
  const c3 = await color();
  const boton = await p.$('[data-fondos-control]');
  // El primero de la lista (rosa desde el 05/11/2026), resuelto: la vuelta arranca al cargar, así que
  // en la primera lectura ya puede ir por el segundo.
  const primero = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--rose-ap').trim());
  if (modo === 'con JS') {
    anota(c1 !== primero, `con JS · el color cambia solo (${primero} → ${c1})`);
    anota(c2 === primero && c3 === primero, `con JS · en 6 s vuelve al primero y se queda (${c2}, ${c3})`);
    anota(boton === null, 'con JS · sin botón de pausa');
  } else {
    anota(c1 === c0 && c3 === c0 && boton === null, `${modo} · el color no cambia y no hay botón`);
  }
  await ctx.close();
}

/* ---- Servicios: las microanimaciones (03/11/2026) -------------------------
   Una vez, menos de 3 s, al verse: no necesitan botón (2.2.2). Con «reducir
   movimiento» no hay ninguna animación en marcha. */
console.log('\n── Servicios: microanimaciones ──\n');
for (const [modo, opciones] of [['con JS', {}], ['reducido', { reducedMotion: 'reduce' }]]) {
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, ...opciones });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:${PUERTO}/servicios/`, { waitUntil: 'load' });
  await p.$$eval('[data-plegable-boton][aria-expanded="false"], [data-estado="cerrado"]', (bs) => bs.forEach((b) => b.click()));
  const m = await p.$$eval('[data-microanimacion]', (ms) => ms.map((x) => {
    const anims = [...x.querySelectorAll('*')].flatMap((e) => e.getAnimations());
    return { n: anims.length, fin: anims.reduce((a, b) => Math.max(a, b.effect.getComputedTiming().endTime), 0) };
  }));
  if (modo === 'con JS') {
    anota(m.length === 11 && m.every((x) => x.n > 0 && x.fin <= 3000), `con JS · ${m.length} microanimaciones, la más larga acaba a los ${(Math.max(...m.map((x) => x.fin)) / 1000).toFixed(2)} s`);
  } else {
    anota(m.every((x) => x.n === 0), `${modo} · ninguna se anima`);
  }
  await ctx.close();
}

/* ---- Elogio de la línea: el fragmento del hero (03/11/2026) -------------
   Se justifica sin botón porque dura 5 s o menos y no se repite: se mide el
   archivo que sirve la web (AGENTS.md §2.9), no el comentario. */
console.log('\n── Elogio de la línea: hero ──\n');
{
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:${PUERTO}/proyectos/elogio-de-la-linea/`, { waitUntil: 'load' });
  await p.waitForFunction(() => { const v = document.querySelector('[data-hero-frase]'); return v && v.readyState >= 1; }, null, { timeout: 10000 });
  const v = await p.$eval('[data-hero-frase]', (v) => ({ dur: v.duration, loop: v.loop, muted: v.muted }));
  anota(v.dur <= 5.05 && !v.loop && v.muted, `hero · ${v.dur.toFixed(2)} s, sin bucle y en silencio`);
  await ctx.close();
}

await navegador.close();
servidor.close();
if (fallos) { console.error(`\n${fallos} comprobaciones fallan.`); process.exit(1); }
console.log('\nEl bucle del emblema de Estudio está declarado y se para con «reducir movimiento».');

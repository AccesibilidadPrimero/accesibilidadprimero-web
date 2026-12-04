/* ---------------------------------------------------------------------------
   La landing conversacional de Itza (03/12/2026). Ver
   src/paginas/itza/conversacion.astro.

   0. El idioma, el del navegador (Johnny, 04/12/2026: sin selector). Si no
      hay guion en ese idioma, castellano.
   1. «Hola, soy» se escribe letra a letra; después aparecen el logotipo y
      cómo empezar (escribiendo o con el micrófono). Sin pastillas: salen
      cuando empieza la conversación.
   2. Una pastilla abre la ventana (la barra y las pastillas se retiran, como
      en Contacto) y Itza responde con el guion (guion.ts), una burbuja por
      párrafo, tras los tres puntos. Debajo, las pastillas de lo que sigue.
   3. Lo escrito a mano (o dicho por voz) va a /api/chat, la IA de la demo.
   4. ✕ o Escape cierran la ventana; el foco vuelve a la barra.

   Lo que dice Itza entra en un role="log": el lector lo anuncia sin mover el
   foco. Cuando hay pastillas nuevas, el foco va a la primera, como en
   Contacto.
   --------------------------------------------------------------------------- */
import type { Guion } from '../paginas/itza/guion';

interface Mensaje { role: 'user' | 'assistant'; content: string }
const TOPE = 12; /* El del Worker (TOPE_PREGUNTAS). */

function iniciar() {
  const raiz = document.querySelector<HTMLElement>('[data-itza-producto]');
  if (!raiz) return;
  type Lang = 'es' | 'ca' | 'en';
  const datos = JSON.parse(raiz.dataset.itzaProducto ?? '{}') as { lang: Lang; guiones: Partial<Record<Lang, Guion>> };
  const navegador = (navigator.languages?.length ? navigator.languages : [navigator.language])
    .map((l) => l.toLowerCase().slice(0, 2)).find((l): l is Lang => l in datos.guiones);
  const lang: Lang = navegador ?? datos.lang;
  const G = { ...datos.guiones[lang]!, lang };
  if (lang !== datos.lang) {
    document.documentElement.lang = lang;
    document.title = G.titulo;
    const T = G as unknown as Record<string, string>;
    raiz.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => { el.textContent = T[el.dataset.t!]; });
    tecleoTexto(raiz, G.saludoH1);
  }
  const q = <T extends Element>(s: string) => raiz.querySelector<T>(s)!;
  const saludo = q<HTMLElement>('[data-itza-saludo]');
  const tecleo = q<HTMLElement>('[data-itza-tecleo]');
  const logo = q<HTMLElement>('[data-itza-logo]');
  const intro = q<HTMLElement>('[data-itza-intro]');
  const micIntro = q<HTMLButtonElement>('[data-itza-voz-intro]');
  const panel = q<HTMLElement>('#itza-panel');
  const log = q<HTMLElement>('[data-itza-log]');
  const rapidas = q<HTMLElement>('[data-itza-rapidas]');
  const fila = q<HTMLFormElement>('[data-itza-fila]');
  const campoFila = q<HTMLInputElement>('#itza-mensaje');
  const opciones = q<HTMLUListElement>('[data-itza-opciones]');
  const barra = q<HTMLFormElement>('[data-itza-barra]');
  const campoBarra = q<HTMLInputElement>('#itza-pregunta');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const vistos = new Set<string>();
  const historia: Mensaje[] = [];
  let preguntas = 0;
  let ocupado = false;

  const boton = (k: string) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = G.temas[k].pregunta;
    b.dataset.tema = k;
    return b;
  };
  const pendientes = (ids: string[]) => {
    if (ids.length === 0) return [];
    let lista = ids.filter((k) => !vistos.has(k));
    if (lista.length < 2) lista = Object.keys(G.temas).filter((k) => !vistos.has(k) && k !== 'demo').slice(0, 2).concat(vistos.has('demo') ? [] : ['demo']);
    return lista;
  };

  /* Las pastillas de la entrada, bajo el saludo. */
  const pintaOpciones = () => {
    opciones.replaceChildren(...G.inicioTemas.map((k) => { const li = document.createElement('li'); const b = boton(k); b.className = 'itza-opcion'; li.append(b); return li; }));
    opciones.hidden = G.inicioTemas.length === 0;
  };

  const linea = (texto: string, quien: 'tu' | 'itza') => {
    const p = document.createElement('p');
    if (quien === 'tu') p.className = 'tu';
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = (quien === 'tu' ? G.tu : G.yo) + ' ';
    p.append(sr, texto);
    log.append(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };
  const puntos = () => {
    const p = document.createElement('p');
    p.className = 'escribiendo';
    p.innerHTML = `<span class="sr-only">${G.escribiendo}</span><span class="punto"></span><span class="punto"></span><span class="punto"></span>`;
    log.append(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };
  const espera = (ms: number) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  const pintaRapidas = (ids: string[], enlaces: { texto: string; href: string }[] = [], ultima?: HTMLElement) => {
    const nodos: HTMLElement[] = pendientes(ids).filter(() => enlaces.length === 0).map(boton);
    for (const e of enlaces) { const a = document.createElement('a'); a.href = e.href; a.textContent = e.texto; nodos.push(a); }
    rapidas.replaceChildren(...nodos);
    rapidas.hidden = nodos.length === 0;
    if (ultima) { ultima.id ||= `itza-r-${log.children.length}`; rapidas.setAttribute('aria-labelledby', ultima.id); }
    nodos[0]?.focus();
  };

  const abrir = () => {
    if (!panel.hidden) return;
    panel.hidden = false;
    saludo.hidden = true;
    opciones.hidden = true;
    barra.hidden = true;
  };
  const cerrar = () => {
    panel.hidden = true;
    saludo.hidden = false;
    barra.hidden = false;
    pintaOpciones();
    campoBarra.focus();
  };

  async function tema(k: string) {
    if (ocupado) return;
    ocupado = true;
    const t = G.temas[k];
    if (k !== 'sectores') vistos.add(k);
    abrir();
    rapidas.hidden = true;
    linea(t.pregunta, 'tu');
    historia.push({ role: 'user', content: t.pregunta });
    let ultima: HTMLElement | undefined;
    for (const parrafo of t.respuesta) {
      const p = puntos();
      await espera(500 + Math.min(parrafo.length * 6, 900));
      p.remove();
      ultima = linea(parrafo, 'itza');
    }
    historia.push({ role: 'assistant', content: t.respuesta.join('\n\n') });
    pintaRapidas(t.siguen, t.enlaces, ultima);
    if (!rapidas.querySelector('button, a')) campoFila.focus();
    ocupado = false;
  }

  async function libre(texto: string) {
    if (ocupado || !texto.trim()) return;
    ocupado = true;
    abrir();
    rapidas.hidden = true;
    linea(texto, 'tu');
    if (preguntas >= TOPE) { linea(G.limite, 'itza'); ocupado = false; return; }
    preguntas++;
    historia.push({ role: 'user', content: texto });
    const p = puntos();
    let respuesta = '';
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: historia.slice(-TOPE * 2), lang: G.lang }) });
      const datos = (await r.json().catch(() => ({}))) as { reply?: string };
      if (!r.ok || !datos.reply) throw new Error(String(r.status));
      respuesta = datos.reply;
      historia.push({ role: 'assistant', content: respuesta });
    } catch {
      historia.pop();
      respuesta = G.error;
    }
    p.remove();
    const ultima = linea(respuesta, 'itza');
    pintaRapidas(G.libre, [], ultima);
    if (!rapidas.querySelector('button')) campoFila.focus();
    ocupado = false;
  }

  /* Las pastillas, dentro y fuera de la ventana. */
  raiz.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-tema]');
    if (b) tema(b.dataset.tema!);
  });
  barra.addEventListener('submit', (e) => { e.preventDefault(); const v = campoBarra.value; campoBarra.value = ''; barra.classList.remove('con-texto'); libre(v).then(() => { if (rapidas.hidden) campoFila.focus(); }); });
  fila.addEventListener('submit', (e) => { e.preventDefault(); const v = campoFila.value; campoFila.value = ''; libre(v); });
  campoBarra.addEventListener('input', () => barra.classList.toggle('con-texto', campoBarra.value.trim() !== ''));
  q<HTMLButtonElement>('[data-itza-cerrar]').addEventListener('click', cerrar);
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });

  /* La voz, como en Contacto: lo que se oye se escribe en el campo y se envía. */
  type Reconocimiento = { lang: string; interimResults: boolean; start(): void; stop(): void;
    onresult: ((e: { results: { 0: { 0: { transcript: string } } } }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };
  const SR = window as unknown as { SpeechRecognition?: new () => Reconocimiento; webkitSpeechRecognition?: new () => Reconocimiento };
  const Constructor = SR.SpeechRecognition ?? SR.webkitSpeechRecognition;
  if (Constructor) {
    const rec = new Constructor();
    rec.lang = { es: 'es-ES', ca: 'ca-ES', en: 'en-GB' }[G.lang] ?? 'es-ES';
    rec.interimResults = false;
    const micros: [HTMLButtonElement, HTMLFormElement, HTMLInputElement][] = [
      [barra.querySelector('[data-itza-voz]')!, barra, campoBarra],
      [fila.querySelector('[data-itza-voz]')!, fila, campoFila],
    ];
    let activo: (typeof micros)[number] | null = null;
    const parar = () => {
      micIntro.classList.remove('escuchando');
      if (!activo) return;
      activo[0].classList.remove('escuchando');
      activo[0].querySelector('[data-itza-voz-texto]')!.textContent = G.hablar;
      activo = null;
    };
    rec.onresult = (e) => { const m = activo; parar(); if (!m) return; m[2].value = e.results[0][0].transcript; m[1].requestSubmit(); };
    rec.onend = parar;
    rec.onerror = parar;
    barra.classList.add('con-voz');
    /* El micrófono del texto de bienvenida hace lo mismo que el de la barra. */
    raiz.querySelector<HTMLElement>('[data-itza-con-voz]')!.hidden = false;
    raiz.querySelector<HTMLElement>('[data-itza-sin-voz]')!.hidden = true;
    micIntro.addEventListener('click', () => {
      micIntro.classList.toggle('escuchando', !micros[0][0].classList.contains('escuchando'));
      micros[0][0].click();
    });
    for (const m of micros) {
      m[0].hidden = false;
      m[0].addEventListener('click', () => {
        if (activo) { rec.stop(); parar(); return; }
        activo = m;
        m[0].classList.add('escuchando');
        m[0].querySelector('[data-itza-voz-texto]')!.textContent = G.escuchando;
        try { rec.start(); } catch { parar(); }
      });
    }
  }

  /* El saludo, letra a letra (Johnny, 03/12/2026: «más fluido»). El texto
     entero se coloca desde el principio, invisible, y las letras aparecen
     con un fundido corto a un ritmo constante: así nada salta mientras se
     escribe. Después, el logotipo y cómo empezar. Con movimiento reducido,
     todo a la vez. */
  pintaOpciones();
  const muestra = () => { logo.classList.add('visto'); intro.classList.add('visto'); };
  if (reduce) { muestra(); return; }
  const texto = tecleo.textContent ?? '';
  const letras = [...texto].map((c) => { const sp = document.createElement('span'); sp.className = 'letra'; sp.textContent = c; return sp; });
  tecleo.replaceChildren(...letras);
  let t = 450;
  letras.forEach((sp, n) => {
    setTimeout(() => sp.classList.add('vista'), t);
    t += /[.,]/.test(texto[n]) ? 260 : 45;
  });
  setTimeout(() => logo.classList.add('visto'), t + 150);
  setTimeout(() => intro.classList.add('visto'), t + 650);
}

function tecleoTexto(raiz: HTMLElement, texto: string) {
  const el = raiz.querySelector<HTMLElement>('[data-itza-tecleo]');
  if (el) el.textContent = texto;
}

iniciar();

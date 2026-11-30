/* ---------------------------------------------------------------------------
   «Leer más» solo para la vista (30/11/2026).

   Lo comparten Disclosure.astro (Home y guía) y Bloque.astro (`desplegable`,
   Servicios). El porqué está en la cabecera de Disclosure.astro; aquí, el
   cómo:

   · Plegado = `data-plegado` en el panel: recortado a la vista con la técnica
     de `.sr-only`, presente en el árbol de accesibilidad. El lector lo lee
     seguido, sin botón.
   · El botón (aria-hidden, tabindex -1) solo cambia lo que se VE. Su estado
     va en `data-estado`, no en `aria-expanded`: no lo oye nadie.
   · Teclado: el panel plegado es una parada de tabulación (tabindex 0). Al
     recibir el foco se despliega. Al perderlo, ya abierto, deja de ser
     parada. El tabindex se quita en el `blur` y no en el `focus`: si se le
     quita a un elemento que tiene el foco, el navegador lo suelta y el foco
     se pierde en el <body> (regla 01).
   · Si el foco llega a un enlace de DENTRO del panel plegado (por ejemplo,
     con Mayúsculas+Tab desde abajo), también se despliega: nunca hay foco
     dentro de algo que no se ve (2.4.7).
   --------------------------------------------------------------------------- */

export function prepararPlegable(boton: HTMLElement, panel: HTMLElement, label: HTMLElement | null) {
  const abierto = () => !panel.hasAttribute('data-plegado');

  const pintar = () => {
    const a = abierto();
    boton.dataset.estado = a ? 'abierto' : 'cerrado';
    if (label) {
      label.textContent = a
        ? (boton.dataset.labelCerrado ?? 'Leer menos')
        : (boton.dataset.labelAbierto ?? 'Leer más');
    }
    // Plegado, el panel es la parada del teclado. Abierto, deja de serlo
    // (pero no mientras tenga el foco: ver arriba).
    if (!a) panel.tabIndex = 0;
    else if (document.activeElement !== panel) panel.removeAttribute('tabindex');
  };

  const abrir = () => {
    if (abierto()) return;
    panel.removeAttribute('data-plegado');
    panel.setAttribute('data-entrando', '');
    pintar();
  };
  const cerrar = () => {
    if (!abierto()) return;
    panel.setAttribute('data-plegado', '');
    panel.removeAttribute('data-entrando');
    pintar();
  };

  panel.addEventListener('animationend', () => panel.removeAttribute('data-entrando'));
  boton.addEventListener('click', () => (abierto() ? cerrar() : abrir()));
  panel.addEventListener('focusin', abrir);
  panel.addEventListener('blur', () => { if (abierto()) panel.removeAttribute('tabindex'); });

  pintar();
  return { abrir, cerrar, abierto };
}

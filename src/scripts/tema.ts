/* ---------------------------------------------------------------------------
   Modo oscuro · el interruptor (30/11/2026).

   Los colores están en tokens.css; aquí solo se decide cuál toca y se
   recuerda. Johnny decidió guardar la elección (lo dicen Cookies y
   Privacidad): una sola clave, `ap-tema`, con «oscuro» o «claro», en el
   navegador de la persona. No sale de su ordenador.

   · Cada botón `[data-tema-boton]` es un interruptor: nombre fijo («Modo
     oscuro») y `aria-pressed` con el estado. El lector dice «Modo oscuro,
     botón de alternancia, pulsado».
   · Sin elección guardada, manda el sistema, y si el sistema cambia mientras
     la página está abierta, el botón se actualiza.
   · Sin JS los botones no se pintan (AGENTS.md §5) y el modo oscuro sigue
     funcionando solo, por el sistema.
   --------------------------------------------------------------------------- */
const CLAVE = 'ap-tema';
const raiz = document.documentElement;
const sistema = window.matchMedia('(prefers-color-scheme: dark)');

const oscuro = () => raiz.dataset.tema ? raiz.dataset.tema === 'oscuro' : sistema.matches;

function pintar() {
  const o = String(oscuro());
  document.querySelectorAll<HTMLButtonElement>('[data-tema-boton]').forEach((b) => b.setAttribute('aria-pressed', o));
}

document.querySelectorAll<HTMLButtonElement>('[data-tema-boton]').forEach((b) => {
  b.addEventListener('click', () => {
    const nuevo = oscuro() ? 'claro' : 'oscuro';
    raiz.dataset.tema = nuevo;
    try { localStorage.setItem(CLAVE, nuevo); } catch { /* sin almacenamiento: vale para esta página */ }
    pintar();
  });
});
sistema.addEventListener('change', pintar);
pintar();

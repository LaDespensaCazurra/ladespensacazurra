const FOTOS_CARRUSEL = [
  { alt: "Cremas y patés La Chinata", ancho: 1400 },
  { alt: "Tarros de miel La Cazurra", ancho: 1400 },
  { alt: "Aceites y condimentos La Chinata", ancho: 1400 },
  { alt: "Chocolates Santocildes", ancho: 1400 },
  { alt: "Vinos blanco y rosado", ancho: 1400 },
  { alt: "Polvorones La Chinata", ancho: 1400 }
];

function crearCarrusel() {
  const fotos = FOTOS_CARRUSEL.map((foto, i) => {
    const numero = i + 1;
    const ruta = `img/carrusel/carrusel-${numero}`;
    return `<div class="carrusel-foto${i === 0 ? " activa" : ""}" style="--carrusel-fondo:url('${ruta}-movil.webp')" role="group" aria-roledescription="diapositiva" aria-label="${numero} de ${FOTOS_CARRUSEL.length}" aria-hidden="${i !== 0}">
      <img src="${ruta}.webp" srcset="${ruta}-movil.webp 800w, ${ruta}.webp ${foto.ancho}w" sizes="(max-width: 780px) calc(100vw - 40px), 500px" alt="${foto.alt}"${i === 0 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy" decoding="async"'}></div>`;
  }).join("");
  return `<div class="carrusel" role="region" aria-roledescription="carrusel" aria-label="Imágenes de nuestros productos. Se pausa al enfocarlo." tabindex="0">
    <div class="carrusel-escenario">${fotos}</div>
    <span class="carrusel-estado" aria-live="polite" aria-atomic="true"></span>
  </div>`;
}

function iniciarCarrusel(carrusel) {
  const fotos = [...carrusel.querySelectorAll(".carrusel-foto")];
  const escenario = carrusel.querySelector(".carrusel-escenario");
  const estado = carrusel.querySelector(".carrusel-estado");
  const movimientoReducido = matchMedia("(prefers-reduced-motion: reduce)");
  let actual = 0, temporizador, raton = false, foco = false, toque = null;

  const programar = () => {
    clearTimeout(temporizador);
    if (!movimientoReducido.matches && !raton && !foco && !document.hidden) {
      temporizador = setTimeout(() => mostrar(actual + 1, false), 5000);
    }
  };
  const mostrar = (indice, manual) => {
    const anterior = actual;
    actual = (indice + fotos.length) % fotos.length;
    fotos.forEach((foto, i) => {
      foto.classList.toggle("activa", i === actual);
      foto.classList.toggle("saliente", i === anterior && i !== actual);
      foto.setAttribute("aria-hidden", String(i !== actual));
    });
    if (manual) estado.textContent = `Imagen ${actual + 1} de ${fotos.length}: ${FOTOS_CARRUSEL[actual].alt}`;
    programar();
  };
  const visibilidad = () => programar();
  const cambioMovimiento = () => programar();

  carrusel.addEventListener("mouseenter", () => { raton = true; programar(); });
  carrusel.addEventListener("mouseleave", () => { raton = false; programar(); });
  carrusel.addEventListener("focusin", () => { foco = true; programar(); });
  carrusel.addEventListener("focusout", e => {
    if (!carrusel.contains(e.relatedTarget)) { foco = false; programar(); }
  });
  escenario.addEventListener("touchstart", e => {
    if (e.touches.length === 1) toque = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  escenario.addEventListener("touchend", e => {
    if (!toque || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - toque.x, dy = e.changedTouches[0].clientY - toque.y;
    toque = null;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.2) mostrar(actual + (dx < 0 ? 1 : -1), true);
  }, { passive: true });
  escenario.addEventListener("touchcancel", () => { toque = null; });
  document.addEventListener("visibilitychange", visibilidad);
  movimientoReducido.addEventListener("change", cambioMovimiento);

  const precargar = () => fotos.slice(1).forEach(foto => { foto.querySelector("img").loading = "eager"; });
  const primera = fotos[0].querySelector("img");
  const prepararFotos = () => {
    if (primera.complete) precargar();
    else primera.addEventListener("load", precargar, { once: true });
  };
  let observador;
  if ("IntersectionObserver" in window) {
    observador = new IntersectionObserver(entradas => {
      if (entradas.some(entrada => entrada.isIntersecting)) {
        observador.disconnect();
        prepararFotos();
      }
    }, { rootMargin: "300px" });
    observador.observe(carrusel);
  } else prepararFotos();
  programar();

  return () => {
    clearTimeout(temporizador);
    document.removeEventListener("visibilitychange", visibilidad);
    movimientoReducido.removeEventListener("change", cambioMovimiento);
    if (observador) observador.disconnect();
    primera.removeEventListener("load", precargar);
  };
}

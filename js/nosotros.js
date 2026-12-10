/* ===== Nosotros: radar de protección =====
   Guárdalo como js/nosotros.js (lo carga nosotros.html). */
(function () {
  const radar = document.getElementById("nosRadar");
  if (!radar) return;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodos = [...radar.querySelectorAll(".nodo")];
  const paneles = [...document.querySelectorAll(".nos-panel")];
  const caja = document.querySelector(".nos-paneles");
  const barra = document.querySelector(".nos-bar");
  let activo = 0, auto = !reduce, timer;

  /* ---------- Pestañas ---------- */
  function elegir(i, manual) {
    activo = i;
    nodos.forEach((n, k) => {
      n.setAttribute("aria-selected", k === i);
      n.tabIndex = k === i ? 0 : -1;
    });
    paneles.forEach((p, k) => {
      p.hidden = k !== i;
      if (k === i) { p.classList.remove("cambia"); void p.offsetWidth; p.classList.add("cambia"); }
    });
    if (manual) { auto = false; detener(); } else programar();
  }
  function detener() { clearTimeout(timer); barra.classList.remove("corre"); }
  function programar() {
    detener();
    if (!auto) return;
    void barra.offsetWidth;
    barra.classList.add("corre");
    timer = setTimeout(() => elegir((activo + 1) % nodos.length, false), 7000);
  }

  nodos.forEach((n, i) => n.addEventListener("click", () => elegir(i, true)));
  radar.addEventListener("keydown", e => {
    const sig = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let i = null;
    if (sig) i = (activo + sig + nodos.length) % nodos.length;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = nodos.length - 1;
    if (i === null) return;
    e.preventDefault();
    elegir(i, true);
    nodos[i].focus();
  });
  // Pausa el avance automático mientras la persona lee el texto
  caja.addEventListener("mouseenter", detener);
  caja.addEventListener("mouseleave", () => { if (auto) programar(); });
  caja.addEventListener("focusin", detener);

  elegir(0, false);

  /* ---------- Radar: barrido y amenazas simuladas ---------- */
  // [ángulo en grados (0 = arriba, sentido del reloj), distancia al centro en % del ancho]
  const POS = [[20, 24], [75, 32], [110, 22], [165, 30], [205, 26], [250, 33], [290, 21], [340, 31]];
  const cont = document.getElementById("nosBlips");
  const cuenta = document.getElementById("nosCuenta");
  const blips = POS.map(([ang, r]) => {
    const el = document.createElement("span");
    const rad = ang * Math.PI / 180;
    el.style.left = (50 + r * Math.sin(rad)) + "%";
    el.style.top = (50 - r * Math.cos(rad)) + "%";
    cont.appendChild(el);
    return { el, ang, e: null };
  });

  if (reduce) {
    blips.forEach(b => b.el.className = "blip ok");
    cuenta.textContent = blips.length;
    return;
  }

  let ang = 0, ultimo = 0, total = 0, raf = 0;
  function cuadro(t) {
    const dt = Math.min((t - (ultimo || t)) / 1000, 0.1);
    ultimo = t;
    ang = (ang + dt * 40) % 360;           // una vuelta cada 9 s
    radar.style.setProperty("--a", ang.toFixed(1));
    blips.forEach(b => {
      const d = (ang - b.ang + 360) % 360; // cuánto ya pasó el barrido por este punto
      const s = d < 140 ? "ok" : d < 290 ? "off" : "amenaza";
      if (s !== b.e) {
        if (s === "ok") cuenta.textContent = ++total;
        b.e = s;
        b.el.className = s === "off" ? "blip" : "blip " + s;
      }
    });
    raf = requestAnimationFrame(cuadro);
  }
  // Solo anima cuando la sección está a la vista
  new IntersectionObserver(([x]) => {
    if (x.isIntersecting) { ultimo = 0; raf = requestAnimationFrame(cuadro); }
    else cancelAnimationFrame(raf);
  }, { threshold: .15 }).observe(radar);
})();

/* ===== Página de contacto ===== (guárdalo como js/contacto.js) */
(function () {
  const WHATSAPP = "525624309805";
  const CORREO = "imartinez@cosi-bio.com.mx";
  const form = document.getElementById("ctForm");
  const error = document.getElementById("ctError");

  document.getElementById("anio").textContent = new Date().getFullYear();

  /* Arma el mensaje con lo que la persona escribió */
  function mensaje() {
    const d = new FormData(form);
    const partes = ["Hola, soy " + (d.get("nombre") || "").trim() + "."];
    if (d.get("espacio")) partes.push("Espacio: " + d.get("espacio") + ".");
    if (d.get("plaga")) partes.push("Plaga: " + d.get("plaga") + ".");
    partes.push((d.get("mensaje") || "").trim());
    return partes.join(" ");
  }

  function valido() {
    const ok = form.nombre.value.trim() && form.mensaje.value.trim();
    error.hidden = !!ok;
    if (!ok) (form.nombre.value.trim() ? form.mensaje : form.nombre).focus();
    return !!ok;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!valido()) return;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje()), "_blank", "noopener");
  });

  document.getElementById("ctCorreo").addEventListener("click", () => {
    if (!valido()) return;
    location.href = "mailto:" + CORREO +
      "?subject=" + encodeURIComponent("Consulta desde el sitio web") +
      "&body=" + encodeURIComponent(mensaje());
  });

  form.addEventListener("input", () => { error.hidden = true; });

  /* Botones "Copiar" */
  document.querySelectorAll(".ct-copiar").forEach(btn => {
    btn.addEventListener("click", async () => {
      const texto = btn.dataset.copiar;
      try {
        await navigator.clipboard.writeText(texto);
      } catch (_) {
        const t = document.createElement("textarea");
        t.value = texto;
        document.body.appendChild(t);
        t.select();
        try { document.execCommand("copy"); } catch (__) {}
        t.remove();
      }
      const original = btn.textContent;
      btn.textContent = "¡Copiado!";
      btn.classList.add("listo");
      setTimeout(() => { btn.textContent = original; btn.classList.remove("listo"); }, 1800);
    });
  });
})();

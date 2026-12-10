/*
  CÓMO AGREGAR O EDITAR PRODUCTOS
  1. Copia un bloque { ... } de la lista y cambia sus datos.
  2. "id" debe ser único, en minúsculas y sin espacios (usa guiones).
  3. Foto:          img/productos/<id>.jpg   (si no existe, se muestra una imagen genérica)
  4. Ficha técnica: fichas/<id>.pdf          (ejemplo: fichas/cebadero-captura-multiple.pdf)
  5. categoria debe ser: roedores, insectos o jardineria.
*/
const WHATSAPP = "525624309805";

const productos = [
  { id:"FT-actuagel", nombre:"Actua gel 10g", categoria:"insectos", precio:"$690 MXN",
    descripcion:"Es un insecticida formulado exclusivamente para el control de especies de cucarachas.",
    uso:"Atrayente alimenticio, para el control de cucarachas.",
    como:"Aplique punto por punto; cada punto debe medir aproximadamente 5 mm de diámetro, equivalente a 0.1 g. También puede colocarse en líneas dentro de grietas o refugios.", img:"img/actua-gel-10g.png", fichas:"fichas/FT-actuagel.pdf" },
  { id:"FT-avellum", nombre:"Avellum", categoria:"jardineria", precio:"$250 MXN",
    descripcion:"actúa sobre quimiorreceptores y papilas gustativas de diversas especies para reducir posas y daños.",
    uso:"Ayuda a limitar el daño provocado por aves, permite proteger jardines y áreas verdes",
    como:"Agite bien antes de usar. Calibre el equipo de aplicación y determine el volumen de agua, el agua para la mezcla debe tener un pH de 7 o mayor", img:"img/avellum.png", fichas:"fichas/FT-avellum.pdf" },
  { id:"FT-yacayo-bote60", nombre:"Ya Cayó Bote 60g", categoria:"roedores", precio:"$395 MXN",
    descripcion:"Cebo listo para usarse en formulación pellet para el control de ratas y ratones.",
    uso:"Está diseñado para el control de roedores en áreas residenciales, industriales y pecuaria",
    como:"Coloque los pellets como puntos de cebo a lo largo de muros o rutas de tránsito, especialmente en pasillos y perímetros internos donde exista actividad de roedores.", img:"img/ya-cayo-bote60g.png", fichas:"fichas/FT-yacayo-bote60.pdf" },
  { id:"FT-lacuka", nombre:"Ya Cayó La Cuka", categoria:"insectos", precio:"$480 MXN",
    descripcion:"Es un sistema de control de plagas diseñado específicamente para la eliminación masiva decucarachas.",
    uso:"Trampa de cebo en gel con atrayente diseñado para atraer cucarachas.",
    como:"Para su uso, ubicar las trampas en los puntos de actividad o refugio señalados: debajo de fregaderos, cerca de estufas, detrás de refrigeradores.", img:"img/ya-cayo-lacuka.png", fichas:"fichas/FT-lacuka.pdf" },
  { id:"FT-chicaloprotec", nombre:"Chicaloprotec", categoria:"jardineria", precio:"$320 MXN",
    descripcion:"Producto botánico con extracto de chicalote para el control de insectos que dañan plantas en jardines.",
    uso:"Es un insecticida botánico para el control de insectos que dañan plantas en jardines. Su acción se debe a un grupo de componentes orgánicos con diferentes modos de acción.",
    como:"las aplicaciones al detectar la presencia de la plaga, con un intervalo de 7 días entre cada aplicación.", img:"img/chicaloprotec.png", fichas:"fichas/FT-chicaloprotec.pdf" },
  { id:"FT-cirano-20ce", nombre:"Cirano 20 CE", categoria:"insectos", precio:"$285 MXN",
    descripcion:"Es un concentrado emulsionable a base de cipermetrina. Actúa como insecticida y/o acaricida no sistémico por contacto y acción estomacal.",
    uso:"Es un insecticida de uso urbano para uso exclusivo de aplicadores de plaguicidas y está autorizado para el control de diversas plagas voladoras y rastreras.",
    como:"Asperjar bien paredes, techos, pisos, falsos plafones y debajo de equipos y mobiliario como alacenas y anaqueles.", img:"img/cirano-20ce.png", fichas:"fichas/FT-cirano-20ce.pdf" },
  { id:"FT-cirano-40-10g", nombre:"Cirano 40 10g", categoria:"insectos", precio:"$540 MXN",
    descripcion:"Insecticida piretroide para control de plagas urbanas, por acción de contacto y efecto residual.",
    uso:"Es un insecticida piretroide a base de cipermetrina, formulado como polvo humectable.",
    como:"Dosis de 2.5 a 5 g por litro de agua para cubrir aproximadamente 25 m² asperjados, aplicar mediante aspersión dirigida en grietas, hendiduras, zoclos, etc.", img:"img/cirano-40-10g.png", fichas:"fichas/FT-cirano-40-10g.pdf" },
  { id:"FT-cirano-plus", nombre:"Cirano Plus", categoria:"insectos", precio:"$430 MXN",
    descripcion:"Es un insecticida formulado como concentrado emulsionable a base de cipermetrina",
    uso:"Control de insectos rastreros y voladores, tiene acción por contacto e ingestión y también inhibe la alimentación.",
    como:"Es un líquido concentrado que debe diluirse en las dosis recomendadas con agua, Asperjar bien paredes, techos, pisos y falsos plafones.", img:"img/cirano-plus.png", fichas:"fichas/FT-cirano-plus.pdf" },
  { id:"FT-dactor-flow", nombre:"Dactor Flow", categoria:"insectos", precio:"$365 MXN",
    descripcion:"Es un insecticida piretroide con buen efecto inicial y residual.",
    uso:"Actúa por contacto e ingestión y puede aplicarse con cualquier aspersor convencional.",
    como:"Aplicación con aspersor convencional, 10ml/L de agua en plagas generales.", img:"img/dactor-flow.png", fichas:"fichas/FT-dactor-flow.pdf" },
  { id:"FT-dactor-p", nombre:"Dactor P", categoria:"insectos", precio:"$410 MXN",
    descripcion:"Insecticida en polvo a base de deltametrina, listo para su uso.",
    uso:"Polvo impermeable al agua, listo para usarse, con efecto de derribo y control residual para insectos voladores y rastreros..",
    como:"El producto se aplica directamente, sin necesidad de preparación de mezcla. Para interiores, aplicar ligera y uniformemente en lugares frecuentados por las plagas.", img:"img/dactor-p.png", fichas:"fichas/FT-dactor-p.pdf" },
  { id:"FT-diablex", nombre:"Diablex", categoria:"insecticida", precio:"$295 MXN",
    descripcion:"Insecticida piretroide a base de bifentrina en suspensión acuosa para uso en interiores y exteriores.",
    uso:"Controla diversas plagas rastreras y voladoras y se caracteriza por su acción residual, por lo que continúa actuando después de la aplicación.",
    como:"Diluir de 10 a 20 mL de DIABLEX por cada litro de agua. Aplicar la mezcla sobre las superficies y puntos donde las plagas se refugian o transitan.", img:"img/diablex.png", fichas:"fichas/FT-diablex.pdf" },
  { id:"FT-difarat-bloque-28g", nombre:"Difarat Bloque 28g", categoria:"roedores", precio:"$350 MXN",
    descripcion:"Rodenticida de primera generación a base de difacinona para control de ratas y ratones.",
    uso:"Rodenticida anticoagulante de primera generación, formulado en bloques extrudados parafinados..",
    como:"El producto no requiere preparación previa. Localice los sitios de alimentación, tránsito y reposo de los roedores y coloque DIFARAT en esos lugares o en la entrada de madrigueras.", img:"img/difarat-bloque-28g.png", fichas:"fichas/FT-difarat-bloque-28g.pdf" }
];

const NOMBRES = { roedores:"Roedores", insectos:"Insectos", jardineria:"Jardinería" };
const $ = id => document.getElementById(id);
const rejilla = $("rejilla"), detalle = $("detalle");
let categoria = "todos", texto = "";

const foto = p => p.img || `img/productos/${p.id}.jpg`;
const ficha = p => `fichas/${p.id}.pdf`;
const wa = p => `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(`Hola, quiero cotizar: ${p.nombre}`);
const SIN_FOTO = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#EFF6FA"/><text x="200" y="158" text-anchor="middle" fill="#5C6F7E" font-family="Arial" font-size="20">Imagen próximamente</text></svg>`);
const conFallback = img => img.addEventListener("error", () => { img.src = SIN_FOTO }, { once:true });

function mostrar() {
  const q = texto.trim().toLowerCase();
  const lista = productos.filter(p =>
    (categoria === "todos" || p.categoria === categoria) &&
    (p.nombre + " " + p.descripcion).toLowerCase().includes(q));
  rejilla.innerHTML = "";
  lista.forEach(p => {
    const a = document.createElement("article");
    a.className = "tarjeta";
    a.innerHTML = `
      <div class="foto"><img src="${foto(p)}" alt="${p.nombre}" loading="lazy"></div>
      <div class="info">
        <h2>${p.nombre}</h2>
        <p>${p.descripcion}</p>
        <div class="precio">${p.precio}</div>
        <div class="botones">
          <button class="btn btn-sm" data-id="${p.id}">Ver detalles</button>
          <a class="btn btn-sm btn-borde" href="${ficha(p)}" download>Ficha técnica</a>
        </div>
      </div>`;
    conFallback(a.querySelector("img"));
    rejilla.appendChild(a);
  });
  if (!lista.length) rejilla.innerHTML = `<p class="vacio">No encontramos productos con esa búsqueda. Prueba con otra palabra o escríbenos por WhatsApp.</p>`;
  $("conteo").textContent = lista.length + (lista.length === 1 ? " producto" : " productos");
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.cat === categoria));
}

function abrir(id) {
  const p = productos.find(x => x.id === id);
  $("dImg").src = foto(p); $("dImg").alt = p.nombre; conFallback($("dImg"));
  $("dNombre").textContent = p.nombre;
  $("dCat").textContent = NOMBRES[p.categoria];
  $("dUso").textContent = p.uso;
  $("dComo").textContent = p.como;
  $("dPrecio").textContent = p.precio;
  $("dFicha").href = ficha(p);
  $("dWa").href = wa(p);
  detalle.showModal();
}

$("chips").addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) { categoria = c.dataset.cat; mostrar(); } });
$("buscar").addEventListener("input", e => { texto = e.target.value; mostrar(); });
rejilla.addEventListener("click", e => { const b = e.target.closest("button[data-id]"); if (b) abrir(b.dataset.id); });
$("cerrar").addEventListener("click", () => detalle.close());
detalle.addEventListener("click", e => { if (e.target === detalle) detalle.close(); });

const inicial = new URLSearchParams(location.search).get("categoria");
if (NOMBRES[inicial]) categoria = inicial;
mostrar();
$("anio").textContent = new Date().getFullYear();

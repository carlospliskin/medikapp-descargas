/*
 * Ordo · menú, pie, botón de WhatsApp y planes. Se escriben UNA sola vez aquí y todas las páginas los comparten.
 * Cada página pone en <body data-raiz="..."> la ruta a la raíz ("" en la raíz, "../" en subcarpetas)
 * y data-pagina="inicio|farmacia|paleteria|barberia|nosotros|soporte|legal" para marcar su sección en el menú.
 *
 * DATOS DE CONTACTO Y PRECIOS: cámbialos aquí y se actualizan en todo el sitio.
 */
const ORDO = {
  whatsapp: "525654538199",            // lada de país + 10 dígitos, sin espacios ni signos
  whatsappVisible: "56 5453 8199",
  // Mientras no exista el dominio ordosistemas.com, el correo de la empresa (el mismo de las páginas legales publicadas)
  correoSoporte: "ordosistemas.mx@gmail.com",
  correoContacto: "ordosistemas.mx@gmail.com",
  horario: "Lunes a sábado, 9:00 a 19:00 (hora del centro de México)",
  descargas: "descargas/",              // la página de descargas vive en el mismo sitio, en /descargas/
  diasPrueba: 15,
  // Precios de Ordo Farmacia: los mismos de la app del dueño (panel del proveedor, VendorPricing, decisión del 30-nov-2026).
  // En pesos, IVA incluido. Todas las funciones en todos los planes. Si los cambias en el panel, cámbialos aquí también.
  preciosDeEjemplo: false,
  precios: { sucursales: { 1: 299, 2: 499, 3: 649 }, sucursalExtra: 150, cajaExtra: 79, cajasIncluidas: 2, mesesPagaAnual: 10 },
  incluye: ["Caja en tableta Android o PC con Windows", "Inventario con lotes y caducidades", "Antibióticos con receta y controlados con PIN",
    "Cortes de caja a ciegas y turnos", "Traspasos entre sucursales", "App del dueño con ventas y ganancia", "Funciona sin internet",
    "Soporte por WhatsApp"],
};

(function () {
  const raiz = document.body.dataset.raiz || "";
  const pagina = document.body.dataset.pagina || "";
  const marca = (...p) => (p.includes(pagina) ? ' aria-current="page"' : "");
  const descargas = /^https?:/.test(ORDO.descargas) ? ORDO.descargas : raiz + ORDO.descargas;
  const wa = (texto) => `https://wa.me/${ORDO.whatsapp}?text=${encodeURIComponent(texto)}`;
  const iconoWa = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3a2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.5 11.5 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`;

  const encabezado = `
  <header class="encabezado">
    <div class="contenedor">
      <a class="logo" href="${raiz}index.html" aria-label="Ordo, inicio"><img src="${raiz}img/logo-horizontal-fondo-claro.svg" alt="Ordo"></a>
      <button class="abrir-menu" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><span></span><span></span><span></span></button>
      <ul class="menu" id="menu">
        <li class="con-submenu">
          <button class="desplegar" aria-expanded="false"${marca("farmacia", "paleteria", "barberia")}>Productos</button>
          <ul class="submenu">
            <li><a href="${raiz}productos/farmacia.html"><span class="icono">✚</span><span><b>Ordo Farmacia</b><small>Punto de venta para farmacias · Disponible</small></span></a></li>
            <li><a href="${raiz}productos/paleteria.html"><span class="icono">❄</span><span><b>Ordo Paletería</b><small>Paleterías y neverías · Próximamente</small></span></a></li>
            <li><a href="${raiz}productos/barberia.html"><span class="icono">✂</span><span><b>Ordo Barbería</b><small>Barberías y estéticas · Próximamente</small></span></a></li>
          </ul>
        </li>
        <li><a href="${raiz}productos/farmacia.html#planes">Precios</a></li>
        <li><a href="${raiz}soporte.html"${marca("soporte")}>Soporte</a></li>
        <li><a href="${raiz}nosotros.html"${marca("nosotros")}>Nosotros</a></li>
        <li class="acciones-menu">
          <a class="boton borde chico" href="${wa("Hola, quiero información de Ordo.")}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="boton chico" data-prueba href="#">Prueba gratis</a>
        </li>
      </ul>
    </div>
  </header>`;

  const pie = `
  <footer class="pie">
    <div class="contenedor">
      <div class="columnas">
        <div>
          <img src="${raiz}img/logo-horizontal-fondo-oscuro.svg" alt="Ordo">
          <p>Sistemas de punto de venta para negocios mexicanos que quieren crecer en orden.</p>
          <p>WhatsApp <a href="${wa("Hola, quiero información de Ordo.")}" target="_blank" rel="noopener">${ORDO.whatsappVisible}</a><br>${ORDO.horario}</p>
        </div>
        <div><h4>PRODUCTOS</h4><ul>
          <li><a href="${raiz}productos/farmacia.html">Ordo Farmacia</a></li>
          <li><a href="${raiz}productos/paleteria.html">Ordo Paletería</a></li>
          <li><a href="${raiz}productos/barberia.html">Ordo Barbería</a></li>
          <li><a href="${raiz}productos/farmacia.html#planes">Precios</a></li>
        </ul></div>
        <div><h4>AYUDA</h4><ul>
          <li><a href="${raiz}soporte.html">Centro de soporte</a></li>
          <li><a href="${descargas}">Descargas</a></li>
          <li><a href="mailto:${ORDO.correoSoporte}">${ORDO.correoSoporte}</a></li>
        </ul></div>
        <div><h4>LEGAL</h4><ul>
          <li><a href="${raiz}legal/terminos.html">Términos y condiciones</a></li>
          <li><a href="${raiz}legal/privacidad.html">Aviso de privacidad</a></li>
          <li><a href="${raiz}legal/eliminar-cuenta.html">Eliminar mi cuenta</a></li>
        </ul></div>
      </div>
      <div class="final"><span>© ${new Date().getFullYear()} Ordo Sistemas. Hecho en México.</span><span>Tu negocio, en orden.</span></div>
    </div>
  </footer>
  <a class="wa-flotante" href="${wa("Hola, quiero información de Ordo.")}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${iconoWa}<span>¿Dudas? Escríbenos</span></a>`;

  document.body.insertAdjacentHTML("afterbegin", encabezado);
  document.body.insertAdjacentHTML("beforeend", pie);

  // Sombra del encabezado al bajar
  const header = document.querySelector(".encabezado");
  const sombra = () => header.classList.toggle("con-sombra", scrollY > 8);
  addEventListener("scroll", sombra, { passive: true }); sombra();

  // Menú en celular y submenú de Productos
  const boton = document.querySelector(".abrir-menu"), menu = document.getElementById("menu");
  const sub = document.querySelector(".con-submenu"), desplegar = sub.querySelector(".desplegar");
  const poner = (abierto) => {
    menu.classList.toggle("abierto", abierto);
    boton.classList.toggle("abierto", abierto);
    boton.setAttribute("aria-expanded", abierto);
    boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    if (!abierto) { sub.classList.remove("abierto"); desplegar.setAttribute("aria-expanded", "false"); }
  };
  boton.addEventListener("click", (e) => { e.stopPropagation(); poner(!menu.classList.contains("abierto")); });
  desplegar.addEventListener("click", (e) => {
    e.stopPropagation();
    const abierto = !sub.classList.contains("abierto");
    sub.classList.toggle("abierto", abierto); desplegar.setAttribute("aria-expanded", abierto);
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) poner(false); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".encabezado")) poner(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") poner(false); });
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) poner(false); });

  // «Prueba gratis»: abre WhatsApp con el mensaje listo (el alta de la prueba la hacemos nosotros)
  const producto = { farmacia: "Ordo Farmacia", paleteria: "Ordo Paletería", barberia: "Ordo Barbería" }[pagina] || "Ordo Farmacia";
  document.querySelectorAll("[data-prueba]").forEach((el) => {
    el.href = wa(`Hola, quiero la prueba gratis de ${ORDO.diasPrueba} días de ${el.dataset.prueba || producto}.`);
    el.target = "_blank"; el.rel = "noopener";
  });

  // Datos de contacto donde la página los pida: <a data-contacto="whatsapp|soporte|contacto|descargas">, <span data-dato="…">
  document.querySelectorAll("[data-contacto]").forEach((el) => {
    const tipo = el.dataset.contacto;
    if (tipo === "whatsapp") { el.href = wa(el.dataset.mensaje || "Hola, quiero información de Ordo."); el.target = "_blank"; el.rel = "noopener"; }
    if (tipo === "soporte") { el.href = `mailto:${ORDO.correoSoporte}`; if (!el.textContent.trim()) el.textContent = ORDO.correoSoporte; }
    if (tipo === "contacto") { el.href = `mailto:${ORDO.correoContacto}`; if (!el.textContent.trim()) el.textContent = ORDO.correoContacto; }
    if (tipo === "descargas") el.href = descargas;
  });
  document.querySelectorAll("[data-dato]").forEach((el) => { el.textContent = ORDO[el.dataset.dato] ?? ""; });

  // Planes (los pinta donde haya <div data-planes>): por número de sucursales, con selector mensual / anual
  const caja = document.querySelector("[data-planes]");
  if (caja) {
    const P = ORDO.precios, pesos = (n) => "$" + n.toLocaleString("es-MX");
    const opciones = [
      { n: 1, nombre: "1 sucursal", para: "Tu farmacia" },
      { n: 2, nombre: "2 sucursales", para: "Cuando abres la segunda", recomendado: true },
      { n: 3, nombre: "3 sucursales", para: "Una pequeña cadena" },
    ];
    caja.insertAdjacentHTML("beforebegin", `
      <div class="periodo" role="group" aria-label="Forma de pago">
        <button type="button" data-periodo="mes" aria-pressed="true">Mensual</button>
        <button type="button" data-periodo="anual" aria-pressed="false">Anual <span>${12 - P.mesesPagaAnual} meses gratis</span></button>
      </div>`);
    const pintar = (anual) => {
      caja.innerHTML = opciones.map((o) => {
        const mes = P.sucursales[o.n];
        const precio = anual ? `<b>${pesos(mes * P.mesesPagaAnual)}</b><span>al año</span>` : `<b>${pesos(mes)}</b><span>al mes</span>`;
        const detalle = anual ? `Equivale a ${pesos(Math.round(mes * P.mesesPagaAnual / 12))} al mes` : `${o.n * P.cajasIncluidas} cajas y la app del dueño incluidas`;
        return `
        <article class="plan${o.recomendado ? " recomendado" : ""}">
          ${o.recomendado ? '<span class="sello">El más elegido</span>' : ""}
          <h3>${o.nombre}</h3>
          <p class="para">${o.para}</p>
          <div class="precio">${precio}</div>
          <p class="para" style="margin:0">${detalle}</p>
          <a class="boton${o.recomendado ? "" : " borde"}" href="${wa(`Hola, quiero la prueba gratis de ${ORDO.diasPrueba} días de ${producto} (${o.nombre}${anual ? ", pago anual" : ""}).`)}" target="_blank" rel="noopener">Probar ${ORDO.diasPrueba} días gratis</a>
        </article>`;
      }).join("");
    };
    caja.insertAdjacentHTML("afterend", `
      <div class="todo-incluido">
        <h3>Todo incluido en todos los planes</h3>
        <ul class="lista">${ORDO.incluye.map((i) => `<li>${i}</li>`).join("")}</ul>
        <p class="nota-planes" style="text-align:left">¿Más de 3 sucursales? ${pesos(P.sucursales[3])} + ${pesos(P.sucursalExtra)} al mes por cada sucursal más.
          ¿Más cajas? ${pesos(P.cajaExtra)} al mes por cada caja extra. Precios con IVA.</p>
      </div>`);
    if (ORDO.preciosDeEjemplo) caja.insertAdjacentHTML("afterend", '<p class="precios-ejemplo">⚠ Precios de ejemplo: cámbialos en js/comun.js antes de publicar.</p>');
    document.querySelectorAll("[data-periodo]").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("[data-periodo]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      pintar(b.dataset.periodo === "anual");
    }));
    pintar(false);
  }
})();

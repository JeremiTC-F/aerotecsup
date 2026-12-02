"use strict";
// ===== CAMBIA AQUÍ EL NÚMERO DE WHATSAPP (código de país + número, sin + ni espacios) =====
const WHATSAPP_NUMBER = "51999999999";

const FB = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><rect width="400" height="250" fill="#2b4c8c"/><text x="200" y="135" fill="#fff" font-size="26" text-anchor="middle" font-family="Arial">✈ AERO TECSUP</text></svg>');
const U = id => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=700&q=70";
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const S = n => "S/ " + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const hoy = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// ===== Datos =====
class Item {
  constructor(id, t, n, l, p, d, i, h, e, dur) {
    Object.assign(this, { id, t, n, l, p, d, i, h, e: e || EST[id] || "cultura", dur: dur || (t === "h" ? "Por noche" : t === "r" ? "Mesa de 2 h" : (n.match(/\d+D\/\d+N/) || ["4D/3N"])[0]) });
  }
  get cupos() { return 4 + [...this.id].reduce((s, c) => s + c.charCodeAt(0), 0) % 15; }
  get fotos() { return [U(this.i), ...[[0.2, 0.3], [0.8, 0.4], [0.5, 0.9]].map(f => U(this.i) + "&crop=focalpoint&fp-x=" + f[0] + "&fp-y=" + f[1] + "&fp-z=2")]; }
  get precio() { return Math.round(this.p * (100 - this.d) / 100); }
  tipo() { return { d: "Destino", h: "Alojamiento", r: "Restaurante", p: "Paquete" }[this.t]; }
  unidad() {
    switch (this.t) {
      case "h": return "por noche";
      case "p": return "por paquete";
      default: return "por persona";
    }
  }
}
const EST = { cusco: "cultura", iquitos: "aventura", piura: "playa", paris: "ciudad", puntacana: "playa", miami: "ciudad" };
// id, tipo (d=destino, h=hotel, r=restaurante, p=paquete), nombre, lugar, precio lista, % dscto, foto, historia
const DATA = [
  ["cusco", "d", "Cusco, Perú", "Cusco, Perú", 234, 15, "1526392060635-9d6019884377", "Capital del Imperio inca. Según la tradición, Pachacútec mandó levantar Machu Picchu hacia 1450; sus muros de piedra encajan sin mezcla."],
  ["iquitos", "d", "Iquitos, Perú", "Loreto, Perú", 234, 15, "1516026672322-bc52d61a55d5", "La mayor ciudad del mundo sin acceso por carretera. El auge del caucho dejó mansiones con azulejos frente al Amazonas."],
  ["piura", "d", "Piura, Perú", "Piura, Perú", 234, 15, "1507525428034-b723cf961d3e", "San Miguel de Piura fue la primera ciudad española fundada en el Perú (1532); hoy su costa llega hasta Máncora."],
  ["paris", "d", "Torre Eiffel, Francia", "París, Francia", 999, 10, "1502602898657-3e91760cbb34", "La torre se levantó para la Exposición Universal de 1889 y se pensó como una estructura temporal."],
  ["puntacana", "d", "Punta Cana, RD", "Punta Cana, RD", 549, 0, "1552074284-5e88ef1aef18", "De cocotales a destino mundial desde los años 70, gracias a sus playas de aguas turquesa."],
  ["miami", "d", "Miami, EEUU", "Florida, EEUU", 429, 0, "1506966953602-c20cc11f75e3", "Fundada en 1896; su barrio Art Déco de South Beach es hoy un distrito histórico protegido."],
  ["h1", "h", "Hotel Miraflores Skyline", "Lima, Perú", 280, 0, "1566073771259-6a8506099945", "Torre frente al Pacífico con piscina en la azotea y desayuno incluido."],
  ["h2", "h", "Amazonas River Lodge", "Iquitos, Perú", 190, 0, "1520250497591-112f2f40a3f4", "Cabañas sobre el río con excursiones guiadas por la selva."],
  ["h3", "h", "Resort Caribe Azul", "Punta Cana, RD", 650, 20, "1542314831-068cd1dbfeeb", "Todo incluido frente al mar, con club de snorkel y spa."],
  ["h4", "h", "Boutique Inca Real", "Cusco, Perú", 230, 0, "1551882547-ff40c63fe5fa", "Casona colonial restaurada a pasos de la Plaza de Armas."],
  ["r1", "r", "Ceviche del Puerto", "Piura, Perú", 45, 0, "1414235077428-338989a2e8c0", "Pescado del día, leche de tigre y tiradito al estilo norteño."],
  ["r2", "r", "Pachamanca Andina", "Cusco, Perú", 60, 0, "1517248135467-4c7edcad34c4", "Carnes y tubérculos cocidos bajo tierra, una tradición andina."],
  ["r3", "r", "Bistró Le Ciel", "París, Francia", 120, 0, "1555396273-367ea4eb4db5", "Cocina francesa de temporada con vista al Sena."],
  ["r4", "r", "Selva Sabores", "Iquitos, Perú", 50, 0, "1559339352-11d035aa65de", "Paiche, juanes y frutas amazónicas."],
  ["p1", "p", "Cusco Mágico 4D/3N", "Cusco, Perú", 890, 0, "1526392060635-9d6019884377", "Vuelo, hotel, Valle Sagrado y tren a Machu Picchu."],
  ["p2", "p", "Caribe Total 5D/4N", "Punta Cana, RD", 2750, 20, "1552074284-5e88ef1aef18", "Vuelo, resort todo incluido y paseo en catamarán."],
  ["p3", "p", "Amazonía Aventura 3D/2N", "Iquitos, Perú", 750, 0, "1516026672322-bc52d61a55d5", "Lodge, navegación por el río y caminata nocturna."],
  ["p4", "p", "Escapada a París 7D/6N", "París, Francia", 5500, 10, "1502602898657-3e91760cbb34", "Vuelo, hotel céntrico, museos y paseo por el Sena."]
  ,["tokio", "d", "Tokio, Japón", "Tokio, Japón", 3900, 0, "1540959733332-eab4deabeeaf", "Edo pasó a llamarse Tokio en 1868, cuando el emperador Meiji trasladó allí la capital.", "ciudad", "9 días / 7 noches"],
  ["bali", "d", "Bali, Indonesia", "Bali, Indonesia", 3200, 10, "1537996194471-e657df975ab4", "Isla hindú en un país de mayoría musulmana; sus arrozales en terrazas usan el sistema de riego comunal subak.", "playa", "8 días / 6 noches"],
  ["santorini", "d", "Santorini, Grecia", "Cícladas, Grecia", 3600, 0, "1570077188670-e3a8d69ac5ff", "Una gran erupción volcánica hacia 1600 a. C. formó su caldera y habría contribuido al declive minoico.", "playa", "7 días / 5 noches"],
  ["roma", "d", "Roma, Italia", "Lacio, Italia", 3500, 0, "1552832230-c0197dd311b5", "Según la leyenda, Rómulo la fundó en 753 a. C.; el Coliseo se inauguró en el año 80.", "cultura", "7 días / 5 noches"],
  ["nyc", "d", "Nueva York, EEUU", "Nueva York, EEUU", 1900, 15, "1496442226666-8d4d0e62e6e9", "Fue Nueva Ámsterdam hasta que los ingleses la tomaron en 1664; la Estatua de la Libertad llegó de Francia en 1886.", "ciudad", "6 días / 5 noches"],
  ["islandia", "d", "Islandia", "Reikiavik, Islandia", 4200, 0, "1531366936337-7c912a4589a7", "Su Althing, fundado en el 930, es uno de los parlamentos más antiguos del mundo; hoy atrae por auroras y volcanes.", "aventura", "7 días / 6 noches"],
  ["dubai", "d", "Dubái, EAU", "Dubái, EAU", 3300, 10, "1512453979798-5ea266f8880c", "Pasó de aldea de pescadores y perlas a metrópoli de rascacielos gracias al comercio y al petróleo.", "ciudad", "6 días / 5 noches"],
  ["agra", "d", "Taj Mahal, India", "Agra, India", 3700, 0, "1548013146-72479768bada", "Shah Jahan lo mandó construir en memoria de su esposa Mumtaz Mahal; se terminó hacia 1653.", "cultura", "9 días / 7 noches"],
  ["cairo", "d", "Pirámides, Egipto", "El Cairo, Egipto", 3400, 0, "1572252009286-268acec5ca0a", "Las pirámides de Guiza tienen unos 4.500 años y la Gran Pirámide fue la obra más alta del mundo durante milenios.", "cultura", "8 días / 6 noches"],
  ["sydney", "d", "Sídney, Australia", "Sídney, Australia", 4600, 0, "1506973035872-a4ec16b8e8d9", "Su Ópera, inaugurada en 1973 tras 14 años de obras, es hoy Patrimonio Mundial de la UNESCO.", "ciudad", "10 días / 8 noches"],
  ["h5", "h", "Hotel Sakura Garden", "Tokio, Japón", 420, 0, "1540959733332-eab4deabeeaf", "Habitaciones de estilo japonés con desayuno de temporada."],
  ["h6", "h", "Villa Caldera", "Santorini, Grecia", 610, 15, "1570077188670-e3a8d69ac5ff", "Suite excavada en la roca con vista a la caldera y terraza privada."],
  ["r5", "r", "Trattoria Via Appia", "Roma, Italia", 85, 0, "1552832230-c0197dd311b5", "Pasta fresca y cacio e pepe a pasos del centro histórico."],
  ["r6", "r", "Izakaya Hikari", "Tokio, Japón", 95, 0, "1540959733332-eab4deabeeaf", "Yakitori y sake en un callejón iluminado."],
  ["p5", "p", "Japón Esencial 9D/7N", "Tokio, Japón", 7800, 10, "1540959733332-eab4deabeeaf", "Vuelo, hoteles, tren bala y visitas guiadas por Tokio y Kioto."],
  ["p6", "p", "Nueva York Express 6D/5N", "Nueva York, EEUU", 3900, 0, "1496442226666-8d4d0e62e6e9", "Vuelo, hotel en Manhattan y pase a los principales miradores."]
].map(a => new Item(...a));
const get = id => DATA.find(x => x.id === id);

const POR_QUE = {
  cusco: "Historia viva, buena gastronomía y uno de los precios más amables del catálogo.",
  paris: "El clásico soñado: un ícono mundial y museos de primer nivel.",
  puntacana: "Playa y descanso con todo resuelto en un solo lugar."
};
const SEED = [
  ["Valeria Quispe", 5, "Cusco superó mis expectativas y la reserva fue rapidísima.", "2026-10-12"],
  ["Diego Salazar", 4, "Buen hotel a buen precio; el comparador me ayudó a decidir.", "2026-10-30"],
  ["Camila Rojas", 5, "El lodge en Iquitos fue una experiencia única.", "2026-11-03"],
  ["Mateo Fernández", 4, "Paquete completo a Punta Cana, aunque el check-in fue lento.", "2026-11-10"],
  ["Lucía Paredes", 5, "Excelente atención por WhatsApp, respondieron al toque.", "2026-11-18"]
];

// ===== Base de datos (localStorage) y estado =====
const DB = {
  get(k, v) { try { const x = localStorage.getItem(k); return x === null ? v : JSON.parse(x); } catch (e) { return v; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
};
let favs = new Set(DB.get("at_favs", []));
let visitas = DB.get("at_visitas", { cusco: 5, paris: 4, puntacana: 3 });
let cart = DB.get("at_cart", []).filter(c => get(c.id));
let comp = DB.get("at_comp", []).filter(get);
let reservas = DB.get("at_reservas", []);
let resenas = DB.get("at_resenas", SEED);

// ===== Piezas de interfaz =====
const AVION = '<svg class="avion" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>';
const FOOTER = `<footer class="pie"><div class="contenedor"><div class="pie-columnas"><section><h4>Contáctanos</h4><p><a href="tel:+51973546230">973 546 230</a><br><a href="tel:+51987546082">987 546 082</a><br><a href="tel:+51926956601">926 956 601</a><br><a href="mailto:soporte@aerotecsup.pe">soporte@aerotecsup.pe</a><br><a href="https://www.google.com/maps/search/?api=1&query=Av.+Principal+123+Lima+Peru" target="_blank" rel="noopener">Av. Principal 123, Lima, Perú</a><br>Lunes a sábado, 9:00 a 18:00</p></section><section><h4>Nosotros</h4><ul><li><a href="soporte.html#nosotros">Quiénes somos</a></li><li><a href="soporte.html#guia">Guía de usuario</a></li><li><a href="ofertas.html">Ofertas</a></li><li><a href="soporte.html">Soporte</a></li></ul></section><section><h4>Legal</h4><ul><li><a href="legal.html#terminos">Términos y condiciones</a></li><li><a href="legal.html#privacidad">Política de privacidad</a></li><li><a href="legal.html#cookies">Política de cookies</a></li><li><a href="legal.html#reclamos">Libro de reclamaciones</a></li></ul></section><section><h4>Métodos de pago</h4><p class="pagos">BBVA &nbsp; VISA</p><h4>Síguenos</h4><ul><li><a href="index.html#muro-ig">Instagram</a></li><li><a href="https://www.facebook.com/" target="_blank" rel="noopener">Facebook</a></li><li><a href="index.html#muro-tt">TikTok</a></li></ul></section></div><div class="derechos"><p><strong>© 2026 AEROTECSUP S.A.C. Todos los derechos reservados.</strong></p><p>RUC 20000000000. Agencia de viajes y turismo registrada ante DIRCETUR. Pagos protegidos con conexión segura (HTTPS).</p><p>Precios en soles (S/). Incluyen IGV, sujetos a disponibilidad y a cambios sin previo aviso.</p></div></div></footer>`;
const WA = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hola AERO TECSUP, quiero información sobre sus viajes ✈");
const modalBox = (id, size) => `<div class="modal fade" id="${id}" tabindex="-1"><div class="modal-dialog ${size} modal-dialog-centered modal-dialog-scrollable"><div class="modal-content" id="${id}-c"></div></div></div>`;

function shell() {
  const pag = document.body.dataset.pag;
  const links = [["index", "Inicio"], ["destinos", "Destinos"], ["alojamiento", "Alojamiento"], ["restaurantes", "Restaurantes"], ["ofertas", "Ofertas"], ["paquetes", "Paquetes de Viaje"]];
  $("#nav").innerHTML = `<nav class="navbar navbar-expand-lg navbar-dark"><div class="container">
    <a class="navbar-brand logo" href="index.html">✈ AERO TECSUP</a>
    <div class="offcanvas offcanvas-end text-bg-dark" id="menu"><div class="offcanvas-header"><h5 class="offcanvas-title">Menú</h5><button class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button></div>
      <div class="offcanvas-body"><ul class="navbar-nav">${links.map(l => `<li class="nav-item"><a class="nav-link${l[0] === pag ? " active fw-bold" : ""}" href="${l[0]}.html">${l[1]}</a></li>`).join("")}</ul></div></div>
    <div class="d-flex gap-2 ms-auto ms-lg-0 me-2 me-lg-0">
      <button class="btn btn-outline-light btn-sm" data-act="vercmp">⇄ Comparar (<span class="n-cmp">0</span>)</button>
      <button class="btn btn-warning btn-sm" data-bs-toggle="offcanvas" data-bs-target="#cart">🛒 <span class="n-cart">0</span></button></div>
    <button class="navbar-toggler" data-bs-toggle="offcanvas" data-bs-target="#menu" aria-label="Menú"><span class="navbar-toggler-icon"></span></button>
  </div></nav>
  <div class="ticker"><span>✈ Nuevos: Tokio, Bali, Santorini y 7 destinos más &nbsp;·&nbsp; Ofertas de hasta 20% en resorts y paquetes &nbsp;·&nbsp; Ruta Lima – Iquitos con más frecuencias &nbsp;·&nbsp; Reserva en 3 pasos y recibe tu código al instante &nbsp;·&nbsp; AERO TECSUP te lleva más lejos</span></div>`;
  $("#foot").innerHTML = FOOTER;
  document.body.insertAdjacentHTML("beforeend", `
  <div class="offcanvas offcanvas-end" id="cart" tabindex="-1"><div class="offcanvas-header"><h5 class="offcanvas-title">🛒 Tu carrito</h5><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button></div><div class="offcanvas-body" id="cart-body"></div></div>
  ${modalBox("m-det", "modal-lg")}${modalBox("m-cmp", "modal-xl")}
  <div class="modal fade" id="m-res" tabindex="-1"><div class="modal-dialog modal-dialog-centered modal-dialog-scrollable"><form class="modal-content" id="f-reserva" novalidate>
    <div class="modal-header"><h5 class="modal-title">Paso 3: tus datos de reserva</h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>
    <div class="modal-body"><div id="r-err" class="alert alert-danger d-none"></div>
      <label class="form-label small mb-1" for="r-op">Opción elegida</label>
      <select id="r-op" class="form-select mb-2">${DATA.map(i => `<option value="${i.id}">${i.n} – ${S(i.precio)} ${i.unidad()}</option>`).join("")}</select>
      <input id="r-nom" class="form-control mb-2" placeholder="Nombre y apellidos" aria-label="Nombre y apellidos">
      <div class="row g-2 mb-2"><div class="col-5"><select id="r-td" class="form-select" aria-label="Tipo de documento"><option>DNI</option><option>CE</option><option>Pasaporte</option></select></div><div class="col-7"><input id="r-nd" class="form-control" placeholder="N.º de documento" aria-label="Número de documento"></div></div>
      <input id="r-cor" type="email" class="form-control mb-2" placeholder="Correo electrónico" aria-label="Correo">
      <input id="r-tel" class="form-control mb-2" maxlength="9" placeholder="Teléfono (9 dígitos)" aria-label="Teléfono">
      <div class="row g-2 mb-2"><div class="col-7"><label class="form-label small mb-1" for="r-fec">Fecha</label><input id="r-fec" type="date" class="form-control"></div><div class="col-5"><label class="form-label small mb-1" for="r-cant">Personas/noches</label><input id="r-cant" type="number" min="1" max="10" value="1" class="form-control"></div></div>
      <textarea id="r-not" class="form-control" rows="2" placeholder="Notas (opcional)" aria-label="Notas"></textarea>
      <p class="mt-3 mb-0 fs-5">Total: <b id="r-tot"></b></p></div>
    <div class="modal-footer"><button class="btn btn-primary w-100">Confirmar reserva</button></div></form></div></div>
  <div class="toast-container position-fixed top-0 end-0 p-3" id="toasts"></div>
  <div class="wa"><div class="wa-msg d-none" id="wa-msg"><button class="btn-close float-end" id="wa-x" aria-label="Cerrar"></button><b>¡Hola! 👋</b><br>¿Te ayudamos a elegir tu viaje?<br><a class="btn btn-success btn-sm mt-2" target="_blank" rel="noopener" href="${WA}">Hablar por WhatsApp</a></div><a class="wa-btn" target="_blank" rel="noopener" href="${WA}" aria-label="WhatsApp">💬</a></div>`);
  $$(".hero").forEach(h => h.insertAdjacentHTML("afterbegin", AVION));
}

const modal = id => bootstrap.Modal.getOrCreateInstance(document.getElementById(id));
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast align-items-center text-bg-primary border-0";
  t.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button></div>`;
  $("#toasts").appendChild(t);
  t.addEventListener("hidden.bs.toast", () => t.remove());
  new bootstrap.Toast(t, { delay: 2500 }).show();
}

// ===== Catálogo =====
const card = it => `<div class="col-sm-6 col-lg-4 col-xl-3 item" data-n="${(it.n + " " + it.l).toLowerCase()}"><div class="card h-100 shadow-sm">
  <div class="tilt-box"><img class="tilt" src="${U(it.i)}" alt="${it.n}" loading="lazy" onerror="this.onerror=null;this.src=FB"></div>
  <div class="card-body d-flex flex-column"><div class="mb-1"><span class="badge text-bg-primary">${it.tipo()}</span>${it.d ? ` <span class="badge text-bg-danger">-${it.d}%</span>` : ""}</div>
    <h3 class="h6 fw-bold mb-1">${it.n}</h3><p class="small text-muted mb-2">${it.l} · ${it.dur} · ${it.cupos} cupos</p>
    <p class="mt-auto fw-bold mb-2">${S(it.precio)} <small class="text-muted fw-normal">${it.unidad()}</small> ${it.d ? `<s class="text-muted small fw-normal">${S(it.p)}</s>` : ""}</p>
    <div class="d-flex gap-1 flex-wrap">
      <button class="btn btn-sm btn-outline-primary" data-act="ver" data-id="${it.id}">Historia</button>
      <button class="btn btn-sm btn-outline-info" data-act="rapida" data-id="${it.id}" aria-label="Vista rápida">👁</button>
      <button class="btn btn-sm btn-outline-danger" data-act="fav" data-id="${it.id}" aria-label="Favorito">${favs.has(it.id) ? "♥" : "♡"}</button>
      <button class="btn btn-sm btn-outline-secondary" data-act="cmp" data-id="${it.id}" aria-label="Comparar">⇄</button>
      <button class="btn btn-sm btn-primary ms-auto" data-act="add" data-id="${it.id}">+ Carrito</button></div></div></div></div>`;

function renderGrids() {
  for (const g of $$("[data-tipos]")) {
    const t = g.dataset.tipos;
    let l;
    switch (t) {
      case "oferta": l = DATA.filter(x => x.d > 0); break;
      case "nuevo": l = DATA.slice(-4); break;
      default: l = DATA.filter(x => t.split(",").includes(x.t));
    }
    l = aplicar(l); if (g.dataset.max) l = l.slice(0, +g.dataset.max);
    g.innerHTML = l.map(card).join("");
  }
  filtrar();
}
function filtrar() {
  const q = ($("#q") ? $("#q").value : "").toLowerCase().trim();
  $$(".item").forEach(e => e.classList.toggle("d-none", q !== "" && !e.dataset.n.includes(q)));
}

// ===== Top, favoritos, reseñas =====
function visita(id) { visitas[id] = (visitas[id] || 0) + 1; DB.set("at_visitas", visitas); renderTop(); }
function renderTop() {
  const el = $("#top"); if (!el) return;
  const orden = Object.entries(visitas).filter(e => get(e[0])).sort((a, b) => b[1] - a[1]).slice(0, 5);
  el.innerHTML = orden.map((e, i) => `<li class="list-group-item d-flex justify-content-between"><span>${i + 1}. ${get(e[0]).n}</span><span class="badge text-bg-warning">${e[1]} visitas</span></li>`).join("");
}
function renderFavs() {
  const el = $("#favs"); if (!el) return;
  const mios = [...favs].map(get).filter(Boolean).map(i => i.n).join(", ");
  el.innerHTML = Object.entries(POR_QUE).map(e => `<div class="card mb-2 shadow-sm"><div class="card-body py-2"><b>${get(e[0]).n}</b><br><small>${e[1]}</small></div></div>`).join("") +
    `<p class="small mb-0"><b>Tus favoritos:</b> ${mios || "aún ninguno (toca ♡ en una tarjeta)"}</p>`;
}
function renderResenas() {
  const el = $("#resenas"); if (!el) return;
  el.innerHTML = resenas.slice().reverse().slice(0, 6).map(r => `<div class="card mb-2 shadow-sm"><div class="card-body py-2"><div class="d-flex justify-content-between"><b>${esc(r[0])}</b><span class="text-warning">${"★".repeat(r[1]) + "☆".repeat(5 - r[1])}</span></div><p class="mb-1">${esc(r[2])}</p><small class="text-muted">${esc(r[3])}</small></div></div>`).join("");
}

// ===== Acciones =====
function toggleFav(it) {
  if (favs.has(it.id)) { favs.delete(it.id); toast("Quitado de favoritos"); }
  else { favs.add(it.id); visita(it.id); toast("♥ " + it.n + " en favoritos"); }
  DB.set("at_favs", [...favs]);
  renderGrids(); renderFavs(); renderHistoria();
}
function agregar(it) {
  const l = cart.find(c => c.id === it.id);
  if (l) { l.q++; } else { cart.push({ id: it.id, q: 1 }); }
  DB.set("at_cart", cart); visita(it.id); renderCart();
  toast("🛒 " + it.n + " añadido");
}
function cambiarQ(id, d) {
  const l = cart.find(c => c.id === id); if (!l) return;
  l.q += d;
  if (l.q < 1) cart = cart.filter(c => c.id !== id);
  DB.set("at_cart", cart); renderCart();
}
function renderCart() {
  const total = cart.reduce((s, c) => s + get(c.id).precio * c.q, 0);
  $("#cart-body").innerHTML = cart.length ? cart.map(c => {
    const it = get(c.id);
    return `<div class="border-bottom py-2"><b>${it.n}</b><div class="small text-muted">${S(it.precio)} ${it.unidad()}</div>
      <div class="d-flex align-items-center gap-1 mt-1"><button class="btn btn-sm btn-outline-secondary" data-act="menos" data-id="${it.id}" aria-label="Menos">−</button><span class="px-2">${c.q}</span><button class="btn btn-sm btn-outline-secondary" data-act="mas" data-id="${it.id}" aria-label="Más">+</button>
      <button class="btn btn-sm btn-primary ms-auto" data-act="res" data-id="${it.id}">Reservar</button><button class="btn btn-sm btn-outline-danger" data-act="quitar" data-id="${it.id}" aria-label="Quitar">✕</button></div></div>`;
  }).join("") + `<p class="fs-5 mt-3 text-end">Total: <b>${S(total)}</b></p>` : "<p class='text-muted'>Tu carrito está vacío. Añade opciones con «+ Carrito».</p>";
  $$(".n-cart").forEach(e => e.textContent = cart.reduce((s, c) => s + c.q, 0));
}
function abrirDetalle(it) {
  visita(it.id);
  $("#m-det-c").innerHTML = `<div class="modal-header"><h5 class="modal-title">${it.n}</h5><button class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>
    <div class="modal-body">${galeria(it)}<span class="badge text-bg-primary">${it.tipo()}</span> <span class="text-muted">${it.l} · ${it.dur} · ${it.cupos} cupos</span>
    <p class="mt-2">${it.h}</p><p class="fw-bold fs-5 mb-0">${S(it.precio)} <small class="fw-normal text-muted">${it.unidad()}</small></p></div>
    <div class="modal-footer"><button class="btn btn-outline-secondary" data-act="ver" data-id="${it.id}">Historia completa</button><button class="btn btn-outline-primary" data-act="add" data-id="${it.id}">+ Carrito</button><button class="btn btn-primary" data-act="res" data-id="${it.id}">Reservar</button></div>`;
  modal("m-det").show();
}

// ===== Comparador (puede mezclar tipos distintos) =====
function badges() { $$(".n-cmp").forEach(e => e.textContent = comp.length); }
function comparar(it) {
  if (!comp.includes(it.id)) comp.push(it.id);
  while (comp.length > 4) comp.shift();
  DB.set("at_comp", comp); visita(it.id); badges();
  if (comp.length < 2) { toast("⇄ Elige otra opción para comparar (hasta 4)"); return; }
  mostrarComp();
}
function mostrarComp() {
  const l = comp.map(get), gana = l.reduce((a, b) => b.precio < a.precio ? b : a), mismas = l.every(x => x.unidad() === l[0].unidad());
  const filas = [["Tipo", x => x.tipo()], ["Lugar", x => x.l], ["Duración", x => x.dur], ["Cupos", x => x.cupos], ["Precio", x => S(x.precio) + " " + x.unidad()], ["Descuento", x => x.d ? "-" + x.d + "%" : "—"], ["Detalle", x => x.h]];
  $("#m-cmp-c").innerHTML = `<div class="modal-header"><h5 class="modal-title">Paso 2: compara lado a lado (${l.length}/4)</h5><button class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>
    <div class="modal-body"><div class="table-responsive"><table class="table align-middle"><thead><tr><th></th>${l.map(x => `<th>${x.n}${x === gana ? ' <span class="badge text-bg-success">Más conveniente</span>' : ""}</th>`).join("")}</tr></thead>
    <tbody>${filas.map(f => `<tr><th>${f[0]}</th>${l.map(x => `<td class="${f[0] === "Precio" && x === gana ? "table-success fw-bold" : ""}">${f[1](x)}</td>`).join("")}</tr>`).join("")}</tbody>
    <tfoot><tr><td></td>${l.map(x => `<td><div class="d-grid gap-1"><button class="btn btn-sm btn-primary" data-act="res" data-id="${x.id}">Reservar</button><button class="btn btn-sm btn-outline-primary" data-act="add" data-id="${x.id}">+ Carrito</button><button class="btn btn-sm btn-outline-danger" data-act="cquitar" data-id="${x.id}">Quitar</button></div></td>`).join("")}</tr></tfoot></table></div>
    <p class="alert alert-success mb-2">${gana.n} es la opción más económica (${S(gana.precio)} ${gana.unidad()}).${mismas ? "" : " Ojo: los precios usan unidades distintas, elige según tu plan."}</p>
    <button class="btn btn-link p-0" data-act="limpiar">Limpiar comparación</button></div>`;
  modal("m-cmp").show();
}

// ===== Reserva =====
function calcTotal() {
  const it = get($("#r-op").value);
  $("#r-tot").textContent = S(it.precio * (+$("#r-cant").value || 1));
}
function abrirReserva(id) {
  visita(id);
  const l = cart.find(c => c.id === id);
  $("#r-op").value = id; $("#r-cant").value = l ? l.q : 1; $("#r-fec").min = hoy();
  $("#r-err").classList.add("d-none"); calcTotal();
  const oc = $(".offcanvas.show"), mo = $(".modal.show");
  if (oc) { oc.addEventListener("hidden.bs.offcanvas", () => modal("m-res").show(), { once: true }); bootstrap.Offcanvas.getInstance(oc).hide(); }
  else if (mo) { mo.addEventListener("hidden.bs.modal", () => modal("m-res").show(), { once: true }); bootstrap.Modal.getInstance(mo).hide(); }
  else modal("m-res").show();
}
function validar(d) {
  const er = [], re = { DNI: /^\d{8}$/, CE: /^\d{9,12}$/, Pasaporte: /^[A-Za-z0-9]{6,12}$/ };
  if (d.nombre.trim().split(/\s+/).length < 2) er.push("Escribe tu nombre y apellidos.");
  if (!re[d.tipoDoc].test(d.numDoc)) er.push("El número de documento no es válido para " + d.tipoDoc + ".");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo)) er.push("El correo no es válido.");
  if (!/^9\d{8}$/.test(d.tel)) er.push("El teléfono debe tener 9 dígitos y empezar con 9.");
  if (!d.fecha || d.fecha < hoy()) er.push("Elige una fecha desde hoy en adelante.");
  if (!(d.cant >= 1 && d.cant <= 10)) er.push("La cantidad debe estar entre 1 y 10.");
  return er;
}
function enviarReserva(e) {
  e.preventDefault();
  const d = { opcion: $("#r-op").value, nombre: $("#r-nom").value, tipoDoc: $("#r-td").value, numDoc: $("#r-nd").value.trim(), correo: $("#r-cor").value.trim(), tel: $("#r-tel").value.trim(), fecha: $("#r-fec").value, cant: +$("#r-cant").value, notas: $("#r-not").value };
  const er = validar(d), box = $("#r-err");
  if (er.length > 0) { box.innerHTML = er.join("<br>"); box.classList.remove("d-none"); return; }
  const it = get(d.opcion);
  d.codigo = "AT-" + Math.floor(100000 + Math.random() * 900000);
  d.total = it.precio * d.cant;
  reservas.push(d); DB.set("at_reservas", reservas);
  cart = cart.filter(c => c.id !== d.opcion); DB.set("at_cart", cart); renderCart();
  e.target.reset(); modal("m-res").hide();
  alert("¡Reserva recibida!\nCódigo: " + d.codigo + "\n" + it.n + " · Total " + S(d.total));
}

// ===== Eventos =====
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const id = b.dataset.id, it = get(id);
  switch (b.dataset.act) {
    case "ver": irHistoria(id); break;
    case "rapida": abrirDetalle(it); break;
    case "gprev": gFoto(b, +b.closest(".gal").dataset.i - 1); break;
    case "gnext": gFoto(b, +b.closest(".gal").dataset.i + 1); break;
    case "gfoto": gFoto(b, +b.dataset.k); break;
    case "cquitar": comp = comp.filter(c => c !== id); DB.set("at_comp", comp); badges(); if (comp.length < 2) modal("m-cmp").hide(); else mostrarComp(); break;
    case "fav": toggleFav(it); break;
    case "cmp": comparar(it); break;
    case "add": agregar(it); break;
    case "res": abrirReserva(id); break;
    case "mas": cambiarQ(id, 1); break;
    case "menos": cambiarQ(id, -1); break;
    case "quitar": cart = cart.filter(c => c.id !== id); DB.set("at_cart", cart); renderCart(); break;
    case "vercmp":
      if (comp.length < 2) alert("Para comparar, toca ⇄ en dos tarjetas. Puedes mezclar, por ejemplo, un hotel con un restaurante.");
      else mostrarComp();
      break;
    case "limpiar": comp = []; DB.set("at_comp", comp); badges(); modal("m-cmp").hide(); break;
  }
});
// Botones: cambian de color al presionar
document.addEventListener("mousedown", e => { const b = e.target.closest(".btn"); if (b) b.classList.add("pulsado"); });
document.addEventListener("mouseup", () => $$(".pulsado").forEach(b => b.classList.remove("pulsado")));
document.addEventListener("click", e => { const b = e.target.closest(".btn"); if (b) { b.classList.add("clic"); setTimeout(() => b.classList.remove("clic"), 450); } });
// Imágenes: inclinación al mover, zoom al tocar, cambio de encuadre al hacer clic
document.addEventListener("mouseover", e => { const im = e.target.closest(".tilt"); if (im) im.classList.add("activa"); });
document.addEventListener("mousemove", e => {
  const im = e.target.closest(".tilt"); if (!im) return;
  const r = im.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  im.style.transform = `perspective(500px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.08)`;
});
document.addEventListener("mouseout", e => { const im = e.target.closest(".tilt"); if (im) { im.classList.remove("activa"); im.style.transform = ""; } });
document.addEventListener("touchstart", e => { const im = e.target.closest(".tilt"); if (im) im.classList.toggle("zoom"); }, { passive: true });
document.addEventListener("click", e => {
  const im = e.target.closest(".tilt"); if (!im) return;
  const pos = ["center", "left top", "right bottom"];
  im.style.objectPosition = pos[(pos.indexOf(im.style.objectPosition) + 1) % pos.length];
});
// Teclado
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    const q = $("#q"); if (q && q.value) { q.value = ""; filtrar(); }
    $("#wa-msg").classList.add("d-none");
  }
});
// Aviso al salir o recargar (solo si hay algo sin terminar)
window.addEventListener("beforeunload", e => {
  if (!interno && (cart.length > 0 || $("#m-res.show"))) { e.preventDefault(); e.returnValue = ""; }
});

// ===== Historia, galería, cuestionario, muro y controles =====
let interno = false;
const ESTILO_TXT = { cultura: "Pensado para quienes disfrutan de ruinas, museos y mercados locales.", playa: "Ideal para descansar al sol, nadar y probar la cocina de la costa.", ciudad: "Perfecto para caminar por los barrios, ir de compras y subir a los miradores.", aventura: "Para viajeros que prefieren la naturaleza, las caminatas y los paisajes enormes." };
function irHistoria(id) { visita(id); DB.set("at_hist", id); interno = true; location.href = "historia.html?id=" + id; }
function galeria(it) {
  return `<div class="gal" data-i="0"><div class="tilt-box rounded mb-2 position-relative"><img class="tilt g-main" src="${it.fotos[0]}" alt="${it.n}" onerror="this.onerror=null;this.src=FB">
    <button class="btn btn-light btn-sm position-absolute top-50 start-0 ms-2" data-act="gprev" data-id="${it.id}" aria-label="Foto anterior">‹</button><button class="btn btn-light btn-sm position-absolute top-50 end-0 me-2" data-act="gnext" data-id="${it.id}" aria-label="Foto siguiente">›</button></div>
    <div class="d-flex gap-2 mb-3">${it.fotos.map((f, k) => `<img class="g-th rounded${k ? "" : " on"}" src="${f.replace("w=700", "w=200")}" alt="Vista ${k + 1}" data-act="gfoto" data-k="${k}" data-id="${it.id}" onerror="this.onerror=null;this.src=FB">`).join("")}</div></div>`;
}
function gFoto(b, k) {
  const box = b.closest(".gal"), it = get(b.dataset.id), n = it.fotos.length, j = (k + n) % n;
  box.dataset.i = j;
  box.querySelector(".g-main").src = it.fotos[j];
  box.querySelectorAll(".g-th").forEach((t, x) => t.classList.toggle("on", x === j));
}
function renderHistoria() {
  const el = $("#hist"); if (!el) return;
  const it = get(new URLSearchParams(location.search).get("id")) || get(DB.get("at_hist", "cusco")) || get("cusco");
  DB.set("at_hist", it.id); document.title = it.n + " | AERO TECSUP";
  const rel = DATA.filter(x => x.t === it.t && x.id !== it.id && x.e === it.e).slice(0, 3);
  el.innerHTML = `<div class="row g-4"><div class="col-lg-7">${galeria(it)}</div><div class="col-lg-5">
    <span class="badge text-bg-primary">${it.tipo()}</span>${it.d ? ` <span class="badge text-bg-danger">-${it.d}%</span>` : ""}
    <h1 class="h2 fw-bold mt-2">${it.n}</h1>
    <table class="table table-sm"><tbody><tr><th>Ubicación</th><td>${it.l}</td></tr><tr><th>Duración</th><td>${it.dur}</td></tr><tr><th>Cupos</th><td>${it.cupos} disponibles</td></tr><tr><th>Precio</th><td><b>${S(it.precio)}</b> ${it.unidad()}</td></tr></tbody></table>
    <div class="d-flex gap-2 flex-wrap"><button class="btn btn-primary" data-act="res" data-id="${it.id}">Reservar</button><button class="btn btn-outline-primary" data-act="add" data-id="${it.id}">+ Carrito</button><button class="btn btn-outline-danger" data-act="fav" data-id="${it.id}">${favs.has(it.id) ? "♥" : "♡"} Favorito</button><button class="btn btn-outline-secondary" data-act="cmp" data-id="${it.id}">⇄ Comparar</button></div></div></div>
    <h2 class="h4 mt-4">Su historia completa</h2><p>${it.h}</p>${it.t === "d" ? `<p>${ESTILO_TXT[it.e]}</p>` : ""}
    <h2 class="h5 mt-4">Más como este</h2><div class="row g-3">${rel.map(card).join("")}</div>`;
}
function aplicar(l) {
  const o = $("#orden") ? $("#orden").value : "", e = $("#estilo") ? $("#estilo").value : "";
  if (e) l = l.filter(x => x.e === e);
  if (o === "asc") l = l.slice().sort((a, b) => a.precio - b.precio);
  else if (o === "desc") l = l.slice().sort((a, b) => b.precio - a.precio);
  else if (o === "az") l = l.slice().sort((a, b) => a.n.localeCompare(b.n, "es"));
  return l;
}
function controles() {
  const q = $("#q"), g = $("#grid"); if (!q || !g) return;
  q.parentElement.classList.add("flex-wrap");
  q.parentElement.insertAdjacentHTML("beforeend", (g.dataset.tipos === "d" ? '<select id="estilo" class="form-select" style="max-width:11rem" aria-label="Estilo"><option value="">Todos los estilos</option><option value="cultura">Cultura</option><option value="playa">Playa</option><option value="ciudad">Ciudad</option><option value="aventura">Aventura</option></select>' : "") + '<select id="orden" class="form-select" style="max-width:11rem" aria-label="Ordenar"><option value="">Orden sugerido</option><option value="asc">Precio: menor a mayor</option><option value="desc">Precio: mayor a menor</option><option value="az">Nombre A–Z</option></select>');
  $$("#estilo,#orden").forEach(s => s.addEventListener("change", renderGrids));
}
function renderQuiz() {
  const el = $("#quiz"); if (!el) return;
  const op = (n, a) => a.map(x => `<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="${n}" id="${n}${x[0]}" value="${x[0]}"${x[2] ? " checked" : ""}><label class="form-check-label" for="${n}${x[0]}">${x[1]}</label></div>`).join("");
  el.innerHTML = `<form id="f-quiz" class="card card-body shadow-sm"><p class="fw-bold mb-1">1. ¿Qué plan te emociona más?</p><div class="mb-2">${op("q1", [["cultura", "Historia y cultura", 1], ["playa", "Playa y descanso"], ["ciudad", "Ciudades vibrantes"], ["aventura", "Naturaleza y aventura"]])}</div>
    <p class="fw-bold mb-1">2. ¿Cuál es tu presupuesto máximo?</p><div class="mb-2">${op("q2", [["1000", "Hasta S/ 1 000"], ["3500", "Hasta S/ 3 500", 1], ["99999", "Sin límite"]])}</div>
    <p class="fw-bold mb-1">3. ¿Qué buscas?</p><div>${op("q3", [["d", "Un destino", 1], ["p", "Un paquete"], ["h", "Alojamiento"], ["r", "Un restaurante"]])}</div>
    <button class="btn btn-primary mt-3 align-self-start">Recomiéndame</button></form><div class="row g-3 mt-1" id="quiz-res"></div>`;
  $("#f-quiz").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target), est = f.get("q1"), tope = +f.get("q2"), tipo = f.get("q3");
    const l = DATA.filter(x => x.t === tipo && x.precio <= tope).map(x => [x, (x.e === est ? 2 : 0) + (x.d > 0 ? 1 : 0)]).sort((a, b) => b[1] - a[1] || a[0].precio - b[0].precio).slice(0, 3).map(a => a[0]);
    $("#quiz-res").innerHTML = l.length ? l.map(card).join("") : '<p class="alert alert-warning">No hay opciones con ese presupuesto. Prueba con uno mayor.</p>';
    alert(l.length ? "¡Listo! Te recomendamos: " + l.map(x => x.n).join(", ") : "No encontramos opciones con ese presupuesto.");
  });
}
function renderMuro() {
  const a = $("#muro-i"), b = $("#muro-t"); if (!a || !b) return;
  const ds = DATA.filter(x => x.t === "d");
  const ig = ["Tu próximo atardecer te espera", "Maleta lista, rumbo a lo desconocido", "Las calles que no salen en las guías", "Un café, una vista, cero apuros", "Volar es el primer paso", "Aquí empieza tu historia"];
  const tt = ["3 lugares para ver antes de los 30", "Así se vive el amanecer aquí", "Lo que nadie te cuenta de este destino", "POV: ya reservaste tu vuelo", "Comida que vale el viaje", "Ruta express en 60 segundos"];
  const tile = (it, k, cls, txt, meta) => `<div class="col-4 col-md-2"><div class="muro ${cls}" role="button" tabindex="0" data-act="ver" data-id="${it.id}"><img src="${it.fotos[k]}" alt="${it.n}" loading="lazy" onerror="this.onerror=null;this.src=FB"><span class="muro-t">${txt}<br><b>${meta}</b></span></div></div>`;
  a.innerHTML = ig.map((t, k) => tile(ds[k], 1, "ig", t, "♥ " + (2.4 + k * 1.3).toFixed(1) + " mil")).join("");
  b.innerHTML = tt.map((t, k) => tile(ds[k + 6], 2, "tt", t, "▶ " + (11 + k * 7.3).toFixed(1) + " mil")).join("");
}
function contador() {
  const t = $("#problema"); if (!t) return;
  t.addEventListener("input", () => {
    const v = t.value.trim(), n = v ? v.split(/\s+/).length : 0;
    $("#cont").textContent = n + " / 30 palabras"; $("#enviar").disabled = n > 30;
  });
}
function abrirHash() {
  const it = document.getElementById(location.hash.slice(1)), c = it && it.querySelector(".accordion-collapse");
  if (c) bootstrap.Collapse.getOrCreateInstance(c).show();
}
window.addEventListener("hashchange", abrirHash);
document.addEventListener("mouseover", e => { const t = e.target.closest(".g-th"); if (t) gFoto(t, +t.dataset.k); });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches && e.target.matches(".muro")) e.target.click(); });
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (a && a.target !== "_blank" && a.origin === location.origin) { interno = true; setTimeout(() => { interno = false; }, 1500); }
});

function init() {
  shell();
  const q = $("#q");
  if (q) { q.addEventListener("keyup", filtrar); q.addEventListener("input", filtrar); }
  $("#f-reserva").addEventListener("submit", enviarReserva);
  $("#r-op").addEventListener("change", calcTotal);
  $("#r-cant").addEventListener("input", calcTotal);
  const t = $(".ticker"); t.addEventListener("touchstart", () => t.classList.toggle("pausa"), { passive: true });
  $("#wa-x").addEventListener("click", () => $("#wa-msg").classList.add("d-none"));
  const fr = $("#f-res");
  if (fr) fr.addEventListener("submit", e => {
    e.preventDefault();
    const nom = $("#rv-nom").value.trim(), com = $("#rv-com").value.trim();
    if (nom.length < 2 || com.length < 10) { alert("Escribe tu nombre y un comentario de al menos 10 letras."); return; }
    resenas.push([nom, +$("#rv-pun").value, com, hoy()]); DB.set("at_resenas", resenas);
    fr.reset(); renderResenas();
    alert("¡Gracias por tu reseña, " + nom + "!");
  });
  controles(); renderGrids(); renderTop(); renderFavs(); renderCart(); renderResenas(); badges(); renderQuiz(); renderMuro(); renderHistoria(); contador(); abrirHash();
  setTimeout(() => $("#wa-msg").classList.remove("d-none"), 3500);
}
document.addEventListener("DOMContentLoaded", init);

const catalogItems = [
  {
    id:"fundas-personalizadas", name:"Fundas personalizadas para celular", category:"Accesorios para celular", type:"product", price:369, featured:true, new:false,
    availability:"Consultar disponibilidad", cardText:"Funda personalizada compatible con cualquier modelo de teléfono.",
    description:"Funda personalizada para proteger y darle un estilo único a tu teléfono. Consulta la disponibilidad para tu modelo antes de solicitarla.",
    features:["Personalización de diseño","Compatibilidad con cualquier modelo","Consulta de modelo antes de confirmar","Precio por pieza: $369 MXN"],
    delivery:"Tiempo de entrega y opciones de personalización por confirmar según el modelo y diseño.", fulfillment:"Producto físico. La disponibilidad se revisa manualmente antes de confirmar la solicitud.", priceNote:"Precio de referencia por funda; el modelo, acabado y disponibilidad se confirman antes de cualquier pago."
  },
  {
    id:"mica-telefono", name:"Mica para teléfono", category:"Accesorios para celular", type:"product", price:149, featured:false, new:false,
    availability:"Consultar disponibilidad", cardText:"Mica para casi cualquier modelo de teléfono; confirma compatibilidad antes de solicitar.",
    description:"Mica protectora para la pantalla de tu teléfono. Consulta la disponibilidad indicando marca y modelo del equipo.",
    features:["Compatible con casi cualquier modelo","Protección para pantalla","Consulta de compatibilidad","Precio por pieza: $149 MXN"],
    delivery:"Disponibilidad y aplicación por confirmar según el modelo.", fulfillment:"Producto físico. La compatibilidad se revisa manualmente antes de confirmar la solicitud.", priceNote:"Precio de referencia por mica; la compatibilidad depende del modelo exacto."
  },
  {
    id:"curren-8291-negro", name:"Reloj Curren 8291", category:"Relojes", type:"product", price:769, featured:false, new:false,
    availability:"Consultar disponibilidad", cardText:"Reloj análogo Curren 8291 con cronógrafo, correa negra y movimiento de cuarzo.",
    description:"El Curren 8291 combina un diseño deportivo y elegante con esfera grande, movimiento análogo de cuarzo y función de cronógrafo. Cuenta con correa negra tipo cuero, caja metálica y resistencia básica al agua para salpicaduras y lluvia ligera; no está diseñado para nadar o bucear.",
    features:["Marca Curren · modelo 8291","Color disponible: negro","Movimiento análogo de cuarzo","Cronógrafo y calendario según versión","Correa negra tipo cuero","Resistencia básica al agua: 3 ATM / 30 m","Precio: $769 MXN"],
    delivery:"Entrega por confirmar según disponibilidad de inventario.", fulfillment:"Producto físico. Solo hay color negro disponible; la existencia se confirma manualmente.", priceNote:"Precio publicado para el modelo negro; características menores pueden variar según la versión comercial."
  },
  {
    id:"cmf-buds-2a", name:"Audífonos CMF Buds 2a", category:"Audio", type:"product", price:650, featured:false, new:false,
    availability:"Consultar disponibilidad", cardText:"Audífonos CMF Buds 2a disponibles en naranja, negro y gris.",
    description:"Audífonos inalámbricos CMF Buds 2a para escuchar música, llamadas y contenido diario. Consulta la disponibilidad del color que prefieras antes de solicitar.",
    features:["Modelo CMF Buds 2a","Colores: naranja, negro y gris","Conexión inalámbrica","Consulta de color antes de confirmar","Precio: $650 MXN"],
    delivery:"Entrega y color disponibles por confirmar.", fulfillment:"Producto físico. La disponibilidad se revisa manualmente antes de confirmar la solicitud.", priceNote:"Precio de referencia por par; el color y la existencia se confirman antes de cualquier pago."
  },
  {
    id:"qcy-h3s", name:"Audífonos diadema QCY H3s", category:"Audio", type:"product", price:989, featured:false, new:false,
    availability:"Consultar disponibilidad", cardText:"Audífonos de diadema QCY H3s disponibles en blanco o negro.",
    description:"Audífonos de diadema QCY H3s para disfrutar música, llamadas y contenido con comodidad. Consulta el color disponible antes de solicitar.",
    features:["Modelo QCY H3s","Colores: blanco y negro","Diseño de diadema","Consulta de color antes de confirmar","Precio: $989 MXN"],
    delivery:"Entrega y color disponibles por confirmar.", fulfillment:"Producto físico. La existencia se revisa manualmente antes de confirmar la solicitud.", priceNote:"Precio de referencia por par; el color y la existencia se confirman antes de cualquier pago."
  },
  {
    id:"cargador-1hora-20w", name:"Cargador 1hora 20W", category:"Cargadores", type:"product", price:150, featured:false, new:false,
    availability:"Consultar disponibilidad", cardText:"Kit de cubo de carga 1hora con cable de 20W.",
    description:"Kit de carga de la marca 1hora con cubo y cable de 20W para cargar dispositivos compatibles. Consulta la disponibilidad antes de solicitar.",
    features:["Marca 1hora","Kit: cubo de carga + cable","Potencia de 20W","Consulta de compatibilidad","Precio: $150 MXN"],
    delivery:"Entrega por confirmar según disponibilidad.", fulfillment:"Producto físico. La compatibilidad del cable y la existencia se revisan manualmente.", priceNote:"Precio de referencia por kit; confirma el tipo de conexión que necesitas antes de pagar."
  },
  {
    id:"fundas-uso-rudo", name:"Fundas de uso rudo", category:"Accesorios para celular", type:"product", price:199, featured:false, new:false,
    availability:"Consultar disponibilidad", cardText:"Protección reforzada para casi cualquier modelo de teléfono.",
    description:"Funda de uso rudo con protección reforzada para el uso diario. Disponible para casi cualquier modelo; consulta la compatibilidad antes de solicitar.",
    features:["Protección reforzada","Compatible con casi cualquier modelo","Consulta de compatibilidad","Precio por pieza: $199 MXN"],
    delivery:"Modelo y entrega por confirmar.", fulfillment:"Producto físico. La compatibilidad y existencia se revisan manualmente antes de confirmar.", priceNote:"Precio de referencia por funda; el modelo exacto y disponibilidad se confirman antes de cualquier pago."
  },
  {
    id:"powerbank-anker-5000", name:"Powerbank Anker 5000mAh", category:"Cargadores", type:"product", price:499, featured:false, new:false,
    availability:"Consultar disponibilidad", cardText:"Batería portátil Anker de 5000mAh y salida de hasta 22.5W.",
    description:"Powerbank Anker de 5000mAh con potencia de hasta 22.5W para llevar carga adicional contigo. Consulta la disponibilidad antes de solicitar.",
    features:["Marca Anker","Capacidad: 5000mAh","Potencia: hasta 22.5W","Batería portátil","Precio: $499 MXN"],
    delivery:"Entrega por confirmar según disponibilidad.", fulfillment:"Producto físico. La existencia y compatibilidad de carga se revisan manualmente.", priceNote:"Precio de referencia por pieza; las especificaciones pueden variar según la versión comercial exacta."
  }
];
/* Legacy catalog entries removed: NEXORA now presents physical products. */
/*
  {
    id:"web-esencial",
    name:"Página web Esencial",
    category:"Páginas web para negocios",
    type:"service",
    price:1999,
    maintenance:150,
    featured:true,
    new:false,
    availability:"Solicitud manual",
    cardText:"Hasta 4 secciones, formulario de contacto y enlace a WhatsApp.",
    description:"Una página web responsive para presentar un negocio y facilitar que sus clientes se pongan en contacto.",
    features:["Hasta 4 secciones","Diseño responsive","Formulario de contacto","Enlace a WhatsApp"],
    delivery:"Plazo orientativo: 2 días hábiles, sujeto a confirmar alcance y recepción de materiales.",
    fulfillment:"Servicio personalizado. El trabajo comienza únicamente después de confirmar el pago y acordar el alcance.",
    priceNote:"Precio inicial; el precio final depende de las necesidades y el alcance acordado."
  },
  {
    id:"web-profesional",
    name:"Página web Profesional",
    category:"Páginas web para negocios",
    type:"service",
    price:2999,
    maintenance:200,
    featured:true,
    new:false,
    availability:"Solicitud manual",
    cardText:"Hasta 7 secciones, galería o portafolio y SEO básico.",
    description:"Una presencia web ampliada para negocios que necesitan mostrar su trabajo, ubicación y canales sociales.",
    features:["Hasta 7 secciones","Galería o portafolio","Optimización SEO básica","Enlaces a redes sociales","Mapa de ubicación"],
    delivery:"Plazo orientativo de 24 horas; se confirma según alcance, materiales y disponibilidad.",
    fulfillment:"Servicio personalizado. El trabajo comienza únicamente después de confirmar el pago y acordar el alcance.",
    priceNote:"Precio inicial; el precio final depende de las necesidades y el alcance acordado."
  },
  {
    id:"web-premium",
    name:"Página web Premium",
    category:"Páginas web para negocios",
    type:"service",
    price:3999,
    maintenance:200,
    featured:true,
    new:true,
    availability:"Solicitud manual",
    cardText:"Incluye lo del plan Profesional, con soporte prioritario.",
    description:"El plan Profesional con soporte prioritario y dominio personalizado cuando corresponda. Cualquier función adicional requiere confirmación previa.",
    features:["Hasta 7 secciones","Diseño responsive","Galería o portafolio","Optimización SEO básica","Enlaces a redes sociales","Mapa de ubicación","Dominio personalizado cuando corresponda, sujeto a confirmación","Soporte prioritario","Funciones avanzadas solo si se confirma su disponibilidad y alcance"],
    delivery:"Plazo por confirmar según el alcance solicitado.",
    fulfillment:"Servicio personalizado. El trabajo comienza únicamente después de confirmar el pago y acordar el alcance.",
    priceNote:"Precio inicial; dominio, costos asociados y alcance final se confirman antes de aceptar la solicitud."
  },
  {
    id:"plantilla-menu-editable",
    name:"Plantilla de menú editable",
    category:"Plantillas de menús",
    type:"digital",
    price:99,
    featured:true,
    new:true,
    availability:"Entrega tras revisión manual",
    cardText:"Plantilla editable para que un negocio presente su menú.",
    description:"Una plantilla de menú editable para restaurantes y negocios de alimentos. Los formatos, programas compatibles y número de páginas todavía están por definir.",
    features:["Plantilla editable","Pensada para menús de negocios","Formato y compatibilidad por confirmar","Entrega digital después de confirmar manualmente el pago"],
    delivery:"La entrega del archivo se habilitará después de confirmar el pago y definir el formato disponible.",
    fulfillment:"Producto digital. No hay una descarga automática configurada.",
    priceNote:"Precio publicado para la plantilla; disponibilidad y detalles finales sujetos a confirmación."
  }
]; */

const catalogCategories = [
  { name:"Accesorios para celular", number:"01", type:"product" },
  { name:"Relojes", number:"02", type:"product" },
  { name:"Audio", number:"03", type:"product" },
  { name:"Cargadores", number:"04", type:"product" }
];

const ROUTES = {
  home:"/index.html",
  catalog:"/pages/catalogo.html",
  product:"/pages/producto.html",
  cart:"/pages/carrito.html",
  checkout:"/pages/checkout.html",
  information:"/pages/informacion.html"
};

const money = value => new Intl.NumberFormat("es-MX", { style:"currency", currency:"MXN", maximumFractionDigits:0 }).format(value);

function routeUrl(route, params = {}) {
  const url = new URL(ROUTES[route], window.location.origin);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return `${url.pathname}${url.search}`;
}

function canAddToCart(product) {
  return product && product.availability !== "Agotado" && product.availability !== "Próximamente";
}

function productTypeLabel(product) {
  return product.type === "service" ? "Servicio web personalizado" : "Producto físico";
}

function priceText(product) {
  const starting = product.type === "service" ? "Desde " : "";
  return `${starting}${money(product.price)} MXN`;
}

function availabilityDescription(product) {
  if (product.type === "service") return "Solicitud y alcance sujetos a confirmación manual.";
  return "Disponibilidad y compatibilidad sujetas a confirmación manual.";
}

function getCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("nexora-cart") || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(item =>
      item &&
      catalogItems.some(product => product.id === item.id && canAddToCart(product)) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("nexora-cart", JSON.stringify(cart));
  localStorage.removeItem("nexora-request-draft");
  updateCartCount();
  window.dispatchEvent(new CustomEvent("cartchange"));
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count);
}

function addToCart(id) {
  const product = catalogItems.find(item => item.id === id);
  if (!product) {
    announce("No encontramos esta solución en el catálogo.");
    return;
  }
  if (!canAddToCart(product)) {
    announce(`${product.name}: no está disponible para agregar.`);
    return;
  }
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity:1 });
  saveCart(cart);
  announce(`${product.name} agregado a tu solicitud`);
}

function announce(message) {
  let region = document.querySelector(".live-region");
  if (!region) {
    region = document.createElement("div");
    region.className = "live-region";
    region.setAttribute("aria-live","polite");
    document.body.appendChild(region);
  }
  region.textContent = message;
  clearTimeout(region.hideTimer);
  region.hideTimer = setTimeout(() => region.remove(), 3200);
}

function productCard(product) {
  const productUrl = routeUrl("product", { id:product.id });
  const action = product.type === "service"
    ? `<a class="button button-outline service-card-cta" href="${productUrl}">Ver plan y solicitar</a>`
    : canAddToCart(product)
      ? `<button class="button button-outline product-card-cta" type="button" data-add="${product.id}" aria-label="Consultar disponibilidad de ${product.name}">Consultar disponibilidad</button>`
      : `<span class="unavailable-label">${product.availability}</span>`;
  const maintenance = product.maintenance
    ? `<p class="maintenance-summary">Mantenimiento: ${money(product.maintenance)} MXN/mes</p>`
    : "";
  return `<article class="product-card">
    <a href="${productUrl}" aria-label="Ver detalles de ${product.name}">
      <div class="product-media ${product.type} product-${product.id}" role="img" aria-label="Ilustración de ${productTypeLabel(product).toLowerCase()}">
        <span class="product-art" aria-hidden="true"></span>
      </div>
    </a>
    <div class="product-info">
      <span class="product-type">${productTypeLabel(product)} · ${product.category}</span>
      <h3><a href="${productUrl}">${product.name}</a></h3>
      <p class="product-card-copy">${product.cardText}</p>
      ${maintenance}
      <p class="availability-state">${availabilityDescription(product)}</p>
      <div class="product-meta"><span class="price">${priceText(product)}</span></div>
      ${product.type === "service" ? action : ""}
      ${product.type !== "service" ? action : ""}
    </div>
  </article>`;
}

function initHeader() {
  const searchToggle = document.querySelector(".search-toggle");
  const search = document.querySelector(".header-search");
  searchToggle?.addEventListener("click", () => {
    search.classList.toggle("open");
    if (search.classList.contains("open")) search.querySelector("input").focus();
  });
  search?.addEventListener("submit", event => {
    event.preventDefault();
    const value = search.querySelector("input").value.trim();
    window.location.href = routeUrl("catalog", { q:value });
  });
  const menu = document.querySelector(".menu-button");
  const mobileNav = document.querySelector(".mobile-nav");
  const setMenuOpen = (open, restoreFocus = false) => {
    if (!menu || !mobileNav) return;
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    mobileNav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    if (restoreFocus) menu.focus();
  };
  menu?.addEventListener("click", () => setMenuOpen(menu.getAttribute("aria-expanded") !== "true"));
  mobileNav?.addEventListener("click", event => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") setMenuOpen(false, true);
  });
  document.addEventListener("click", event => {
    if (menu?.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) setMenuOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) setMenuOpen(false);
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-add]:not(:disabled)");
    if (button) addToCart(button.dataset.add);
  });
  updateCartCount();
}

function initHome() {
  const categoryGrid = document.querySelector("#category-grid");
  if (!categoryGrid) return;
  categoryGrid.innerHTML = catalogCategories.map(category =>
    `<a class="category-card" href="${routeUrl("catalog", { categoria:category.name })}"><span aria-hidden="true">${category.number}</span><strong>${category.name}</strong></a>`
  ).join("");
  document.querySelector("#featured-products").innerHTML = catalogItems.filter(item => item.featured).map(productCard).join("");
  document.querySelector("#new-products").innerHTML = catalogItems.filter(item => item.new).map(productCard).join("");
}

function initCatalog() {
  if (!document.body.matches("[data-page='catalog']")) return;
  const params = new URLSearchParams(location.search);
  const searchInput = document.querySelector("#catalog-search");
  const grid = document.querySelector("#catalog-results");
  const sort = document.querySelector("#catalog-sort");
  const category = document.querySelector("#category-filter");
  const filters = document.querySelector("#filters-panel");
  const filterToggle = document.querySelector(".filter-toggle");
  const filterClose = document.querySelector(".filter-close");
  searchInput.value = params.get("q") || "";
  if (params.get("categoria")) category.value = params.get("categoria");

  function render() {
    let items = [...catalogItems];
    const query = searchInput.value.trim().toLowerCase();
    if (query) items = items.filter(item =>
      `${item.name} ${item.category} ${item.description} ${item.cardText} ${item.features.join(" ")}`.toLowerCase().includes(query)
    );
    if (category.value) items = items.filter(item => item.category === category.value);
    const type = document.querySelector("input[name='type']:checked")?.value;
    if (type) items = items.filter(item => item.type === type);
    const availability = document.querySelector("input[name='availability']:checked")?.value;
    if (availability) items = items.filter(item => item.availability === availability);
    const [key, direction] = sort.value.split("-");
    items.sort((a,b) => {
      if (key === "price") return direction === "asc" ? a.price-b.price : b.price-a.price;
      if (key === "name") return a.name.localeCompare(b.name);
      return direction === "desc" ? (b.new===true)-(a.new===true) : (a.new===true)-(b.new===true);
    });
    document.querySelector("#result-count").textContent = `${items.length} resultados`;
    grid.innerHTML = items.length ? items.map(productCard).join("") :
      `<div class="empty-state"><div><h2>Sin resultados</h2><p>Prueba con otra búsqueda o categoría.</p></div></div>`;
  }
  const setFiltersOpen = open => {
    filters.classList.toggle("open", open);
    filterToggle.setAttribute("aria-expanded", String(open));
    if (open) filters.querySelector("input, select").focus();
    else filterToggle.focus();
  };
  filterToggle.addEventListener("click", () => setFiltersOpen(filterToggle.getAttribute("aria-expanded") !== "true"));
  filterClose.addEventListener("click", () => setFiltersOpen(false));
  searchInput.addEventListener("input", render);
  sort.addEventListener("change", render);
  category.addEventListener("change", render);
  document.querySelectorAll(".filters input").forEach(input => input.addEventListener("change", render));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && filterToggle.getAttribute("aria-expanded") === "true") setFiltersOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 680 && filterToggle.getAttribute("aria-expanded") === "true") {
      filters.classList.remove("open");
      filterToggle.setAttribute("aria-expanded", "false");
    }
  });
  const urlType = params.get("tipo");
  if (urlType) {
    const typeInput = [...document.querySelectorAll("input[name='type']")].find(input => input.value === urlType);
    if (typeInput) typeInput.checked = true;
  }
  render();
}

function initProduct() {
  if (!document.body.matches("[data-page='product']")) return;
  const id = new URLSearchParams(location.search).get("id");
  const product = catalogItems.find(item => item.id === id);
  if (!product) {
    document.querySelector("[data-product-title]").textContent = "No encontramos esta solución";
    document.querySelector("[data-product-description]").textContent = "Vuelve al catálogo para consultar los servicios y productos disponibles.";
    document.querySelector("[data-add-product]").disabled = true;
    document.querySelector("[data-add-product]").textContent = "No disponible";
    return;
  }
  document.querySelector("[data-product-title]").textContent = product.name;
  document.querySelector("[data-product-price]").textContent = priceText(product);
  document.querySelector("[data-product-category]").textContent = product.category;
  document.querySelector("[data-product-breadcrumb-category]").textContent = product.category;
  document.querySelector("[data-product-type]").textContent = productTypeLabel(product);
  document.querySelector("[data-product-description]").textContent = product.description;
  document.querySelector("[data-product-availability]").textContent = availabilityDescription(product);
  document.querySelector("[data-product-price-note]").textContent = product.priceNote;
  document.querySelector("[data-product-maintenance]").textContent = product.maintenance
    ? `${money(product.maintenance)} MXN/mes`
    : "No aplica";
  document.querySelector("[data-product-delivery]").textContent = product.delivery;
  document.querySelector("[data-product-fulfillment]").textContent = product.fulfillment;
  document.querySelector("[data-product-features]").innerHTML = product.features.map(feature => `<li>${feature}</li>`).join("");
  const addButton = document.querySelector("[data-add-product]");
  addButton.dataset.add = product.id;
  addButton.disabled = !canAddToCart(product);
  addButton.textContent = product.type === "service" ? "Agregar a mi solicitud" : "Consultar disponibilidad";
  addButton.setAttribute("aria-label", product.type === "service"
    ? `Agregar ${product.name} a mi solicitud`
    : `Consultar disponibilidad de ${product.name}`);
  const illustration = document.querySelector("[data-product-illustration]");
  illustration.classList.add(product.type);
  illustration.classList.add(`product-${product.id}`);
  illustration.setAttribute(
    "aria-label",
    product.type === "service" ? "Ilustración de una página web para negocio" : "Ilustración de un producto físico"
  );
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = `${product.name} de NEXORA: ${product.description}`;
  document.title = `${product.name} — NEXORA`;
}

function initCart() {
  if (!document.body.matches("[data-page='cart']")) return;
  const container = document.querySelector("#cart-items");
  function render() {
    const cart = getCart();
    if (!cart.length) {
      container.innerHTML = `<div class="empty-state"><div><h2>Tu solicitud está vacía</h2><p><a class="button button-primary" href="${ROUTES.catalog}">Ver soluciones</a></p></div></div>`;
      updateSummary([], 0);
      return;
    }
    let subtotal = 0;
    container.innerHTML = cart.map(item => {
      const product = catalogItems.find(entry => entry.id === item.id);
      if (!product) return "";
      subtotal += product.price * item.quantity;
      return `<article class="cart-item" data-cart-id="${product.id}">
        <div class="cart-thumb ${product.type}" role="img" aria-label="Ilustración de ${productTypeLabel(product)}"><span aria-hidden="true"></span></div>
        <div class="cart-item-copy">
          <small>${productTypeLabel(product)} · ${product.category}</small>
          <h3>${product.name}</h3>
          <strong>${priceText(product)}</strong>
          ${product.maintenance ? `<p>Mantenimiento: ${money(product.maintenance)} MXN/mes</p>` : ""}
        </div>
        <div class="cart-actions">
          <div class="qty-control"><button type="button" data-qty="-1" aria-label="Reducir cantidad de ${product.name}">−</button><span>${item.quantity}</span><button type="button" data-qty="1" aria-label="Aumentar cantidad de ${product.name}">+</button></div>
          <button class="remove-button" type="button" data-remove aria-label="Quitar ${product.name}">Quitar</button>
        </div>
      </article>`;
    }).join("");
    updateSummary(cart, subtotal);
  }
  function updateSummary(cart, subtotal) {
    const includesService = cart.some(item => catalogItems.find(product => product.id === item.id)?.type === "service");
    document.querySelector("[data-subtotal]").textContent = priceText({ type:includesService ? "service" : "product", price:subtotal });
    document.querySelector("[data-total]").textContent = priceText({ type:includesService ? "service" : "product", price:subtotal });
    document.querySelector("[data-cart-estimate]").textContent = includesService
      ? "Importe referencial: los servicios se cotizan según el alcance. Mantenimiento mensual se confirma por plan."
      : "Importe referencial de productos; disponibilidad, modelo, color y entrega sujetos a confirmación.";
  }
  container.addEventListener("click", event => {
    const itemElement = event.target.closest("[data-cart-id]");
    if (!itemElement) return;
    const id = itemElement.dataset.cartId;
    const cart = getCart();
    const item = cart.find(entry => entry.id === id);
    if (event.target.matches("[data-remove]")) {
      saveCart(cart.filter(entry => entry.id !== id));
    } else if (event.target.matches("[data-qty]") && item) {
      item.quantity = Math.max(1, item.quantity + Number(event.target.dataset.qty));
      saveCart(cart);
    }
  });
  window.addEventListener("cartchange", render);
  render();
}

function normalizeText(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function initPostalLookup() {
  const input = document.querySelector("#postal-code");
  if (!input) return;
  const state = document.querySelector("#checkout-state");
  const municipality = document.querySelector("#checkout-municipality");
  const locality = document.querySelector("#checkout-locality");
  const colony = document.querySelector("#checkout-colony");
  const colonyOptions = document.querySelector("#colony-options");
  const status = document.querySelector("#postal-status");
  let lastLookup = "";
  async function lookup() {
    const postalCode = input.value.trim();
    if (!/^\d{5}$/.test(postalCode) || postalCode === lastLookup) return;
    lastLookup = postalCode;
    status.textContent = "Buscando colonia y municipio…";
    try {
      const response = await fetch(`https://sepomex.kurenn.dev/api/v1/zip_codes?zip_code=${postalCode}&per_page=200`, { headers:{ Accept:"application/json" } });
      if (!response.ok) throw new Error("postal lookup failed");
      const payload = await response.json();
      const records = payload?.data?.postcodes || payload?.postcodes || payload?.zip_codes || [];
      if (!records.length) throw new Error("postal code not found");
      const first = records[0];
      const stateOption = [...state.options].find(option => normalizeText(option.value) === normalizeText(first.d_estado));
      if (stateOption) state.value = stateOption.value;
      municipality.value = first.d_mnpio || "";
      locality.value = first.d_ciudad || first.d_asenta || "";
      const colonies = [...new Set(records.map(record => record.d_asenta).filter(Boolean))];
      colonyOptions.innerHTML = colonies.map(name => `<option value="${name.replace(/"/g, "&quot;")}"></option>`).join("");
      if (colonies.length === 1) colony.value = colonies[0];
      status.textContent = `${colonies.length} colonia${colonies.length === 1 ? "" : "s"} encontrada${colonies.length === 1 ? "" : "s"}. Verifica tu selección.`;
      status.classList.add("field-status-success");
    } catch {
      status.textContent = "No encontramos ese CP automáticamente. Puedes completar los campos manualmente.";
      status.classList.remove("field-status-success");
    }
  }
  input.addEventListener("input", () => { if (input.value.trim().length < 5) { lastLookup = ""; status.textContent = ""; } });
  input.addEventListener("blur", lookup);
  input.addEventListener("change", lookup);
}

function initCheckout() {
  if (!document.body.matches("[data-page='checkout']")) return;
  const form = document.querySelector("#checkout-form");
  const cart = getCart();
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum,item) => {
    const product = catalogItems.find(entry => entry.id === item.id);
    return sum + (product?.price || 0) * item.quantity;
  },0);
  const includesService = cart.some(item => catalogItems.find(product => product.id === item.id)?.type === "service");
  document.querySelector("[data-checkout-count]").textContent = `${count} artículo${count === 1 ? "" : "s"}`;
  document.querySelector("[data-checkout-total]").textContent = priceText({ type:includesService ? "service" : "product", price:subtotal });
  document.querySelector("[data-checkout-items]").innerHTML = cart.length
    ? cart.map(item => {
      const product = catalogItems.find(entry => entry.id === item.id);
      return product ? `<li><span>${product.name} × ${item.quantity}<small>${productTypeLabel(product)}</small></span><strong>${priceText({ type:product.type, price:product.price * item.quantity })}</strong></li>` : "";
    }).join("")
    : "<li>Agrega un producto al carrito para continuar.</li>";
  initPostalLookup();
  const invoiceToggle = document.querySelector("#wants-invoice");
  const invoiceFields = document.querySelector("#invoice-fields");
  const invoiceInputs = invoiceFields ? [...invoiceFields.querySelectorAll("input, select, textarea")] : [];
  const syncInvoiceFields = () => {
    const enabled = Boolean(invoiceToggle?.checked);
    if (invoiceFields) invoiceFields.hidden = !enabled;
    invoiceInputs.forEach(input => { input.required = enabled; });
  };
  invoiceToggle?.addEventListener("change", syncInvoiceFields);
  syncInvoiceFields();
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!count) {
      announce("Agrega un producto antes de continuar la compra.");
      return;
    }
    if (!form.reportValidity()) return;
    const formData = Object.fromEntries(new FormData(form).entries());
    const draft = {
      status:"datos-completos-pendiente-transferencia",
      createdAt:new Date().toISOString(),
      items:cart.map(item => ({ id:item.id, quantity:item.quantity })),
      customer:formData,
      legal:{ consent:true, acceptedAt:new Date().toISOString(), version:"legal-pending-v1" },
      total:subtotal
    };
    try {
      localStorage.setItem("nexora-request-draft", JSON.stringify(draft));
      const status = document.querySelector("#request-status");
      status.textContent = "Datos guardados en este navegador. Revisa las instrucciones de transferencia para continuar.";
      status.classList.add("request-saved");
      document.querySelector("[data-transfer-steps]").hidden = false;
      document.querySelector("[data-transfer-steps]").scrollIntoView({ behavior:"smooth", block:"start" });
      form.querySelector(".checkout-submit").disabled = true;
      form.querySelector(".checkout-submit").textContent = "Datos guardados";
      const orderMessage = [
        "Hola, quiero confirmar mi pedido de NEXORA.",
        `Nombre: ${formData.firstName} ${formData.lastName}`,
        `Teléfono: ${formData.phone}`,
        `Dirección: ${formData.street}, ${formData.number || "sin número"}, ${formData.colony}, ${formData.locality}, ${formData.municipality}, ${formData.state}, C.P. ${formData.postalCode}`,
        `Indicaciones: ${formData.notes || "Ninguna"}`,
        `Productos: ${cart.map(item => `${catalogItems.find(product => product.id === item.id)?.name || item.id} x${item.quantity}`).join(", ")}`,
        `Total referencial: ${money(subtotal)} MXN`,
        "Adjunto mi comprobante de transferencia en este chat."
      ].join("\n");
      const orderUrl = new URL("https://wa.me/523345717093");
      orderUrl.searchParams.set("text", orderMessage);
      const orderLink = document.querySelector("[data-order-whatsapp]");
      orderLink.href = orderUrl.toString();
      orderLink.hidden = false;
      if (formData.wantsInvoice === "Sí") {
        const message = [
          "Hola, quiero solicitar factura para mi pedido de NEXORA.",
          `Nombre del cliente: ${formData.invoiceName}`,
          `Tipo de factura: ${formData.invoiceType}`,
          `RFC: ${formData.invoiceRfc}`,
          `Régimen fiscal: ${formData.invoiceRegime}`,
          `Código postal fiscal: ${formData.invoicePostalCode}`,
          `Dirección de facturación: ${formData.invoiceAddress}`,
          `Pedido de referencia: ${cart.map(item => `${catalogItems.find(product => product.id === item.id)?.name || item.id} x${item.quantity}`).join(", ")}`
        ].join("\n");
        const whatsappUrl = new URL("https://wa.me/523345717093");
        whatsappUrl.searchParams.set("text", message);
        const invoiceLink = document.querySelector("[data-invoice-whatsapp]");
        invoiceLink.href = whatsappUrl.toString();
        invoiceLink.hidden = false;
      }
    } catch {
      announce("No se pudieron guardar los datos en este navegador.");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initHome();
  initCatalog();
  initProduct();
  initCart();
  initCheckout();
});


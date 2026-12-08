const catalogItems = [
  {
    id:"fundas-personalizadas", name:"Fundas personalizadas", category:"Protección para celular", type:"product", price:369, featured:true, new:false,
    availability:"Consultar disponibilidad", images:["/assets/products/funda-personalizada-1.png","/assets/products/funda-personalizada-2.png","/assets/products/funda-personalizada-3.png"], cardText:"Diseña una funda con tu estilo para el modelo exacto de tu teléfono.",
    description:"Funda personalizada para proteger tu teléfono y convertirlo en algo único. Escríbenos el modelo exacto y revisamos disponibilidad contigo.",
    features:["Personalización de diseño","Compatible con casi cualquier modelo","Modelo de teléfono requerido","Precio por pieza: $369 MXN"],
    delivery:"Envío nacional por Mercado Envíos.", fulfillment:"La disponibilidad se confirma por WhatsApp antes de confirmar la solicitud.", priceNote:"Precio por funda; el diseño y modelo se validan antes de confirmar."
  },
  {
    id:"fundas-uso-rudo", name:"Fundas de uso rudo", category:"Protección para celular", type:"product", price:199, featured:true, new:false,
    availability:"Consultar disponibilidad", images:["/assets/products/funda-rudo-1.png","/assets/products/funda-rudo-2.png"], cardText:"Protección reforzada para el uso diario y el modelo que tú indiques.",
    description:"Funda de uso rudo para proteger tu teléfono de golpes y desgaste diario. Indica marca y modelo exactos para revisar compatibilidad.",
    features:["Protección reforzada","Compatible con casi cualquier modelo","Modelo de teléfono requerido","Precio por pieza: $199 MXN"],
    delivery:"Envío nacional por Mercado Envíos.", fulfillment:"La compatibilidad se confirma por WhatsApp antes de confirmar la solicitud.", priceNote:"Precio por funda; el modelo exacto se valida antes de confirmar."
  },
  {
    id:"mica-telefono", name:"Micas para teléfono", category:"Protección para celular", type:"product", price:149, featured:true, new:false,
    availability:"Consultar disponibilidad", images:["/assets/products/mica-1.png","/assets/products/mica-2.png"], cardText:"Protege la pantalla con una mica compatible con el modelo que necesitas.",
    description:"Mica protectora para la pantalla de tu teléfono. Escribe marca y modelo para revisar compatibilidad y disponibilidad.",
    features:["Protección para pantalla","Compatible con casi cualquier modelo","Modelo de teléfono requerido","Precio por pieza: $149 MXN"],
    delivery:"Envío nacional por Mercado Envíos.", fulfillment:"La compatibilidad se confirma por WhatsApp antes de confirmar la solicitud.", priceNote:"Precio por mica; la compatibilidad depende del modelo exacto."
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
  { name:"Fundas personalizadas", number:"01", type:"product" },
  { name:"Fundas de uso rudo", number:"02", type:"product" },
  { name:"Micas para teléfono", number:"03", type:"product" }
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
      typeof item.model === "string" &&
      item.model.trim().length > 0 &&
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

function addToCart(id, model = "") {
  const product = catalogItems.find(item => item.id === id);
  if (!product) {
    announce("No encontramos esta solución en el catálogo.");
    return;
  }
  if (!canAddToCart(product)) {
    announce(`${product.name}: no está disponible para agregar.`);
    return;
  }
  const requestedModel = String(model || "").trim();
  if (!requestedModel) {
    announce("Escribe la marca y el modelo de tu teléfono antes de continuar.");
    return;
  }
  const cart = getCart();
  const existing = cart.find(item => item.id === id && item.model === requestedModel);
  if (existing) existing.quantity += 1;
  else cart.push({ id, model:requestedModel, quantity:1 });
  saveCart(cart);
  announce(`${product.name} · ${requestedModel} agregado a tu solicitud`);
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
      ? `<button class="button button-outline product-card-cta" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al carrito">Agregar al carrito</button>`
      : `<span class="unavailable-label">${product.availability}</span>`;
  const maintenance = product.maintenance
    ? `<p class="maintenance-summary">Mantenimiento: ${money(product.maintenance)} MXN/mes</p>`
    : "";
  return `<article class="product-card">
    <a href="${productUrl}" aria-label="Ver detalles de ${product.name}">
      <div class="product-media ${product.type} product-${product.id}">
        ${product.images?.[0] ? `<div class="product-card-image" role="img" aria-label="${product.name}" style="background-image:url('${product.images[0]}')"></div>` : '<span class="product-art" aria-hidden="true"></span>'}
      </div>
    </a>
    <div class="product-info">
      <span class="product-type">${productTypeLabel(product)} · ${product.category}</span>
      <h3><a href="${productUrl}">${product.name}</a></h3>
      <p class="product-card-copy">${product.cardText}</p>
      ${maintenance}
      <p class="availability-state">${availabilityDescription(product)}</p>
      <div class="product-meta"><span class="price">${priceText(product)}</span></div>
      ${product.type !== "service" ? `<label class="model-field">Modelo de tu teléfono<input type="text" data-model-for="${product.id}" placeholder="Ej. iPhone 13, Galaxy A54" autocomplete="off"></label>` : ""}
      ${action}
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
    if (button) {
      const modelInput = button.closest(".product-info, .detail-copy")?.querySelector("[data-model-for]");
      const originalText = button.textContent;
      addToCart(button.dataset.add, modelInput?.value);
      button.textContent = "Agregado";
      button.disabled = true;
      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 1500);
    }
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
  const gallery = document.querySelector("[data-product-gallery]");
  if (gallery && product.images?.length) {
    gallery.innerHTML = `<figure class="gallery-main"><img data-gallery-main src="${product.images[0]}" alt="${product.name}" loading="eager"></figure><div class="gallery-thumbs" role="list">${product.images.map((src, index) => `<button class="gallery-thumb${index === 0 ? " is-active" : ""}" type="button" data-gallery-thumb data-gallery-src="${src}" aria-label="Ver imagen ${index + 1} de ${product.name}"><img src="${src}" alt="${product.name}, imagen ${index + 1}" loading="lazy"></button>`).join("")}</div>`;
    gallery.addEventListener("click", event => {
      const thumb = event.target.closest("[data-gallery-src]");
      if (!thumb) return;
      const main = gallery.querySelector("[data-gallery-main]");
      main.src = thumb.dataset.gallerySrc;
      gallery.querySelectorAll("[data-gallery-thumb]").forEach(button => button.classList.toggle("is-active", button === thumb));
    });
  }
  const addButton = document.querySelector("[data-add-product]");
  addButton.dataset.add = product.id;
  addButton.disabled = !canAddToCart(product);
  addButton.textContent = product.type === "service" ? "Agregar a mi solicitud" : "Agregar al carrito";
  addButton.setAttribute("aria-label", product.type === "service"
    ? `Agregar ${product.name} a mi solicitud`
    : `Agregar ${product.name} al carrito`);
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
      container.innerHTML = `<div class="empty-state"><div><h2>Tu solicitud está vacía</h2><p>Agrega una funda o mica desde Productos.</p></div></div>`;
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
          <p class="cart-model"><strong>Modelo:</strong> ${escapeHtml(item.model || "No indicado")}</p>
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
    document.querySelector("[data-subtotal]").textContent = priceText({ type:"product", price:subtotal });
    document.querySelector("[data-total]").textContent = priceText({ type:"product", price:subtotal });
    document.querySelector("[data-cart-estimate]").textContent = "Modelo y disponibilidad se revisan por WhatsApp.";
    const whatsapp = document.querySelector("[data-cart-whatsapp]");
    if (whatsapp) {
      const message = cart.length
        ? `Hola, quiero consultar disponibilidad en NEXORA: ${cart.map(item => `${catalogItems.find(product => product.id === item.id)?.name || item.id} · modelo ${item.model} x${item.quantity}`).join(", ")}.`
        : "Hola, quiero consultar disponibilidad en NEXORA.";
      const url = new URL("https://wa.me/523345717093");
      url.searchParams.set("text", message);
      whatsapp.href = url.toString();
      whatsapp.classList.toggle("is-disabled", !cart.length);
      whatsapp.setAttribute("aria-disabled", String(!cart.length));
    }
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

function escapeHtml(value) {
  return String(value || "").replace(/[&<>'"]/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" }[character]));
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
  document.querySelector("[data-checkout-count]").textContent = `${count} artículo${count === 1 ? "" : "s"}`;
  document.querySelector("[data-checkout-total]").textContent = priceText({ type:"product", price:subtotal });
  document.querySelector("[data-checkout-items]").innerHTML = cart.length
    ? cart.map(item => {
      const product = catalogItems.find(entry => entry.id === item.id);
      return product ? `<li><span>${product.name} × ${item.quantity}<small>Modelo: ${escapeHtml(item.model || "No indicado")}</small></span><strong>${priceText({ type:"product", price:product.price * item.quantity })}</strong></li>` : "";
    }).join("")
    : "<li>Agrega un producto al carrito para continuar.</li>";
  initPostalLookup();
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!count) {
      announce("Agrega un producto antes de continuar la compra.");
      return;
    }
    if (!form.reportValidity()) return;
    const formData = Object.fromEntries(new FormData(form).entries());
    const draft = {
      status:"solicitud-pendiente-de-disponibilidad",
      createdAt:new Date().toISOString(),
      items:cart.map(item => ({ id:item.id, model:item.model, quantity:item.quantity })),
      customer:formData,
      total:subtotal
    };
    try {
      localStorage.setItem("nexora-request-draft", JSON.stringify(draft));
      const status = document.querySelector("#request-status");
      status.textContent = "Solicitud preparada. Abre WhatsApp para consultar disponibilidad con Fernando.";
      status.classList.add("request-saved");
      form.querySelector(".checkout-submit").disabled = true;
      form.querySelector(".checkout-submit").textContent = "Solicitud preparada";
      const orderMessage = [
        "Hola, quiero consultar disponibilidad en NEXORA.",
        `Nombre: ${formData.firstName} ${formData.lastName}`,
        `Teléfono: ${formData.phone}`,
        `Dirección: ${formData.street}, ${formData.number || "sin número"}, ${formData.colony}, ${formData.locality}, ${formData.municipality}, ${formData.state}, C.P. ${formData.postalCode}`,
        `Indicaciones: ${formData.notes || "Ninguna"}`,
        `Productos: ${cart.map(item => `${catalogItems.find(product => product.id === item.id)?.name || item.id} · modelo ${item.model} x${item.quantity}`).join(", ")}`,
        `Total referencial: ${money(subtotal)} MXN`,
        "Quedo atento a la confirmación de disponibilidad y al siguiente paso."
      ].join("\n");
      const orderUrl = new URL("https://wa.me/523345717093");
      orderUrl.searchParams.set("text", orderMessage);
      const orderLink = document.querySelector("[data-order-whatsapp]");
      orderLink.href = orderUrl.toString();
      orderLink.hidden = false;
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


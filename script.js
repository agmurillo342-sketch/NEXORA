const demoProducts = [
  { id:"demo-audio-1", name:"Auriculares Studio S1", category:"Audio", type:"physical", price:1299, featured:true, new:false, availability:"Inventario disponible", description:"Producto de demostración para validar la estructura de una ficha física." },
  { id:"demo-office-1", name:"Kit de organización semanal", category:"Oficina", type:"digital", price:149, featured:true, new:true, availability:"Entrega digital", description:"Plantilla digital editable de demostración." },
  { id:"demo-tech-1", name:"Hub compacto USB-C", category:"Tecnología", type:"physical", price:699, featured:true, new:true, availability:"Bajo pedido", description:"Producto físico de demostración. No existe inventario confirmado." },
  { id:"demo-gaming-1", name:"Set periférico minimal", category:"Gaming", type:"physical", price:899, featured:true, new:false, availability:"Próximamente", description:"Ejemplo visual de ficha de producto físico." },
  { id:"demo-digital-1", name:"Guía de productividad esencial", category:"Productos digitales", type:"digital", price:99, featured:false, new:true, availability:"Entrega digital", description:"Guía digital de demostración." },
  { id:"demo-mobile-1", name:"Soporte móvil ajustable", category:"Telefonía", type:"physical", price:249, featured:false, new:true, availability:"Agotado", description:"Ejemplo de una variante de telefonía sin existencia confirmada." }
];

const ROUTES = {
  home: "/index.html",
  catalog: "/pages/catalogo.html",
  product: "/pages/producto.html",
  cart: "/pages/carrito.html",
  checkout: "/pages/checkout.html",
  information: "/pages/informacion.html"
};

const money = value => new Intl.NumberFormat("es-MX", { style:"currency", currency:"MXN" }).format(value);

function routeUrl(route, params = {}) {
  const url = new URL(ROUTES[route], window.location.origin);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return `${url.pathname}${url.search}`;
}

function canAddToCart(product) {
  return product && product.availability !== "Agotado" && product.availability !== "Próximamente";
}

function availabilityDescription(product) {
  const notes = {
    "Inventario disponible":"Disponible (demo; inventario no confirmado)",
    "Bajo pedido":"Bajo pedido (demo; operación no configurada)",
    "Agotado":"Agotado (demostración)",
    "Próximamente":"Próximamente (demostración)",
    "Entrega digital":"Digital (demo; entrega no configurada)"
  };
  return notes[product.availability] || "Estado de demostración";
}

function getCart() {
  try { return JSON.parse(localStorage.getItem("nexora-cart") || "[]"); }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem("nexora-cart", JSON.stringify(cart));
  updateCartCount();
  window.dispatchEvent(new CustomEvent("cartchange"));
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count);
}

function addToCart(id) {
  const product = demoProducts.find(item => item.id === id);
  if (!product) return;
  if (!canAddToCart(product)) {
    announce(`${product.name}: ${product.availability.toLowerCase()}. No se puede agregar.`);
    return;
  }
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity:1 });
  saveCart(cart);
  announce(`${product.name} agregado al carrito`);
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
  region.hideTimer = setTimeout(() => region.remove(), 2600);
}

function productCard(product) {
  const productUrl = routeUrl("product", { id:product.id });
  const availability = canAddToCart(product)
    ? `<button class="quick-add" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al carrito">+</button>`
    : `<span class="unavailable-label">${product.availability}</span>`;
  return `<article class="product-card">
    <a href="${productUrl}" aria-label="Ver ficha de ${product.name}">
      <div class="product-media ${product.type === "digital" ? "digital" : ""}">
        <span class="demo-tag">Demostración</span>
        <div class="product-art" aria-hidden="true"></div>
      </div>
    </a>
    <div class="product-info">
      <span class="product-type">${product.type === "digital" ? "Producto digital" : "Producto físico"} · ${product.category}</span>
      <h3><a href="${productUrl}">${product.name}</a></h3>
      <p class="availability-state">${availabilityDescription(product)}</p>
      <div class="product-meta"><span class="price">${money(product.price)}</span>${availability}</div>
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
  const categories = [
    ["Tecnología","01"],["Telefonía","02"],["Computación","03"],["Gaming","04"],
    ["Audio","05"],["Accesorios","06"],["Productos digitales","07"],["Otras categorías","08"]
  ];
  categoryGrid.innerHTML = categories.map(([name, number]) =>
    `<a class="category-card" href="${routeUrl("catalog", { categoria:name })}"><span aria-hidden="true">${number}</span><strong>${name}</strong></a>`
  ).join("");
  document.querySelector("#featured-products").innerHTML = demoProducts.filter(p => p.featured).slice(0,4).map(productCard).join("");
  document.querySelector("#new-products").innerHTML = demoProducts.filter(p => p.new).slice(0,4).map(productCard).join("");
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
    let items = [...demoProducts];
    const query = searchInput.value.trim().toLowerCase();
    if (query) items = items.filter(p => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query));
    if (category.value) items = items.filter(p => p.category === category.value);
    const type = document.querySelector("input[name='type']:checked")?.value;
    if (type) items = items.filter(p => p.type === type);
    const availability = document.querySelector("input[name='availability']:checked")?.value;
    if (availability) items = items.filter(p => p.availability === availability);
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
    const typeInput = document.querySelector(`input[name="type"][value="${urlType === "physical" ? "physical" : "digital"}"]`);
    if (typeInput) typeInput.checked = true;
  }
  render();
}

function initProduct() {
  if (!document.body.matches("[data-page='product']")) return;
  const id = new URLSearchParams(location.search).get("id");
  const product = demoProducts.find(p => p.id === id) || demoProducts[0];
  document.querySelector("[data-product-title]").textContent = product.name;
  document.querySelector("[data-product-price]").textContent = money(product.price);
  document.querySelector("[data-product-category]").textContent = product.category;
  document.querySelector("[data-product-breadcrumb-category]").textContent = product.category;
  document.querySelector("[data-product-type]").textContent = product.type === "digital" ? "Producto digital" : "Producto físico";
  document.querySelector("[data-product-description]").textContent = product.description;
  document.querySelector("[data-product-availability]").textContent = availabilityDescription(product);
  const addButton = document.querySelector("[data-add-product]");
  addButton.dataset.add = product.id;
  addButton.disabled = !canAddToCart(product);
  addButton.textContent = canAddToCart(product) ? "Agregar al carrito" : product.availability;
  addButton.setAttribute("aria-label", canAddToCart(product)
    ? `Agregar ${product.name} al carrito`
    : `${product.name}: ${product.availability}; no disponible para agregar`);
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = `${product.name}, ficha de demostración. ${product.description}`;
  document.title = `${product.name} — Marca Temporal`;
}

function initCart() {
  if (!document.body.matches("[data-page='cart']")) return;
  const container = document.querySelector("#cart-items");
  function render() {
    const cart = getCart();
    if (!cart.length) {
      container.innerHTML = `<div class="empty-state"><div><h2>Tu carrito está vacío</h2><p><a class="button button-primary" href="${ROUTES.catalog}">Explorar catálogo</a></p></div></div>`;
      updateSummary([]);
      return;
    }
    let subtotal = 0;
    container.innerHTML = cart.map(item => {
      const product = demoProducts.find(p => p.id === item.id);
      if (!product) return "";
      subtotal += product.price * item.quantity;
      return `<article class="cart-item" data-cart-id="${item.id}">
        <div class="cart-thumb"><span></span></div>
        <div><small>${product.category}</small><h3>${product.name}</h3><strong>${money(product.price)}</strong></div>
        <div class="cart-actions"><div class="qty-control"><button type="button" data-qty="-1" aria-label="Reducir cantidad">−</button><span>${item.quantity}</span><button type="button" data-qty="1" aria-label="Aumentar cantidad">+</button></div><button class="remove-button" type="button" data-remove>Eliminar</button></div>
      </article>`;
    }).join("");
    updateSummary(cart, subtotal);
  }
  function updateSummary(cart, subtotal=0) {
    document.querySelector("[data-subtotal]").textContent = money(subtotal);
    document.querySelector("[data-discount]").textContent = money(0);
    document.querySelector("[data-shipping]").textContent = cart.length ? "Por calcular" : money(0);
    document.querySelector("[data-total]").textContent = money(subtotal);
  }
  container.addEventListener("click", event => {
    const itemElement = event.target.closest("[data-cart-id]");
    if (!itemElement) return;
    const id = itemElement.dataset.cartId;
    const cart = getCart();
    const item = cart.find(p => p.id === id);
    if (event.target.matches("[data-remove]")) {
      saveCart(cart.filter(p => p.id !== id));
    } else if (event.target.matches("[data-qty]") && item) {
      item.quantity = Math.max(1, item.quantity + Number(event.target.dataset.qty));
      saveCart(cart);
    }
  });
  window.addEventListener("cartchange", render);
  render();
}

function initCheckout() {
  if (!document.body.matches("[data-page='checkout']")) return;
  const form = document.querySelector("#checkout-form");
  const cart = getCart();
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum,item) => {
    const product = demoProducts.find(p => p.id === item.id);
    return sum + (product?.price || 0) * item.quantity;
  },0);
  document.querySelector("[data-checkout-count]").textContent = `${count} artículo${count === 1 ? "" : "s"}`;
  document.querySelector("[data-checkout-total]").textContent = money(subtotal);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!count) {
      announce("Agrega al menos un producto antes de preparar el pedido");
      return;
    }
    announce("El pago real no está habilitado. Configura un proveedor antes de cobrar.");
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

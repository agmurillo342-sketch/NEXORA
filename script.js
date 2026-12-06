const demoProducts = [
  { id:"demo-audio-1", name:"Auriculares Studio S1", category:"Audio", type:"physical", price:1299, featured:true, new:false, availability:"Inventario disponible", description:"Producto de demostración para validar la estructura de una ficha física." },
  { id:"demo-office-1", name:"Kit de organización semanal", category:"Oficina", type:"digital", price:149, featured:true, new:true, availability:"Entrega digital", description:"Plantilla digital editable de demostración." },
  { id:"demo-tech-1", name:"Hub compacto USB-C", category:"Tecnología", type:"physical", price:699, featured:true, new:true, availability:"Bajo pedido", description:"Producto físico de demostración. No existe inventario confirmado." },
  { id:"demo-gaming-1", name:"Set periférico minimal", category:"Gaming", type:"physical", price:899, featured:true, new:false, availability:"Próximamente", description:"Ejemplo visual de ficha de producto físico." },
  { id:"demo-digital-1", name:"Guía de productividad esencial", category:"Productos digitales", type:"digital", price:99, featured:false, new:true, availability:"Entrega digital", description:"Guía digital de demostración." },
  { id:"demo-mobile-1", name:"Soporte móvil ajustable", category:"Telefonía", type:"physical", price:249, featured:false, new:true, availability:"Agotado", description:"Ejemplo de una variante de telefonía sin existencia confirmada." }
];

const money = value => new Intl.NumberFormat("es-MX", { style:"currency", currency:"MXN" }).format(value);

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
    region.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:100;padding:12px 18px;border-radius:8px;background:#111827;color:white;font-size:13px";
    document.body.appendChild(region);
  }
  region.textContent = message;
  clearTimeout(region.hideTimer);
  region.hideTimer = setTimeout(() => region.remove(), 2600);
}

function productCard(product, base="../") {
  return `<article class="product-card">
    <a href="${base}pages/producto.html?id=${encodeURIComponent(product.id)}" aria-label="Ver ${product.name}">
      <div class="product-media ${product.type === "digital" ? "digital" : ""}">
        <span class="demo-tag">Demostración</span>
        <div class="product-art" aria-hidden="true"></div>
      </div>
    </a>
    <div class="product-info">
      <span class="product-type">${product.type === "digital" ? "Producto digital" : "Producto físico"} · ${product.category}</span>
      <h3><a href="${base}pages/producto.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3>
      <div class="product-meta"><span class="price">${money(product.price)}</span><button class="quick-add" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al carrito">+</button></div>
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
    event.preventEvent?.();
    event.preventDefault();
    const value = search.querySelector("input").value.trim();
    const catalog = document.querySelector("body[data-page='catalog']") ? "catalogo.html" : "pages/catalogo.html";
    window.location.href = `${catalog}?q=${encodeURIComponent(value)}`;
  });
  const menu = document.querySelector(".menu-button");
  const mobileNav = document.querySelector(".mobile-nav");
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    mobileNav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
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
    `<a class="category-card" href="pages/catalogo.html?categoria=${encodeURIComponent(name)}"><span>${number}</span><strong>${name}</strong></a>`
  ).join("");
  document.querySelector("#featured-products").innerHTML = demoProducts.filter(p => p.featured).slice(0,4).map(p => productCard(p,"")).join("");
  document.querySelector("#new-products").innerHTML = demoProducts.filter(p => p.new).slice(0,4).map(p => productCard(p,"")).join("");
}

function initCatalog() {
  if (!document.body.matches("[data-page='catalog']")) return;
  const params = new URLSearchParams(location.search);
  const searchInput = document.querySelector("#catalog-search");
  const grid = document.querySelector("#catalog-results");
  const sort = document.querySelector("#catalog-sort");
  const category = document.querySelector("#category-filter");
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
    grid.innerHTML = items.length ? items.map(p => productCard(p,"")).join("") :
      `<div class="empty-state"><div><h2>Sin resultados</h2><p>Prueba con otra búsqueda o categoría.</p></div></div>`;
  }
  searchInput.addEventListener("input", render);
  sort.addEventListener("change", render);
  category.addEventListener("change", render);
  document.querySelectorAll(".filters input").forEach(input => input.addEventListener("change", render));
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
  document.querySelector("[data-product-type]").textContent = product.type === "digital" ? "Producto digital" : "Producto físico";
  document.querySelector("[data-product-description]").textContent = product.description;
  document.querySelector("[data-product-availability]").textContent = product.availability;
  document.querySelector("[data-add-product]").dataset.add = product.id;
  document.title = `${product.name} — Marca Temporal`;
}

function initCart() {
  if (!document.body.matches("[data-page='cart']")) return;
  const container = document.querySelector("#cart-items");
  function render() {
    const cart = getCart();
    if (!cart.length) {
      container.innerHTML = `<div class="empty-state"><div><h2>Tu carrito está vacío</h2><p><a class="button button-primary" href="catalogo.html">Explorar catálogo</a></p></div></div>`;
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

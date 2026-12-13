
// ====== CONFIGURACIÓN (editá el número de WhatsApp acá) ======
const WHATSAPP_NUMBER = "595981000000"; // formato internacional sin "+" ni espacios

// ====== PRODUCTOS ======
const PRODUCTS = [
    { id: 1, name: "2025 Motorcycle Diagnostic Scanner JDiag M100 Pro", price: 2400000, category: "Automotriz", img: "https://market4py.com/wp-content/uploads/2025/04/kf-S4cfce4b535e74f10a413fb1207f320a3R-600x600.webp" },
    { id: 2, name: "4.3″ LCD Endoscope Camera with Light HD 1080P", price: 550000, category: "Cámaras", img: "https://market4py.com/wp-content/uploads/2025/02/kf-Sdba7fd2a096d453bad586c98110890cde-600x600.webp" },
    { id: 3, name: "433MHz Control remoto automóvil Garaje clonación", price: 80000, category: "Automotriz", img: "https://market4py.com/wp-content/uploads/2023/08/llavero-principal-1-600x600.jpg" },
    { id: 4, name: "A+++ Full Chip MB STAR C4 SD Connect Compact C4", price: 8500000, category: "Automotriz", img: "https://market4py.com/wp-content/uploads/2025/04/kf-S85b16508eace47d9a90d851ba752694eN-600x600.webp" },
    { id: 5, name: "Adaptador de diagnóstico para Mercedes Benz", price: 250000, category: "Automotriz", img: "https://market4py.com/wp-content/uploads/2023/08/mercedez1-1-600x600.jpg" },
    { id: 6, name: "Axisflying Manta 5 SE FPV Drone Kit", price: 4000000, category: "Drones", img: "https://market4py.com/wp-content/uploads/2025/04/kf-S36f10b0b09fd40e6bbbea212a8c383adk-600x600.webp" },
    { id: 7, name: "Adaptador Voltage Obd2 24 a 12 vol", price: 350000, category: "Automotriz", img: "https://market4py.com/wp-content/uploads/2023/08/adapta1-1-600x600.webp" },
    { id: 8, name: "Cable adaptador para BMW serie 20 pines", price: 250000, category: "Automotriz", img: "https://market4py.com/wp-content/uploads/2023/08/obd1-1-600x600.jpg" }
];

// ====== ESTADO ======
let cart = [];          // [{id, qty}]
let activeCategory = "Todos";
let searchTerm = "";

const fmtGs = n => "Gs " + Math.round(n).toLocaleString("es-PY");
const getProduct = id => PRODUCTS.find(p => p.id === id);

// ====== NAVEGACIÓN SPA ======
function showHome() {
    document.getElementById("homePage").style.display = "";
    document.getElementById("detailPage").style.display = "none";
    document.getElementById("relatedSection").style.display = "none";
    document.getElementById("breadcrumb").innerHTML = '<strong>Nuestros productos</strong>';
    renderProducts();
}

function showDetail(id) {
    const p = getProduct(id); if (!p) return;
    document.getElementById("homePage").style.display = "none";
    document.getElementById("detailPage").style.display = "";
    document.getElementById("relatedSection").style.display = "";

    // Breadcrumb
    const catLabel = activeCategory === "Todos" ? `<a onclick="showHome()">Nuestros productos</a>` : `<a onclick="setCategory('${activeCategory}')">${escapeHtml(activeCategory)}</a> <span style="opacity:.4">›</span> ${escapeHtml(p.name.substring(0,35))}`;
    document.getElementById("breadcrumb").innerHTML = `${catLabel} <span style="opacity:.4">›</span> <strong>${escapeHtml(p.name.substring(0,40))}${p.name.length>40?"…":""}</strong>`;

    // Render detail page
    const gallery = p.gallery || [p.img];
    document.getElementById("detailPage").innerHTML = `
    <div class="container">
        <div class="detail-layout">
            <!-- GALERÍA IZQUIERDA -->
            <div class="gallery">
                <div class="gallery-main"><img id="mainImg" src="${p.img}" alt="${escapeHtml(p.name)}"></div>
                ${gallery.length > 1 ? `<div class="gallery-thumbs">${gallery.map((g,i) => `
                    <div class="thumb ${i===0?'active':''}" onclick="changeMainImage('${g}',this)">
                        <img src="${g}" alt="">
                    </div>`).join("")}</div> : ""}
            </div>

            <!-- INFO DERECHA -->
            <div class="detail-info">
                <h1 style="font-size:20px;line-height:1.35;margin-bottom:8px;color:#1a1a1a;">${escapeHtml(p.name)}</h1>
                <div style="display:flex;align-items:center;gap:6px;margin-bottom:14px;font-size:13.5px;color:#6b7280;"><span class="stars" style="color:#f59e0b;">★★★★★</span> (24 reseñas) · 150 vendidos</div>

                <div style="background:#fafafa;border-radius:12px;padding:20px;margin-bottom:20px;border:1.5px solid #e5e7eb;">
                    <span style="font-size:32px;font-weight:800;color:#cc0000;letter-spacing:-1px;display:block;margin-bottom:4px;">${fmtGs(p.price)}</span>
                    <div style="font-size:13.5px;color:#6b7280;margin-bottom:16px;">o hasta 6 cuotas de ${fmtGs(Math.round(p.price/6))} sin interés</div>

                    <!-- CANTIDAD -->
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
                        <span style="font-size:14px;color:#6b7280;font-weight:600;">Cantidad:</span>
                        <div style="display:flex;align-items:center;background:#fff;border-radius:999px;padding:3px;box-shadow:inset 0 0 0 1.5px #e5e7eb;">
                            <button class="qty-btn-sm" onclick="changeDetailQty(-1)" style="width:32px;height:32px;border-radius:50%;background:#f3f4f6;font-size:18px;display:flex;align-items:center;justify-content:center;transition:.15s;">−</button>
                            <span id="detailQtyVal" style="min-width:28px;text-align:center;font-weight:700;font-size:16px;padding:4px 0;">1</span>
                            <button class="qty-btn-sm" onclick="changeDetailQty(1)" style="width:32px;height:32px;border-radius:50%;background:#f3f4f6;font-size:18px;display:flex;align-items:center;justify-content:center;transition:.15s;">+</button>
                        </div>
                    </div>

                    <!-- BOTONES DE ACCIÓN -->
                    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
                        <a href="#" class="btn-buy" onclick="event.preventDefault(); addToCart(${p.id}); showToast('✅ Añadido al carrito');" style="background-color:#0a0a0a;color:#fff !important;padding:16px 24px;border-radius:10px;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;gap:8px;transition:.2s;text-align:center;width:100%;">🛒 AÑADIR AL CARRITO</a>
                        <a href="#" class="btn-whatsapp" id="waProductBtn" target="_blank" rel="noopener" onclick="updateWaLink(${p.id})" style="background-color:#16a34a;color:#fff !important;padding:16px 24px;border-radius:10px;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;gap:8px;transition:.2s;text-align:center;width:100%;">💬 Consultar por WhatsApp</a>
                    </div>

                    <!-- FEATURES -->
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;">
                        ${["🚚 Envío a todo PY","🔒 Pago seguro","⏰ Entrega 24-72hs","↩️ Devolución gratis"].map(f => `<div style="background:#fafafa;border-radius:8px;padding:12px 14px;text-align:center;font-size:13px;color:#6b7280;display:flex;align-items:center;gap:6px;justify-content:center;"><span style="font-size:20px;">${f.split(" ")[0]}</span>${f.substring(3)}</div>`).join("")}
                    </div>
                </div>

                <!-- FEATURES LIST -->
                ${p.features ? `
                <h2 style="font-size:18px;margin-bottom:14px;color:#1a1a1a;">Características principales</h2>
                <ul style="padding-left:20px;line-height:1.9;font-size:15px;color:#2b2b2b;">
                    ${p.features.map(f => `<li>${escapeHtml(f)}</li>`).join("")}
                </ul>` : ""}
            </div>
        </div>

        <!-- TABS -->
        <section style="margin-top:48px;max-width:1240px;margin-left:auto;margin-right:auto;padding:0 16px;">
            <div style="display:flex;gap:0;border-bottom:2px solid #e5e7eb;margin-bottom:24px;overflow-x:auto;">
                <button class="tab-btn active" onclick="switchTab('desc',this)" style="background:none;color:#6b7280;font-size:15px;font-weight:600;padding:14px 28px;border-radius:8px 8px 0 0;transition:.2s;white-space:nowrap;">📝 Descripción</button>
                <button class="tab-btn" onclick="switchTab('specs',this)" style="background:none;color:#6b7280;font-size:15px;font-weight:600;padding:14px 28px;border-radius:8px 8px 0 0;transition:.2s;white-space:nowrap;">⚙️ Especificaciones técnicas</button>
            </div>

            <div class="tab-content active" id="tab-desc">
                ${p.desc ? `<h3 style="margin-bottom:12px;color:#1a1a1a;font-size:18px;">Sobre este producto</h3><p style="line-height:1.75;font-size:15px;color:#2b2b2b;">${escapeHtml(p.desc)}</p>` : ""}
            </div>
            <div class="tab-content" id="tab-specs">
                ${p.specs && p.specs.length ? `
                    <table style="width:100%;border-collapse:collapse;font-size:15px;">
                        ${p.specs.map(([k,v]) => `<tr style="border-bottom:1px solid #e5e7eb;"><td style="padding:12px 16px;background:#fafafa;width:35%;font-weight:600;color:#6b7280;">${escapeHtml(k)}</td><td style="padding:12px 16px;font-weight:700;">${escapeHtml(v)}</td></tr>`).join("")}
                    </table>
                ` : ""}
            </div>
        </section>
    </div>`;

    // Render related products
    if (p.related && p.related.length) {
        const relatedItems = p.related.map(id => getProduct(id)).filter(Boolean).slice(0,4);
        document.getElementById("relatedGrid").innerHTML = relatedItems.map(rp => `
            <article class="card" onclick="showDetail(${rp.id})">
                <span class="badge-cat">${escapeHtml(rp.category)}</span>
                <img src="${rp.img}" alt="${escapeHtml(rp.name)}" loading="lazy">
                <h3>${escapeHtml(rp.name)}</h3>
                <span style="font-size:20px;font-weight:800;color:#cc0000;margin-bottom:14px;letter-spacing:-.5px;display:block;">${fmtGs(rp.price)}</span>
            </article>`).join("");
    }

    window.scrollTo({top:0,behavior:"smooth"});
}

function changeMainImage(src) { document.getElementById("mainImg").src = src; document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active")); event?.target?.closest?.(".thumb")?.classList.add("active"); }
function switchTab(tabId, btnEl) { document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active")); document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active")); btnEl.classList.add("active"); const el = document.getElementById(`tab-${tabId}`); if(el)el.classList.add("active"); }
function changeDetailQty(delta) { let el=document.getElementById("detailQtyVal"); if(!el)return; let v=parseInt(el.textContent)+delta; if(v<1)v=1; el.textContent=v; }

// WhatsApp link
let currentWaProductId = null;
function updateWaLink(id) {
    const p = getProduct(id); if (!p) return true;
    let qtyEl = document.getElementById("detailQtyVal");
    let qty = qtyEl ? parseInt(qtyEl.textContent)||1 : 1;
    let msg = `¡Hola! 👋 Me interesa el producto:\n\n`;
    msg += `📦 ${p.name}\n💰 Precio: ${fmtGs(p.price)}\n`;
    if (qty > 1) msg += `Cantidad: ${qty}\n`;
    msg += `\n¿Tienen disponibilidad? ¿Hacen envíos a todo Paraguay? 🙏`;
    document.getElementById("waProductBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    return true;
}

// ====== RENDER PRODUCTOS ======
function renderFilters() {
    const cats = ["Todos", ...new Set(PRODUCTS.map(p => p.category))];
    document.getElementById("filters").innerHTML = cats.map(c => `<button class="chip ${c===activeCategory?"active":""}" onclick="setCategory('${c}')">${c}</button>`).join("");
}

function setCategory(cat) { activeCategory = cat; renderFilters(); renderProducts(); }

function getVisible() {
    return PRODUCTS.filter(p => (activeCategory==="Todos" || p.category===activeCategory) && (!searchTerm || p.name.toLowerCase().includes(searchTerm)));
}

function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);}

function renderProducts() {
    const grid = document.getElementById("productGrid");
    const items = getVisible();
    if (!items.length) { grid.innerHTML = `<div class="empty-state"><span>🔍</span>No encontramos productos con esos criterios.<br>Probá con otra búsqueda.</div>`; return; }
    grid.innerHTML = items.map(p => `
        <article class="card" onclick="showDetail(${p.id})">
            <span class="badge-cat">${escapeHtml(p.category)}</span>
            <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
            <h3>${escapeHtml(p.name)}</h3>
            <span class="price">${fmtGs(p.price)}</span>
            <button class="btn-add" onclick="addToCart(${p.id})">AÑADIR AL CARRITO</button>
        </article>`).join("");
}

// ====== CARRITO ======
let currentWaProductId = null;
function addToCart(id, qtyOverride) {
    let qty = qtyOverride || 1;
    // Si estamos en página de detalle, leer cantidad del selector
    if (document.getElementById("detailPage").style.display !== "none") {
        const qtyEl = document.getElementById("detailQtyVal");
        if (qtyEl) qty = parseInt(qtyEl.textContent)||1;
    }
    let it = cart.find(i=>i.id===id);
    if (it) it.qty += qty; else cart.push({id, qty});
    updateCart();
    const p = getProduct(id);
    showToast(`✅ ${qty}x ${p?p.name.substring(0,25)+"…":""} añadido al carrito`);
}
function changeQty(id,d){const it=cart.find(i=>i.id===id);if(!it)return;it.qty+=d;if(it.qty<=0)cart=cart.filter(i=>i.id!==id);updateCart();}
function removeItem(id){cart=cart.filter(i=>i.id!==id);updateCart();}
function cartTotal(){return cart.reduce((s,i)=>s+getProduct(i.id).price*i.qty,0);}
function cartCount(){return cart.reduce((n,i)=>n+i.qty,0);}

function updateCart() {
    document.getElementById("cartCount").textContent = cartCount();
    const body = document.getElementById("cartBody");
    if (!cart.length) { body.innerHTML = `<div class="cart-empty"><span>🛒</span>Tu carrito está vacío.<br>Agregá productos para empezar.</div>`; }
    else {
        body.innerHTML = cart.map(i => { const p=getProduct(i.id); return `
            <div class="cart-item">
                <img src="${p.img}" alt="">
                <div class="ci-info"><div class="ci-name">${escapeHtml(p.name)}</div><div class="ci-price">${fmtGs(p.price*i.qty)}</div></div>
                <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
                    <button class="remove-item" onclick="removeItem(${p.id})" aria-label="Quitar">×</button>
                    <div class="qty-controls"><button class="qty-btn" onclick="changeQty(${p.id},-1)">−</button><span class="qty-val">${i.qty}</span><button class="qty-btn" onclick="changeQty(${p.id},1)">+</button></div>
                </div>
            </div>`; }).join("");
    }
    const total = cartTotal();
    document.getElementById("subtotalText").textContent = fmtGs(total);
    document.getElementById("totalText").textContent = fmtGs(total);

    if (cart.length) {
        let msg = "¡Hola Market4.py! 👋 Quiero hacer este pedido:\n\n";
        cart.forEach(i => { const p=getProduct(i.id); msg += `• ${i.qty} x ${p.name}\n   ${fmtGs(p.price*i.qty)}\n`; });
        msg += `\n*Total: ${fmtGs(total)}*\n\n¿Me confirman disponibilidad y envío? 🙏`;
        document.getElementById("checkoutBtn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    } else { document.getElementById("checkoutBtn").href = "#"; }
}

function toggleCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("overlay").classList.toggle("open",open);document.body.style.overflow=open?"hidden":"";}

// ====== BÚSQUEDA EN VIVO ======
document.getElementById("searchInput").addEventListener("input", e => { searchTerm = e.target.value.trim().toLowerCase(); renderProducts(); });
window.addEventListener("keydown", e => { if (e.key === "Escape") toggleCart(false); });

// ====== TOAST ======
let toastTimer;
function showToast(text){const t=document.getElementById("toast");t.textContent=text;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2000);}

// ====== INIT ======
renderFilters(); renderProducts(); updateCart();

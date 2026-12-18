// Genera páginas HTML independientes del blog en blog/<slug>/index.html
// Extrae ARTICLES y PRODUCTS desde index.html (fuente única de verdad),
// replica la unificación del blog del SPA (un post por producto) y emite
// páginas estáticas indexables por buscadores (canonical propio, OG, JSON-LD Article).
// Uso: node tools/gen-blog.js   (ejecutar desde la raíz del repo)
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

function extractArray(name, endMarker) {
    const start = html.indexOf("const " + name + " = [");
    if (start < 0) throw new Error("No se encontró el array " + name);
    const end = html.indexOf(endMarker, start);
    if (end < 0) throw new Error("No se encontró fin del array " + name);
    return html.slice(start, end + endMarker.length);
}

const src = extractArray("PRODUCTS", "];") + "\n" + extractArray("ARTICLES", "];");
const { PRODUCTS, ARTICLES } = new Function(src + "\nreturn { PRODUCTS: PRODUCTS, ARTICLES: ARTICLES };")();

// ---- Replica de unifyBlog(): un post por producto, extras fusionados ----
const ORDER = ['rv-m100','obd2-guia','uso-m100','uso-thinkdiag2','thinkdiag-primer-dia','thinkdiag-2-vale-la-pena','thinkdiag-bidireccional-taller','uso-sm2-j2534','instalar-sm2','ecu-tuning',
    'mb-star','uso-mbstar-c4','ktag-primeros-pasos','ktag-bdm-backup','ktag-immoff-paso-a-paso','kess-como-usar','kess-ksuite-obd2','kess-egr-off','kess-kit','uso-kess-ktag','vocom-2','uso-vocom2',
    'exposicion-sdp3-vci3','usar-sdp3-aula1','usar-sdp3-aula2','falla-ems-8263-adblue','probar-adblue-sdp3','scania-4169-sensor-nox','obd2-camiones','analisis-xcom-sdp3','uso-anillo-inmo','inmovilizadores',
    'comprar-usado','uso-cables-adaptadores','uso-endoscopio','analisis-scania-multi','editor-sops-scania','xcom-falando-ingenieria','xcom-adblue-islado','xcom-perda-potencia','osciloscopio-ds03d12','pd60-banco-pruebas','qdb3a-probador-bobinas','probador-bobinas-inyectores'];
const TEASER_JOIN = ' Incluye además: ';
const byProd = {};
ARTICLES.forEach(a => { (byProd[a.prodId] = byProd[a.prodId] || []).push(a); });
const merged = [];
Object.keys(byProd).map(Number).sort((x, y) => x - y).forEach(pid => {
    const arts = byProd[pid].slice().sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
    if (arts.length === 1) { merged.push(arts[0]); return; }
    const main = arts[0];
    const m = Object.assign({}, main);
    m.tag = 'Análisis';
    m.body = main.body.slice();
    arts.slice(1).forEach(ex => {
        m.body.push({ h: '📚 ' + ex.title, p: ex.teaser });
        ex.body.forEach(s => m.body.push(s));
    });
    m.teaser = main.teaser + TEASER_JOIN + arts.slice(1).map(e => e.title).join(' · ');
    merged.push(m);
});

// ---- Helpers ----
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const absUrl = u => /^(https?:)?\/\//.test(u) ? u : "https://market4py.com/" + u.replace(/^\//, "");
const fmtGs = n => "Gs " + Math.round(n).toLocaleString("es-PY");
const waHref = title => "https://wa.me/595976588626?text=" + encodeURIComponent("¡Hola Market4.py! Leí el artículo \"" + title + "\" y quiero más información.");

function sectionHtml(sec) {
    let h = "";
    if (sec.h) h += "<h2>" + esc(sec.h) + "</h2>\n";
    if (sec.img) h += '<figure style="margin:18px 0;text-align:center;"><img src="' + esc(absUrl(sec.img)) + '" alt="' + esc(sec.alt || "") + '" style="max-width:100%;border:1px solid #e5e7eb;border-radius:10px;background:#fff;" loading="lazy">' + (sec.alt ? '<figcaption style="font-size:13px;color:#6b7280;margin-top:6px;">' + esc(sec.alt) + '</figcaption>' : '') + '</figure>\n';
    if (sec.p) h += "<p>" + esc(sec.p) + "</p>\n";
    if (sec.ul) h += "<ul>" + sec.ul.map(li => "<li>" + esc(li) + "</li>").join("") + "</ul>\n";
    return h;
}

function buildPage(a, prod) {
    const url = "https://market4py.com/blog/" + a.id + "/";
    const imgAbs = absUrl(a.img);
    const words = a.body.map(s => (s.p || "") + " " + (s.ul || []).join(" ")).join(" ").split(/\s+/).filter(Boolean).length + 200;

    let prodHtml = "";
    if (prod) {
        const landing = fs.existsSync(path.join(ROOT, "p" + prod.id)) ? "https://market4py.com/p" + prod.id + "/" : "https://market4py.com/#producto-" + prod.id;
        prodHtml = `
        <div class="prod-card">
            <img src="${esc(absUrl(prod.img))}" alt="${esc(prod.name)}" loading="lazy">
            <div>
                <div class="prod-tag">Producto del catálogo</div>
                <h3>${esc(prod.name.length > 90 ? prod.name.slice(0, 90) + "…" : prod.name)}</h3>
                <div class="prod-price">${fmtGs(prod.price)}</div>
                <a class="prod-btn" href="${landing}">Ver ficha completa →</a>
            </div>
        </div>`;
    }

    const jsonld = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": a.title,
        "description": a.teaser,
        "image": imgAbs,
        "datePublished": a.date,
        "inLanguage": "es-PY",
        "author": { "@type": "Organization", "name": "Equipo Market4.py", "url": "https://market4py.com/" },
        "publisher": { "@type": "Organization", "name": "Market4.py", "url": "https://market4py.com/", "logo": { "@type": "ImageObject", "url": "https://market4py.com/og-image.png" } },
        "mainEntityOfPage": { "@type": "WebPage", "@id": url },
        "wordCount": words,
        "articleSection": a.tag
    });

    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(a.title)} | Market4.py Blog</title>
    <meta name="description" content="${esc(a.teaser)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Market4.py">
    <meta property="og:title" content="${esc(a.title)}">
    <meta property="og:description" content="${esc(a.teaser)}">
    <meta property="og:image" content="${esc(imgAbs)}">
    <meta property="og:url" content="${url}">
    <meta property="og:locale" content="es_PY">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(a.title)}">
    <meta name="twitter:description" content="${esc(a.teaser)}">
    <meta name="twitter:image" content="${esc(imgAbs)}">
    <script type="application/ld+json">${jsonld}</script>
    <style>
        :root { --negro:#0a0a0a; --texto:#2b2b2b; --texto-suave:#6b7280; --borde:#e5e7eb; --gris-fondo:#f5f6f8; --acento:#ff4d1c; --acento-osc:#c93305; }
        * { box-sizing:border-box; margin:0; padding:0; }
        body { font-family:'Segoe UI',system-ui,-apple-system,sans-serif; background:var(--gris-fondo); color:var(--texto); line-height:1.6; }
        a { text-decoration:none; color:inherit; }
        .top-bar { background:var(--negro); color:#fff; padding:8px 16px; font-size:13.5px; text-align:center; }
        .top-bar a { color:#fff; font-weight:700; }
        .container { max-width:900px; margin:auto; padding:24px 16px 40px; }
        .crumbs { font-size:14px; color:var(--texto-suave); margin-bottom:18px; }
        .crumbs a { color:var(--acento-osc); font-weight:700; }
        .blog-article { background:#fff; border-radius:12px; padding:34px 38px; box-shadow:0 2px 6px rgba(0,0,0,.05); }
        .bc-tag { display:inline-block; background:rgba(255,77,28,.08); color:var(--acento-osc); font-size:12px; font-weight:700; padding:4px 12px; border-radius:999px; margin-bottom:10px; }
        h1 { font-size:26px; margin-bottom:6px; color:var(--negro); }
        .ba-meta { font-size:13px; color:#9ca3af; margin-bottom:22px; }
        .ba-img { width:100%; max-height:300px; object-fit:contain; background:#fafafa; border-radius:10px; padding:10px; margin-bottom:18px; }
        .blog-article h2 { font-size:19px; margin:26px 0 10px; color:var(--negro); }
        .blog-article p { margin-bottom:14px; }
        .blog-article ul { margin:0 0 14px 22px; }
        .blog-article li { margin-bottom:6px; }
        .prod-card { margin-top:30px; padding:20px; border:2px solid rgba(255,77,28,.35); border-radius:12px; display:flex; gap:18px; align-items:center; flex-wrap:wrap; background:rgba(255,77,28,.05); }
        .prod-card img { width:110px; height:110px; object-fit:contain; background:#fff; border-radius:8px; border:1px solid #eee; }
        .prod-tag { font-size:12px; font-weight:700; color:var(--acento); text-transform:uppercase; letter-spacing:.5px; margin-bottom:4px; }
        .prod-card h3 { font-size:15px; line-height:1.4; margin-bottom:8px; color:#1a1a1a; }
        .prod-price { font-size:19px; font-weight:800; color:var(--acento-osc); margin-bottom:10px; }
        .prod-btn { display:inline-block; background:#0a0a0a; color:#fff !important; font-weight:700; font-size:14px; padding:10px 22px; border-radius:22px; }
        .wa { display:inline-block; margin-top:22px; background:#25d366; color:#04341a !important; font-weight:700; padding:12px 24px; border-radius:24px; font-size:15px; }
        footer { text-align:center; color:var(--texto-suave); font-size:13px; padding:26px 16px; }
        footer a { color:var(--acento-osc); font-weight:700; }
        @media (max-width:700px){ .blog-article{padding:20px 16px;} h1{font-size:22px;} .blog-article h2{font-size:17px;} }
    </style>
</head>
<body>
    <div class="top-bar">Market4.py — Herramientas de diagnóstico automotriz en Paraguay · <a href="https://market4py.com/">Ir a la tienda</a></div>
    <main class="container">
        <nav class="crumbs"><a href="https://market4py.com/">Inicio</a> › <a href="https://market4py.com/#blog">Blog</a> › <strong>${esc(a.title.length > 50 ? a.title.slice(0, 50) + "…" : a.title)}</strong></nav>
        <article class="blog-article">
            <span class="bc-tag">${esc(a.tag)}</span>
            <h1>${esc(a.title)}</h1>
            <div class="ba-meta">📅 ${esc(a.date)} · ✍️ Equipo Market4.py</div>
            <img class="ba-img" src="${esc(imgAbs)}" alt="${esc(a.title)}">
            ${a.body.map(sectionHtml).join("")}
            ${prodHtml}
            <a class="wa" href="${waHref(a.title)}">💬 Consultanos por WhatsApp</a>
        </article>
    </main>
    <footer>© 2026 <strong>Market4.py</strong> — Asunción, Paraguay 🇵🇾 · <a href="https://market4py.com/">Tienda</a> · <a href="https://market4py.com/#blog">Blog</a></footer>
</body>
</html>
`;
}

// ---- Generar ----
let count = 0;
merged.forEach(a => {
    const prod = PRODUCTS.find(p => p.id === a.prodId) || null;
    const dir = path.join(ROOT, "blog", a.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), buildPage(a, prod), "utf8");
    count++;
});
console.log("Generadas " + count + " páginas en blog/");
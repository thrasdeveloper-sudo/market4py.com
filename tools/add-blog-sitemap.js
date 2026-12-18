const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
let x = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const dirs = fs.readdirSync(path.join(ROOT, "blog"));
const entries = dirs.map(d => {
    const h = fs.readFileSync(path.join(ROOT, "blog", d, "index.html"), "utf8");
    const m = h.match(/"datePublished":\s*"(\d{4}-\d{2}-\d{2})"/);
    const date = m ? m[1] : "2026-12-18";
    return "  <url><loc>https://market4py.com/blog/" + d + "/</loc><lastmod>" + date + "</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>";
}).join("\n");
if (x.includes("<loc>https://market4py.com/blog/")) { console.log("Blog ya está en sitemap, nada que hacer"); process.exit(0); }
x = x.replace("</urlset>", entries + "\n</urlset>");
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), x);
console.log("URLs agregadas:", dirs.length);
# Creación y actualización de páginas — Market4.py

> Guía operativa para el agente (y para cualquier colaborador). Sitio estático: SPA principal + landings + blog en páginas HTML independientes.

## Estructura del repo (`C:\dev-workspace\market4py.com`)

```
index.html                 ← SPA principal (catálogo, productos, blog "virtual")
blog/<slug>/index.html     ← posts del blog como páginas HTML independientes (17)
p1/ … p27/                 ← landings de producto/categoría
producto/, categoria-producto/, pagina-de-inicio-principal/, tienda/, diagzone/
tools/gen-blog.js          ← genera blog/<slug>/index.html desde los datos de index.html
tools/add-blog-sitemap.js  ← agrega las URLs del blog a sitemap.xml
sitemap.xml                ← 114 URLs (landings + blog)
llms.txt / llms-full.txt   ← contexto para buscadores IA
google37ed9d5d06a73500.html← verificación GSC — NO BORRAR
robots.txt, CNAME, .nojekyll, ai-data.js
PROYECTO.md                ← (sin trackear) notas del proyecto
```

## Workflow: agregar un artículo de blog

1. Editar `index.html` y agregar el artículo a los datos del blog (mismo formato que los existentes).
2. `node tools/gen-blog.js` → crea `blog/<slug>/index.html` (página HTML independiente, SEO-friendly).
3. `node tools/add-blog-sitemap.js` → agrega la URL al `sitemap.xml`.
4. Actualizar `llms.txt` / `llms-full.txt` si corresponde.
5. Commit + push (ver abajo). Esperar ~10 min y verificar con `curl https://market4py.com/blog/<slug>/`.

## Workflow: nueva landing / página nueva

1. Crear carpeta `pN/` (siguiendo la numeración existente) con su `index.html`, o usar el patrón de `producto/`, `categoria-producto/` según el caso.
2. Agregar la URL al `sitemap.xml` (mismo estilo que las existentes).
3. Si la página debe ser visible desde la SPA, enlazarla desde `index.html`.

## Git / deploy

- Remote: `origin` → `thrasdeveloper-sudo/market4py.com` (cuenta GitHub = `thrasdeveloper-sudo`, **distinta** de la cuenta Gmail usada en Search Console — ver `01-GOOGLE-SEARCH-CONSOLE.md`).
- Push: `git push origin main` (no hay upstream; siempre indicar remote y rama).
- Mensajes: **conventional commits en español** (ej. `feat: agregar artículo del blog X`, `fix: ...`) + trailer:
  `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
- **Nunca `git add .`** — agregar solo los archivos modificados.
- Sin trackear a propósito: `PROYECTO.md`, `editor-lab.html`, `material/`, backups `img/p4*`.
- GitHub Pages: `.nojekyll` presente; CDN tarda ~10 min. Verificar con `curl` antes de dar por publicado.

## SEO (estado actual)

- ✅ Blog migrado a páginas HTML independientes (antes era JS con permalinks `#`).
- ✅ JSON-LD `ItemList` (27 productos, precios PYG) + `twitter:card` en el home.
- ✅ `sitemap.xml` con 114 URLs, enviado a Google Search Console.
- ✅ `llms.txt` / `llms-full.txt` para descubrimiento por IA.
- ✅ Home indexable: prueba en vivo de GSC OK + **solicitud de indexación enviada** (18 dic 2026).
- Pendiente opcional: inspeccionar/solicitar indexación de páginas nuevas y corregir JSON-LD inválido de productos/resesñas (ver `04-SELFTEST-PROYECTO.md`).

## Documentos relacionados

- `01-GOOGLE-SEARCH-CONSOLE.md` — verificación, cuenta Google, sitemap.
- `03-HERRAMIENTAS-Y-CONTEXTO.md` — herramientas del agente y contexto rápido.
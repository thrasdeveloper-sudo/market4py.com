# Herramientas del agente y contexto rápido — Market4.py

> Documento para retomar contexto en cualquier sesión nueva. Leer este + `01` + `02` y listo.

## Contexto del proyecto (30 segundos)

- **Market4.py** (market4py.com): tienda/landing de herramientas de diagnóstico automotor para Paraguay. Precios en Guaraníes (PYG).
- Sitio **100% estático**, un solo archivo `index.html` (SPA) + carpetas `pN/` (landings) + `blog/` (páginas HTML por post). Sin backend, sin build.
- Hosting: **GitHub Pages** (repo `thrasdeveloper-sudo/market4py.com`, rama `main`).
- Idioma de trabajo con el usuario: **español paraguayo**. Siempre responder en español.

## Herramientas que usa el agente para este proyecto

| Tarea | Herramienta |
|-------|-------------|
| Edición de código/páginas | view / edit / create sobre el repo local `C:\dev-workspace\market4py.com` |
| Generación del blog | `node tools/gen-blog.js` y `node tools/add-blog-sitemap.js` (PowerShell) |
| Git | PowerShell: `git add <archivos>`, `git commit`, `git push origin main` |
| Verificación de publicación | `curl https://market4py.com/...` (esperar ~10 min por el CDN de GitHub Pages) |
| GSC / cosas que requieren login de Google | **Computer Use** (`cua`) conduciendo **Microsoft Edge** del usuario — ver detalles en `01-GOOGLE-SEARCH-CONSOLE.md` |
| Búsqueda en GitHub | GitHub MCP server (repo `thrasdeveloper-sudo/market4py.com`) |

## Cuentas (NO mezclar)

- **Search Console:** Gmail de Stefi belen (`xxxstefibelenxxx@gmail.com`) en Edge.
- **GitHub:** usuario `thrasdeveloper-sudo`.

## Reglas del repo (resumen)

- Conventional commits en español + trailer `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`.
- Nunca `git add .`; agregar archivos puntuales.
- No borrar `google37ed9d5d06a73500.html` (verificación GSC).
- Sin trackear: `PROYECTO.md`, `editor-lab.html`, `material/`, `img/p4*`.

## Última actualización de contexto

- 2026-12-18: GSC verificado (archivo HTML) + sitemap enviado a Google. Blog ya migrado a HTML independiente. Documentación de contexto creada en `docs/`.
- 2026-12-18 (tarde): prueba en vivo de GSC exitosa ("La URL está disponible para Google") y **solicitud de indexación de la home enviada a la cola prioritaria**. Pendiente opcional: JSON-LD de productos/resesñas con elementos inválidos.
- 📸 Cada avance importante se registra en `docs/04-SELFTEST-PROYECTO.md` (documento extenso tipo "selfie del proyecto"). Leerlo primero para el estado más reciente.
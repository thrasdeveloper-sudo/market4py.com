# Google Search Console — Market4.py

> Documento de contexto. Fecha del avance: 2026-12-18.
> Estado: ✅ **PROPIEDAD VERIFICADA** y ✅ **SITEMAP ENVIADO**.

## Qué se hizo

| Paso | Método | Resultado |
|------|--------|-----------|
| 1. Alta de la propiedad | "Prefijo de la URL" → `https://market4py.com` | Propiedad creada |
| 2. Verificación | **Archivo HTML** (`google37ed9d5d06a73500.html`) subido a la raíz del repo y publicado por GitHub Pages | "Propiedad verificada automáticamente — Método: Archivo HTML" |
| 3. Sitemap | Sección *Sitemaps*, enviada `sitemap.xml` (114 URLs, incluidos los 17 posts del blog) | "Se ha enviado el sitemap correctamente" |

Dato: al momento de la verificación la propiedad ya mostraba **2 clics desde Búsqueda de Google**.

## Archivos involucrados

- `google37ed9d5d06a73500.html` (raíz del repo, commit `08eba4c`) — contenido:
  `google-site-verification: google37ed9d5d06a73500.html`
- **⚠️ NO ELIMINAR NUNCA** este archivo: Google lo usa para mantener la verificación. Si se borra del repo (y por tanto de GitHub Pages), la verificación se pierde.
- `sitemap.xml` — 114 URLs. Se actualiza junto con el blog (ver `02-CREACION-PAGINAS.md`).

## ⚠️ CUENTAS: cuál es cuál (para no confundirse)

| Servicio | Cuenta / usuario | Dónde se usa |
|----------|------------------|--------------|
| **Google Search Console** | **Stefi belen — `xxxstefibelenxxx@gmail.com`** (sesión activa en Microsoft Edge del PC) | Solo para Search Console. NO usar esta cuenta para GitHub. |
| **GitHub Pages / repo** | **`thrasdeveloper-sudo`** (usuario GitHub, repo `thrasdeveloper-sudo/market4py.com`) | Deploy del sitio en GitHub Pages y git push. Es otra cuenta, distinta al Gmail de arriba. |

Regla simple: **GSC = Gmail de Stefi. GitHub = thrasdeveloper-sudo.** Nunca mezclar.

## Herramientas y cómo me conecto

- **Navegador:** Microsoft Edge del usuario (ventana con windowId `1050320`, sesión iniciada como Stefi belen). Hay una segunda ventana de Edge (`1705820`) — siempre usar la correcta.
- **Método de control:** Computer Use del agente (API `cua`: `getApp`, `getAXState`, `setValue`, `pressKey`, `click`) conduciendo Edge. No hay API pública de Search Console; todo se hace por la interfaz web.
- **Trucos que funcionan (Edge + cua):**
  - Binding fresco en cada llamada: `var e = cua.getApp({windowId: 1050320, app: "MSEdge"});`
  - Navegar: `e.setValue(<idxBarraDireccion>, "<url>")` + `e.pressKey("Return", {elementIndex: <idxBarraDireccion>})`. La barra de dirección tiene ID estable `view_1017`.
  - Los índices del árbol AX cambian entre estados: re-leer con `getAXState` completo antes de cada clic.
  - Descargas de Edge van a una carpeta custom del PC (no `C:\Users\user\Downloads`).
- **URLs útiles de GSC** (siempre CON el parámetro de propiedad):
  - Panel: `https://search.google.com/search-console?resource_id=https%3A%2F%2Fmarket4py.com%2F`
  - Sitemaps: `https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fmarket4py.com%2F`
  - Rendimiento: `https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fmarket4py.com%2F`
  - **Ojo:** sin `resource_id`, GSC redirige a la pantalla `not-verified`.
- **Verificación de publicación:** `curl https://market4py.com/...` desde PowerShell. GitHub Pages (CDN) tarda ~10 min; esperar `Start-Sleep -Seconds 150+` antes de dar por publicado algo.

## Pendientes sugeridos (próximos pasos)

1. Forzar primera indexación de la home con *Inspección de URL* (barra superior de GSC).
2. En 1–2 semanas revisar *Rendimiento* para ver consultas y clics reales.
3. Cada post nuevo del blog → tras el push, opcionalmente inspeccionar su URL nueva en GSC.
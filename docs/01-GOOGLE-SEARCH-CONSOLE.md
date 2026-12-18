# Google Search Console — Market4.py

> Documento de contexto. Fecha del avance: 2026-12-18 (actualizado tras forzar la indexación).
> Estado: ✅ **PROPIEDAD VERIFICADA** · ✅ **SITEMAP ENVIADO** · ✅ **INDEXACIÓN SOLICITADA**.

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

## 2026-12-18 — Primera indexación de la home (hecho ✅)

| Paso | Método | Resultado |
|------|--------|-----------|
| 1. Inspección de URL | `https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Fmarket4py.com%2F` | URL inspeccionada |
| 2. Prueba en vivo ("Probar URL publicada") | Clic en el botón desde la inspección | **"La URL está disponible para Google, pero tiene problemas"** — pasó de "no está en Google" a indexable. Última prueba: 18 dic 2026, 18:05 |
| 3. Solicitar indexación | Clic en "Solicitar indexación" tras la prueba exitosa | ✅ **"Se ha solicitado la indexación — Se ha añadido la URL a una cola de rastreo prioritaria"** |

Notas:
- Rastreo confirmado: Robot de Google para smartphones — rastreo permitido, obtención correcta.
- La URL quedó indexable pero con "problemas" (ver abajo); la indexación puede tardar horas o días.
- Truco de automatización: el clic en "Solicitar indexación" solo respondió después de refrescar la página (F5) y usar el índice AX fresco; el diálogo de confirmación se cierra con Escape.

## ⚠️ Advertencias de datos estructurales detectadas (opcionales, no bloquean indexación)

La inspección reportó problemas menores de datos estructurales (JSON-LD) en la home:

- **Fragmentos de productos:** 94 elementos detectados, algunos no son válidos.
- **Fichas de comerciantes (Merchant listings):** 50 elementos válidos, problemas no críticos.
- **Fragmentos de reseñas:** 20 elementos detectados, algunos no son válidos.

No impiden que Google indexe la página, pero arreglarlos puede mejorar las "mejoras" (rich results) en los resultados de búsqueda. Para depurar: `https://search.google.com/search-console/inspect/r/product?resource_id=https%3A%2F%2Fmarket4py.com%2F` y la herramienta oficial https://validator.schema.org/

## Pendientes sugeridos (próximos pasos)

1. ~~Forzar primera indexación de la home~~ ✅ Hecho (solicitud enviada a la cola prioritaria de rastreo).
2. En 1–2 semanas revisar *Rendimiento* para ver consultas y clics reales.
3. Cada post nuevo del blog → tras el push, opcionalmente inspeccionar su URL nueva en GSC y solicitar indexación.
4. (Opcional) Corregir los JSON-LD inválidos de productos/resesñas para conseguir rich results.
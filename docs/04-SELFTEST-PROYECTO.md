# 04 — Selftest / Selfie del Proyecto — Market4.py

> 📸 **Documento de auto-diagnóstico extenso.** Cada vez que se completa un avance importante, el agente agrega una entrada nueva (la más nueva ARRIBA). Sirve como "selfie" del proyecto: estado real, verificado, de todo lo que importa.
>
> Última selfie: **2026-12-23 21:05 (PY)** — ver entrada más nueva abajo.

---

## Regla de actualización (para el agente)

Cuando se concrete un avance importante (nuevo producto, post del blog, cambio de SEO, verificación de Google, deploy, etc.):

1. Agregar una entrada `## 📸 Selfie — AAAA-MM-DD HH:MM` al **inicio** de la sección "Historial de selftests".
2. Completar el checklist de esa entrada (estructura, contenido, SEO, publicación, Google, cuentas).
3. Verificar con `curl` que lo publicado está live ANTES de dar el avance por cerrado.
4. Si el avance toca un documento hermano (`01`, `02`, `03`), actualizarlo en la misma tanda.

---

# Historial de selftests

## 📸 Selfie — 2026-12-23 21:05 (PY) · "Ícono de Google: planeta genérico reemplazado por el logo (favicon.ico)" ✅

### Qué se concretó
- En los resultados de Google la URL mostraba el ícono genérico de **planeta** en vez del logo. Diagnóstico: `/favicon.ico` daba **404** (Google pide ese archivo por defecto); `favicon.png` (que ya es el logo Market4.py) estaba bien, pero no alcanza para el ícono de búsqueda.
- Generado `favicon.ico` (16/32/48/64 px) y `apple-touch-icon.png` (180 px) a partir del logo oficial con Pillow.
- Referencias `<link rel="icon" href="/favicon.ico">` y `<link rel="apple-touch-icon">` agregadas en `index.html` y en `tienda/pagina-inicio-principal/index.html`. Commit `e70ae48`.

### Estado verificado (selftest)

| Ítem | Estado | Detalle |
|------|--------|---------|
| `/favicon.ico` live | ✅ 200 | 9.393 bytes, idéntico al local |
| `/apple-touch-icon.png` live | ✅ 200 | 180 px |
| Links en páginas | ✅ | Home y landing de la tienda con las referencias nuevas |
| Verificación de Google | ✅ | `google37ed9d5d06a73500.html` intacto |

### Lecciones
- Para el ícono en resultados de Google hace falta `/favicon.ico` en la raíz, además del `<link rel="icon">` con PNG.
- El ícono en Google tarda en actualizarse (días/semanas); Google re-cata el favicon con el rastreo normal.

---

## 📸 Selfie — 2026-12-23 20:55 (PY) · "Landing /tienda/pagina-inicio-principal/ unificada con la identidad del sitio" ✅

### Qué se concretó
- La usuaria pidió que la nueva landing **no se viera distinta** al resto del sitio: mismos colores, tipografía, logo y footer. La versión inicial había quedado con tema oscuro propio.
- Reescrita la landing con la identidad oficial de la SPA: mismas variables `:root` (fondo `#f5f6f8`, acento racing `#ff4d1c`, Segoe UI), top-bar negro, header blanco con el **logo oficial** (`logo_market4.png`), tarjetas de producto idénticas a la grilla principal (blanco, radio 12, hover elevado, precio `--acento-osc`, chips de categoría) y el **footer oficial** (`site-footer` negro, 3 columnas, botón WhatsApp).
- Commit `4606c91` pusheado; verificado en vivo con curl + screenshot local: logo carga (2289 px), estilos y footer presentes en la versión publicada.

### Estado verificado (selftest)

| Ítem | Estado | Detalle |
|------|--------|---------|
| Identidad visual | ✅ | Mismos colores/fuentes/logo que la home |
| Logo | ✅ Carga | `https://market4py.com/logo_market4.png` |
| JSON-LD + canonical | ✅ Intactos | No se tocaron los datos SEO |
| Publicación | ✅ Live | curl confirma estilos nuevos en la URL pública |

### Lecciones
- Toda página nueva del sitio debe partir del CSS/identidad de la SPA (top-bar + header con logo + tarjetas blancas + footer negro), no de un tema propio.

---

## 📸 Selfie — 2026-12-23 20:35 (PY) · "Indexación solicitada en GSC para /tienda/pagina-inicio-principal/" ✅

### Qué se concretó
- Inspección de URLs de GSC (cuenta Stefi belen, Edge del PC) sobre la nueva landing `https://market4py.com/tienda/pagina-inicio-principal/` → GSC confirmó que la página **responde 200 y se puede indexar** (prueba en vivo OK) pero aún no estaba en el índice de Google ("Google no reconoce esta URL", esperado: página creada el mismo día).
- **"Solicitar indexación" enviada con éxito** → confirmación oficial de Google: *"Se ha añadido la URL a una cola de rastreo prioritaria. El hecho de enviar una página varias veces no implicará ningún cambio en su posición dentro de la cola ni en su prioridad."*
- Todo el flujo se hizo desde la UI de GSC vía automatización del navegador (Edge, cuenta Stefi — cuentas no mezcladas con GitHub).

### Estado verificado (selftest)

| Ítem | Estado | Detalle |
|------|--------|---------|
| Prueba en vivo GSC | ✅ OK | La URL publicada responde y se puede indexar |
| Solicitud de indexación | ✅ Enviada | Cola de rastreo prioritaria, 20:33 PY |
| Sitemap con la URL | ✅ (previo) | `sitemap.xml` en vivo incluye la URL (115) |
| google37ed9d5d06a73500.html | ✅ Intacto | No se tocó |

### Lecciones
- En la UI actual de GSC, el campo de inspección es el combobox "Inspeccionar cualquier URL en <propiedad>": click → setValue con la URL → Enter; la prueba en vivo corre sola (~15 s) y luego aparece "Solicitar indexación".
- "Solicitar indexación" funciona directo en esta sesión sin necesidad de F5; el diálogo de confirmación se cierra con el botón "Cerrar".
- La página NO se indexa de inmediato: esperar días/semanas; re-verificar en GSC o con `site:market4py.com/tienda/pagina-inicio-principal` en Google.

---

## 📸 Selfie — 2026-12-23 20:20 (PY) · "URL fantasma de Google aprovechada: landing real en /tienda/pagina-inicio-principal/" ✅

### Qué se concretó
- Google mostraba `https://market4py.com/tienda/pagina-inicio-principal/` como **404**. Diagnóstico: la URL **nunca existió** en el repo ni en el historial de git, no está enlazada ni en el sitemap (la descubrió Google por fuera).
- Decisión (pedido de la usuaria): **aprovechar la URL** en vez de dejar el 404. Creada `tienda/pagina-inicio-principal/index.html` como landing estática indexable con el catálogo completo (27 productos: imagen, nombre, precio PYG, categoría, enlaces a ficha SPA y página `pN/`).
- SEO de la nueva página: canonical propio, `og:*`, `twitter:card`, JSON-LD `BreadcrumbList` + `ItemList` (27 ítems) — validado con parser JSON.
- `sitemap.xml`: agregada la URL (prioridad 0.9, weekly) → 115 URLs. `llms.txt`: agregada referencia al catálogo estático. Footer de la SPA: enlace visible "Página de inicio de la tienda".

### Estado verificado (selftest)

| Ítem | Estado | Detalle |
|------|--------|---------|
| URLs reales del sitio | ✅ | `/tienda/` y `/pagina-de-inicio-principal/` son redirecciones `noindex` a la home (intencional) |
| `/producto/` | ℹ️ 404 esperado | No tiene `index.html` propio; las páginas `producto/<slug>/` sí existen |
| Nueva landing | ✅ Creada | `tienda/pagina-inicio-principal/index.html` — HTML estático (no depende de JS) |
| JSON-LD | ✅ Válido | BreadcrumbList + ItemList con 27 productos |
| Sitemap | ✅ Actualizado | 115 URLs, XML válido |
| google37ed9d5d06a73500.html | ✅ Intacto | Raíz del repo, no se tocó |

### Lecciones
- No agregar al sitemap páginas `noindex` ni de redirección (`tienda/`, `pagina-de-inicio-principal/`, `producto/pagina-de-inicio/`, `categoria-producto/*`, `diagzone/`) — todas canonicalizan a la home a propósito.
- Cuando Google muestra un 404 con tráfico/backlinks, conviene materializar la URL con contenido real en vez de solo ignorarla.

### Verificación de publicación (curl, 20:27 PY)
- ✅ `https://market4py.com/tienda/pagina-inicio-principal/` → **200**, título y canonical correctos, 27 productos en el HTML.
- ✅ `sitemap.xml` en vivo incluye la nueva URL (115 URLs).
- ⏳ Pendiente manual (GSC, cuenta Stefi/Edge): inspeccionar la URL y solicitar indexación ahora que responde 200.

---

## 📸 Selfie — 2026-12-18 18:09 (PY) · "Primera indexación solicitada" ✅

### Qué se concretó
- **Prueba en vivo de GSC** ("Probar URL publicada") sobre `https://market4py.com/` → resultado: **"La URL está disponible para Google, pero tiene problemas"** (antes: "La URL no está en Google"). Última prueba: 18 dic 2026, 18:05.
- **Solicitud de indexación enviada** a Google → confirmación oficial: *"Se ha añadido la URL a una cola de rastreo prioritaria"*.
- Doc `01-GOOGLE-SEARCH-CONSOLE.md` actualizado con todo el avance; commit `fcd561e` pusheado a `main`.

### Estado verificado (selftest)

| Ítem | Estado | Detalle |
|------|--------|---------|
| Propiedad GSC | ✅ Verificada | Método archivo HTML; propiedad `https://market4py.com/` |
| Cuenta Google (GSC) | ✅ Correcta | Stefi belen — `xxxstefibelenxxx@gmail.com` en Edge (ventana `1050320`) |
| Sitemap | ✅ Enviado | `sitemap.xml`, 114 URLs, aceptado por GSC |
| Rastreo de la home | ✅ OK | Robot de Google para smartphones: rastreo permitido, obtención correcta |
| Indexabilidad de la home | ✅ Disponible | "La página se puede indexar" (con problemas menores de mejoras) |
| Solicitud de indexación | ✅ Enviada | Cola de rastreo prioritaria de Google |
| Aparición en búsqueda | ⏳ Pendiente | Puede tardar horas o días; verificar en 1–2 semanas |
| Repo / deploy | ✅ Sincronizado | `main` en `fcd561e`, push exitoso a `thrasdeveloper-sudo/market4py.com` |
| Archivos críticos | ✅ Intactos | `google37ed9d5d06a73500.html` presente en raíz (NUNCA borrar) |

### ⚠️ Hallazgos (no bloqueantes) — datos estructurales
La inspección de GSC detectó en la home:
- **Fragmentos de productos:** 94 elementos, algunos no válidos.
- **Fragmentos de reseñas:** 20 elementos, algunos no válidos.
- **Fichas de comerciantes:** 50 elementos válidos, problemas no críticos.

No impiden la indexación. Arreglarlos desbloquearía *rich results* (estrellas, precios en el buscador). Detalle y enlaces de depuración en `01-GOOGLE-SEARCH-CONSOLE.md`.

### Lecciones técnicas (Computer Use + GSC)
- El clic en "Solicitar indexación" de GSC solo respondió tras refrescar con F5 y usar el índice AX **fresco** (el árbol AX cambia tras cada acción).
- El diálogo de confirmación se cierra con `Escape`.
- `getAXState()` devuelve un string formateado; no acepta opciones. Sin capturas de pantalla en esta ventana de Edge → clics solo por índice AX.

---

## 📸 Selfie — 2026-12-18 (mañana) · "GSC verificado + sitemap + docs de contexto" ✅

### Qué se concretó
- Archivo de verificación `google37ed9d5d06a73500.html` publicado (commit `08eba4c`).
- Propiedad verificada en Google Search Console y **sitemap enviado** (114 URLs).
- Blog migrado a **17 páginas HTML independientes** (`blog/<slug>/index.html`) — commit `18236a9`.
- SEO del home mejorado: JSON-LD `ItemList` (27 productos) + `twitter:card` — commit `39c5b29`.
- Docs de contexto creados en `docs/` (01, 02, 03) + skill global `market4py-pages` — commit `9ea49d5`.

### Estado verificado

| Ítem | Estado | Detalle |
|------|--------|---------|
| Blog SEO | ✅ | 17 posts como HTML independiente, en `sitemap.xml` |
| Catálogo | ✅ | 27 productos (`p1/`…`p27/`), precios en PYG |
| Datos estructurales home | ✅ con avisos | JSON-LD ItemList + Product; ver hallazgos del selftest siguiente |
| GSC | ✅ | Verificado + sitemap aceptado; en ese momento: 2 clics desde Google |
| Deploy | ✅ | Todo pusheado a `main` y live en market4py.com |
| Documentación | ✅ | `docs/01`, `docs/02`, `docs/03` + skill `market4py-pages` |

---

# Estado general del proyecto (resumen vivo)

*(Actualizado en cada selfie. Última: 2026-12-23 20:20 PY)*

| Área | Estado |
|------|--------|
| Sitio | market4py.com live en GitHub Pages (repo `thrasdeveloper-sudo/market4py.com`, rama `main`) |
| Arquitectura | 100% estático: SPA `index.html` + 27 landings `pN/` + 17 posts `blog/<slug>/`. Sin backend ni build |
| Catálogo | 27 productos de diagnóstico automotor, precios en Guaraníes |
| SEO | Blog HTML independiente, sitemap 115 URLs, JSON-LD, `llms.txt`, home con indexación solicitada, landing `tienda/pagina-inicio-principal/` |
| Google Search Console | Verificado (cuenta Gmail de Stefi), sitemap enviado, indexación de la home en cola prioritaria |
| Pendientes activos | 1) Esperar indexación/aparición en Google. 2) (Opcional) corregir JSON-LD de productos/resesñas. 3) (Opcional) inspeccionar URLs nuevas del blog en GSC |
| Cuentas | GSC = Gmail Stefi (Edge) · GitHub = `thrasdeveloper-sudo`. NUNCA mezclar |

# Documentos relacionados
- `01-GOOGLE-SEARCH-CONSOLE.md` — verificación, cuenta, sitemap, indexación, hallazgos de datos estructurales.
- `02-CREACION-PAGINAS.md` — workflow de páginas/blog + git/deploy.
- `03-HERRAMIENTAS-Y-CONTEXTO.md` — contexto rápido y herramientas del agente.
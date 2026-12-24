# 📋 Pendientes — Market4.py

> Documento de tareas pendientes. Última actualización: 2026-12-23 21:46 (hora local).
> Contexto: el problema de GSC "La URL está en Google, pero tiene problemas" (home)
> quedó resuelto en la fuente y verificado con la Prueba de resultados enriquecidos
> (Product snippets 50/50, Reviews 20/20, Articles 44/44 — crawl en vivo del 2026-12-23).

## 🔴 Prioridad alta

- [ ] **Confirmar que GSC cambió el estado de la home** (`https://market4py.com/`).
      El estado "tiene problemas" se refresca con el próximo rastreo de Google (días).
      Para acelerar: en Edge con la cuenta de Stefi abierta → Search Console →
      Inspección de URL → `https://market4py.com/` → **Solicitar indexación**.
      Opcional: reenviar `sitemap.xml` desde el reporte de Sitemaps de GSC.
- [ ] **Vigilar el reporte de enriquecimientos en GSC** en los próximos días:
      debería quedar sin errores (los 44 productos inválidos ya están corregidos,
      commits `2e4daba`, `19d7fee`, `72e0917`).

## 🟡 Prioridad media

- [ ] **Página `404.html` personalizada** en la raíz (hoy GitHub Pages muestra su
      404 genérico). Seguir el estilo/paleta/typography/logo del sitio (no rediseñar).
- [ ] **Comprimir imágenes sociales restantes** (siguen pesadas, no afectan el
      rastreo pero sí la velocidad de compartido):
  - [ ] `og-*.png` que quedaron pesados (los de p14/18/21/22 ya se optimizaron)
  - [ ] `logo_market4.png`

## 🟢 Informativo (decidido NO hacer por ahora)

- [ ] **"Carousels: 2 inválidos"** en la Prueba de resultados enriquecidos = los dos
      bloques `ItemList` (catálogo en `index.html` + `AI_SCHEMA_PRODUCTS` en
      `ai-data.js`). Google ya no muestra carruseles de esa categoría; GSC no lo
      reporta como error y no afecta los Product snippets. **Decisión: dejar como
      está.** Revisar solo si Google reactiva ese formato.

## 🧹 Limpieza local (no tocar sin confirmar)

- Archivos a propósito SIN trackear en git: `PROYECTO.md`, `editor-lab.html`,
  `material/`, `img/p4/r1-r6.jpg`, `img/p4/01.jpg.bak`.
- **NO borrar** `google37ed9d5d06a73500.html` (verificación de GSC en la raíz).

---
_Referencias: `docs/04-SELFTEST-PROYECTO.md` (historial), `docs/01-GOOGLE-SEARCH-CONSOLE.md` (GSC)._
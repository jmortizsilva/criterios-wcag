# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## 2025-11-12

### Fixed
- Corregido el contador estático en `index.html` (86 -> 87) para coincidir con los datos reales contenidos en `js/data.js`.

### Changed
- Añadido un fallback en `js/app.js` que actualiza dinámicamente el elemento `.results-count` durante la inicialización. Esto evita inconsistencias entre el HTML estático y los datos cargados.
- Mejorada la función `highlightSearchMatch` en `js/search.js` para resaltar coincidencias ignorando diacríticos sin desalinear índices (mejora para búsquedas con acentos).

### Notes
- Se recomienda utilizar siempre el contador dinámico en tiempo de ejecución y evitar mantener valores estáticos en el HTML que puedan quedar desactualizados.
- Considerar añadir tests automáticos que verifiquen la correspondencia entre `js/data.js` y el contador mostrado.

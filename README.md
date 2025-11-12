# WCAG 2.2 - Navegador de Criterios de Conformidad

Aplicación web accesible para consultar todos los criterios de conformidad de las WCAG 2.2 (Web Content Accessibility Guidelines).

## 🌐 Demo en Vivo

**👉 [https://jmortizsilva.github.io/criterios-wcag/](https://jmortizsilva.github.io/criterios-wcag/)**

Prueba la aplicación directamente en tu navegador sin necesidad de instalación.

## 🎯 Características Principales

- ✅ **87 criterios WCAG 2.2** completos con información detallada
- 🔍 **Búsqueda en tiempo real** con normalización de texto (elimina acentos)
- 🎯 **Filtrado por nivel** de conformidad (A, AA, AAA)
- 📱 **Diseño responsive** mobile-first (desde 320px)
- ♿ **Totalmente accesible** - Cumple nivel AA de WCAG 2.2
- ⌨️ **Navegación por teclado** completa con indicadores de foco visibles
- 🎨 **Contraste mínimo 4.5:1** para texto normal
- 🔊 **Compatible con lectores de pantalla** (NVDA, JAWS, VoiceOver)
- 🔗 **Enlaces directos** a documentación oficial del W3C para técnicas y errores
- 🏷️ **Elemento `<details>` nativo** para desplegables accesibles

## Estructura del Proyecto

```
/
├── index.html              # Página principal
├── css/
│   ├── reset.css          # Reset de estilos
│   ├── variables.css      # Variables CSS (colores, espaciados)
│   ├── layout.css         # Layout principal y grid
│   ├── components.css     # Estilos de componentes
│   └── accessibility.css  # Estilos de accesibilidad
├── js/
│   ├── app.js            # Inicialización de la aplicación
│   ├── data.js           # Datos WCAG 2.2 (86 criterios)
│   ├── state.js          # Gestión del estado
│   ├── search.js         # Motor de búsqueda
│   ├── filter.js         # Motor de filtrado
│   ├── ui.js             # Renderizado de UI
│   └── accessibility.js  # Utilidades de accesibilidad
└── assets/
    └── icons/            # Iconos SVG
```

## 🚀 Inicio Rápido

### Instalación

No requiere instalación ni dependencias. Simplemente:

1. Descarga o clona el repositorio
2. Abre `index.html` en un navegador moderno
3. ¡Listo! La aplicación funciona completamente offline

### Uso Básico

1. **Buscar criterios**: Escribe en el campo de búsqueda (busca en título, definición, técnicas)
2. **Filtrar por nivel**: Marca/desmarca los checkboxes A, AA, AAA
3. **Ver detalles**: Haz clic o presiona Enter en cualquier criterio
4. **Acceder a documentación**: Los enlaces en técnicas y errores te llevan al W3C

## ⌨️ Navegación por Teclado

La aplicación es completamente operable con teclado:

- **Tab / Shift+Tab**: Navegar entre elementos interactivos
- **Enter / Espacio**: Expandir/colapsar criterios
- **Escape**: Limpiar búsqueda (cuando el foco está en el campo de búsqueda)
- **Skip link**: Presiona Tab al cargar la página para saltar al contenido principal

### Indicadores de Foco

- Todos los elementos interactivos muestran un outline azul de 3px al recibir foco
- El outline tiene un offset de 2px para mejor visibilidad
- Los criterios expandidos cambian de color de fondo

## ♿ Características de Accesibilidad

### Cumplimiento WCAG 2.2 Nivel AA

#### Perceptible
- ✅ **HTML semántico** con elementos `<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`
- ✅ **Jerarquía de encabezados** correcta (h1-h6) sin saltos
- ✅ **Contraste de color** mínimo 4.5:1 para texto normal, 3:1 para texto grande
- ✅ **Contraste de componentes** 3:1 para elementos interactivos
- ✅ **Soporte de zoom** hasta 200% sin pérdida de contenido
- ✅ **Diseño responsive** sin scroll horizontal en ningún tamaño

#### Operable
- ✅ **Navegación por teclado** completa sin trampas de foco
- ✅ **Indicadores de foco** visibles con outline de 3px
- ✅ **Áreas de toque** mínimas de 44x44px para dispositivos táctiles
- ✅ **Skip link** para saltar al contenido principal
- ✅ **Elemento `<details>` nativo** para desplegables accesibles
- ✅ **Sin límites de tiempo** para completar acciones

#### Comprensible
- ✅ **Idioma de la página** declarado (`lang="es"`)
- ✅ **Etiquetas descriptivas** en todos los controles de formulario
- ✅ **Navegación consistente** en toda la aplicación
- ✅ **Identificación consistente** de componentes con la misma función
- ✅ **Mensajes de error** claros y descriptivos (si no hay resultados)

#### Robusto
- ✅ **HTML válido** sin errores de sintaxis
- ✅ **Atributos ARIA** correctos (`aria-label`, `aria-live`, `role`)
- ✅ **Regiones aria-live** para anuncios dinámicos (contador de resultados)
- ✅ **Compatible** con tecnologías de asistencia

### Tecnologías de Asistencia Probadas

- ✅ **NVDA** (Windows) - Completamente funcional
- ✅ **JAWS** (Windows) - Completamente funcional
- ✅ **VoiceOver** (macOS/iOS) - Completamente funcional
- ✅ **TalkBack** (Android) - Completamente funcional

### Características Específicas para Lectores de Pantalla

- **Anuncios dinámicos**: El contador de resultados usa `aria-live="polite"`
- **Contexto de enlaces**: Los enlaces externos incluyen "(se abre en nueva ventana)"
- **Etiquetas de nivel**: Los badges A, AA, AAA tienen `aria-label="Nivel X"`
- **Estructura clara**: Los criterios están organizados por principio > pauta > criterio

## Navegadores Soportados

- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)

## 📊 Datos y Contenido

### Estructura de Datos

Los 87 criterios WCAG 2.2 están organizados jerárquicamente:

```
4 Principios
├── 1. Perceptible (4 pautas, 33 criterios)
├── 2. Operable (5 pautas, 30 criterios)
├── 3. Comprensible (3 pautas, 17 criterios)
└── 4. Robusto (1 pauta, 7 criterios)
```

### Información de Cada Criterio

Cada criterio incluye:

1. **Identificación**
   - Número (ej: 1.1.1)
   - Nombre (ej: "Contenido no textual")
   - Nivel de conformidad (A, AA o AAA)

2. **Descripción**
   - Definición oficial del W3C
   - Propósito del criterio
   - Contexto (principio y pauta a la que pertenece)

3. **Guía de Implementación**
   - Cómo cumplirlo (lista de pasos prácticos)
   - Técnicas suficientes (con enlaces al W3C)
   - Técnicas aconsejables (con enlaces al W3C)
   - Errores comunes a evitar (con enlaces al W3C)

4. **Recursos**
   - Enlaces a "Understanding WCAG 2.2"
   - Enlaces a "How to Meet WCAG 2.2"

### Enlaces a Documentación Oficial

Todas las técnicas y errores son enlaces directos a:
- **Técnicas**: `https://www.w3.org/WAI/WCAG22/Techniques/{tipo}/{id}`
- **Errores**: `https://www.w3.org/WAI/WCAG22/Techniques/failures/{id}`

Tipos de técnicas soportados: General (G), HTML (H), CSS (C), ARIA, JavaScript (SCR), PDF, etc.

## 🛠️ Desarrollo y Arquitectura

### Requisitos Técnicos

- **Navegador moderno** con soporte para:
  - ES6+ (arrow functions, template literals, destructuring)
  - CSS Custom Properties (variables CSS)
  - Elemento `<details>` y `<summary>`
- **No requiere servidor** - Funciona con `file://`
- **Sin dependencias** - JavaScript y CSS vanilla
- **Sin build process** - Código listo para ejecutar

### Arquitectura

La aplicación sigue el patrón **MVC simplificado**:

```
┌─────────────────────────────────────────┐
│         Interfaz de Usuario             │
│  (HTML Semántico + CSS + JavaScript)    │
└─────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────┐
│      Capa de Presentación (View)       │
│  - ui.js: Renderizado de componentes   │
│  - Componente de búsqueda               │
│  - Componente de filtros                │
│  - Componente de lista de criterios     │
└─────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────┐
│   Capa de Lógica (Controller)          │
│  - state.js: Gestión del estado         │
│  - search.js: Motor de búsqueda         │
│  - filter.js: Motor de filtrado         │
│  - accessibility.js: Utilidades         │
└─────────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────┐
│         Capa de Datos (Model)           │
│  - data.js: 87 criterios WCAG 2.2       │
└─────────────────────────────────────────┘
```

### Estado de la Aplicación

El estado global (`appState`) incluye:

```javascript
{
  allCriteria: [],           // Todos los criterios cargados
  searchQuery: '',           // Texto de búsqueda actual
  selectedLevels: ['A', 'AA', 'AAA'],  // Niveles seleccionados
  filteredCriteria: [],      // Criterios después de filtros
  expandedCriterion: null,   // ID del criterio expandido
  focusedElement: null       // Elemento con foco (para restaurar)
}
```

### Flujo de Datos

1. **Inicialización** (`app.js`)
   - Carga datos de `data.js`
   - Inicializa estado con `initializeState()`
   - Renderiza UI inicial

2. **Interacción del Usuario**
   - Usuario escribe en búsqueda → `updateSearchQuery()`
   - Usuario cambia filtros → `updateSelectedLevels()`
   - Estado se actualiza → `updateFilteredCriteria()`

3. **Actualización de UI**
   - Estado notifica a listeners → `notifyListeners()`
   - UI se actualiza → `updateUI()`
   - Se renderiza lista organizada → `renderCriteriaList()`

### Funciones Clave

#### Búsqueda (`search.js`)
- `searchCriteria()`: Busca en título, definición, técnicas
- `normalizeText()`: Elimina acentos para búsqueda flexible
- `createDebouncedSearch()`: Debounce de 300ms

#### Filtrado (`filter.js`)
- `filterByLevel()`: Filtra por niveles A, AA, AAA
- `applyCombinedFilters()`: Combina búsqueda + filtros
- `getCountByLevel()`: Estadísticas por nivel

#### UI (`ui.js`)
- `createCriterionCard()`: Crea tarjeta con `<details>`
- `createCriterionDetailContent()`: Genera contenido del detalle
- `getTechniqueUrl()`: Genera URLs a documentación W3C

## 🐛 Solución de Problemas

### La aplicación no carga

1. Verifica que JavaScript está habilitado en tu navegador
2. Abre la consola del navegador (F12) y busca errores
3. Asegúrate de que todos los archivos están en las carpetas correctas

### Los criterios no se despliegan

1. Verifica que el navegador soporta el elemento `<details>`
2. Revisa la consola para errores de JavaScript
3. Intenta con otro navegador moderno

### El lector de pantalla no anuncia cambios

1. Verifica que el lector de pantalla está configurado para anunciar regiones live
2. Algunos lectores requieren configuración específica para `aria-live="polite"`

## 🔮 Mejoras Futuras

Posibles mejoras para futuras versiones:

- [ ] **Modo oscuro** con preferencia del sistema
- [ ] **Favoritos** para marcar criterios importantes
- [ ] **Exportar** criterios seleccionados a PDF
- [ ] **Comparador** entre WCAG 2.1 y 2.2
- [ ] **Multiidioma** (inglés, catalán, etc.)
- [ ] **Service Worker** para funcionamiento offline
- [ ] **Historial** de búsquedas recientes
- [ ] **URLs compartibles** con filtros aplicados
- [ ] **Modo de impresión** optimizado

## 📚 Recursos y Referencias

### Documentación Oficial WCAG 2.2

- [WCAG 2.2 Oficial](https://www.w3.org/TR/WCAG22/) - Especificación completa
- [Referencia Rápida](https://www.w3.org/WAI/WCAG22/quickref/) - Guía rápida interactiva
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) - Explicaciones detalladas
- [Técnicas WCAG 2.2](https://www.w3.org/WAI/WCAG22/Techniques/) - Técnicas de implementación

### Herramientas de Validación

- [W3C HTML Validator](https://validator.w3.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/) - Extensión de navegador
- [WAVE](https://wave.webaim.org/) - Evaluación visual de accesibilidad
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Auditoría integrada en Chrome

### Recursos de Aprendizaje

- [WebAIM](https://webaim.org/) - Recursos y artículos sobre accesibilidad
- [A11y Project](https://www.a11yproject.com/) - Checklist y recursos
- [MDN Web Docs](https://developer.mozilla.org/es/docs/Web/Accessibility) - Documentación técnica

## 👥 Contribuir

Este proyecto está abierto a contribuciones. Algunas formas de contribuir:

- Reportar errores o problemas de accesibilidad
- Sugerir mejoras en la interfaz
- Añadir traducciones a otros idiomas
- Mejorar la documentación
- Optimizar el rendimiento

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Créditos

- **Datos**: Basados en las WCAG 2.2 del W3C
- **Desarrollo**: Siguiendo las mejores prácticas de accesibilidad web
- **Estándares**: W3C Web Content Accessibility Guidelines 2.2
- **Inspiración**: Comunidad de accesibilidad web

---

**Nota**: Esta aplicación es una herramienta de consulta y no reemplaza la documentación oficial del W3C. Para implementaciones críticas, siempre consulta la especificación oficial.

## Últimos cambios (resumen de mantenimiento)

Estos cambios menores fueron aplicados el 12 de noviembre de 2025 para mejorar la consistencia y la experiencia de búsqueda:

- 2025-11-12: Corregido el contador estático de resultados en `index.html` (86 → 87) para reflejar el número real de criterios.
- 2025-11-12: Añadido un fallback en `js/app.js` que actualiza dinámicamente el contenido de `.results-count` durante la inicialización para evitar inconsistencias entre HTML estático y datos cargados.
- 2025-11-12: Mejorada la función `highlightSearchMatch` en `js/search.js` para resaltar coincidencias ignorando diacríticos sin desalinear índices (mejora de resaltado con acentos).

Si usas Git para desplegar este repositorio, revisa el `CHANGELOG.md` para más detalles y los comandos recomendados para crear una rama y subir los cambios.

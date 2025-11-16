// UI Rendering
// Gestión de la interfaz de usuario y renderizado de componentes

// Referencias a elementos del DOM
let searchInput = null;
let filterCheckboxes = null;
let resultsCount = null;
let criteriaList = null;
let debouncedSearch = null;

/**
 * Inicializa las referencias a elementos del DOM
 */
function initializeDOMReferences() {
  searchInput = document.getElementById('search-input');
  resultsCount = document.querySelector('.results-count');
  criteriaList = document.querySelector('.criteria-list');
  filterCheckboxes = document.querySelectorAll('input[name="level"]');
}

/**
 * Inicializa el componente de búsqueda
 * Conecta el input de búsqueda con el motor de búsqueda usando debounce
 */
function initializeSearchComponent() {
  if (!searchInput) return;
  
  // Crear función de búsqueda con debounce de 300ms
  debouncedSearch = createDebouncedSearch((query) => {
    // Sanitizar y validar el query
    const sanitized = sanitizeSearchQuery(query);
    const validation = validateSearchQuery(sanitized);
    
    if (!validation.valid) {
      console.warn('Query de búsqueda inválido:', validation.message);
      return;
    }
    
    // Actualizar el estado con el nuevo query
    updateSearchQuery(sanitized);
  }, 300);
  
  // Event listener para el input de búsqueda
  searchInput.addEventListener('input', (event) => {
    const query = event.target.value;
    debouncedSearch(query);
  });
  
  // Event listener para limpiar búsqueda con Escape
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      searchInput.value = '';
      updateSearchQuery('');
      searchInput.blur();
    }
  });
}

/**
 * Inicializa el componente de filtros
 * Conecta los checkboxes con el motor de filtrado
 */
function initializeFilterComponent() {
  if (!filterCheckboxes || filterCheckboxes.length === 0) return;
  
  filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      // Obtener niveles seleccionados
      const selectedLevels = Array.from(filterCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
      
      // Actualizar el estado
      updateSelectedLevels(selectedLevels);
    });
  });
}

/**
 * Actualiza el contador de resultados
 * @param {number} count - Número de criterios filtrados
 * @param {number} total - Número total de criterios
 */
function updateResultsCount(count, total) {
  if (!resultsCount) return;
  
  const countText = count === 1 ? 'criterio' : 'criterios';
  resultsCount.innerHTML = `Mostrando <strong>${count}</strong> ${countText}`;
  
  // Anunciar cambio a lectores de pantalla (ya tiene aria-live="polite")
}


/**
 * Renderiza la lista completa de criterios organizados por principio y pauta
 * @param {Array} organizedCriteria - Criterios organizados por principio > pauta
 */
function renderCriteriaList(organizedCriteria) {
  if (!criteriaList) return;
  
  // Si no hay criterios, mostrar mensaje
  if (!organizedCriteria || organizedCriteria.length === 0) {
    renderNoResults();
    return;
  }
  
  // Limpiar lista actual
  criteriaList.innerHTML = '';
  
  // Renderizar cada principio
  organizedCriteria.forEach(principle => {
    const principleSection = createPrincipleSection(principle);
    criteriaList.appendChild(principleSection);
  });
}

/**
 * Crea una sección de principio con sus pautas y criterios
 * @param {Object} principle - Objeto de principio con pautas
 * @returns {HTMLElement} Elemento de sección del principio
 */
function createPrincipleSection(principle) {
  const section = document.createElement('section');
  section.className = 'principle-section';
  section.setAttribute('aria-labelledby', `principle-${principle.id}`);
  
  // Título del principio
  const title = document.createElement('h3');
  title.className = 'principle-title';
  title.id = `principle-${principle.id}`;
  title.textContent = `${principle.number}. ${principle.name}`;
  section.appendChild(title);
  
  // Renderizar cada pauta
  principle.guidelines.forEach(guideline => {
    const guidelineSection = createGuidelineSection(guideline, principle.id);
    section.appendChild(guidelineSection);
  });
  
  return section;
}

/**
 * Crea una sección de pauta con sus criterios
 * @param {Object} guideline - Objeto de pauta con criterios
 * @param {string} principleId - ID del principio padre
 * @returns {HTMLElement} Elemento de sección de la pauta
 */
function createGuidelineSection(guideline, principleId) {
  const section = document.createElement('div');
  section.className = 'guideline-section';
  section.setAttribute('aria-labelledby', `guideline-${guideline.id}`);
  
  // Título de la pauta
  const title = document.createElement('h4');
  title.className = 'guideline-title';
  title.id = `guideline-${guideline.id}`;
  title.textContent = `${guideline.number} ${guideline.name}`;
  section.appendChild(title);
  
  // Renderizar cada criterio
  guideline.criteria.forEach(criterion => {
    const criterionCard = createCriterionCard(criterion);
    section.appendChild(criterionCard);
  });
  
  return section;
}

/**
 * Crea una tarjeta de criterio usando <details> y <summary> (nativo HTML)
 * @param {Object} criterion - Objeto de criterio
 * @returns {HTMLElement} Elemento de tarjeta del criterio
 */
function createCriterionCard(criterion) {
  const article = document.createElement('article');
  article.className = 'criterion-card';
  article.setAttribute('role', 'listitem');
  
  // Usar elemento <details> nativo para accesibilidad
  const details = document.createElement('details');
  details.className = 'criterion-details';
  
  // Elemento <summary> actúa como el botón
  const summary = document.createElement('summary');
  summary.className = 'criterion-button';
  
  // Número del criterio
  const number = document.createElement('span');
  number.className = 'criterion-number';
  number.textContent = criterion.number;
  summary.appendChild(number);
  
  // Título del criterio
  const title = document.createElement('span');
  title.className = 'criterion-title';
  title.textContent = criterion.name;
  summary.appendChild(title);
  
  // Badge de nivel (con aria-label para lectores de pantalla)
  const level = document.createElement('span');
  level.className = `criterion-level level-${criterion.level.toLowerCase()}`;
  level.textContent = criterion.level;
  level.setAttribute('aria-label', `Nivel ${criterion.level}`);
  summary.appendChild(level);
  
  details.appendChild(summary);
  
  // Crear el contenido del detalle
  const detailContent = createCriterionDetailContent(criterion);
  details.appendChild(detailContent);
  
  article.appendChild(details);
  
  return article;
}



/**
 * Crea el contenido del detalle de un criterio
 * @param {Object} criterion - Objeto de criterio
 * @returns {HTMLElement} Elemento con el contenido del detalle
 */
function createCriterionDetailContent(criterion) {
  const detail = document.createElement('div');
  detail.id = `criterion-detail-${criterion.id}`;
  detail.className = 'criterion-detail';
  detail.setAttribute('role', 'region');
  detail.setAttribute('aria-labelledby', `detail-title-${criterion.id}`);
  
  // Header del detalle
  const header = document.createElement('div');
  header.className = 'detail-header';
  
  const title = document.createElement('h5');
  title.id = `detail-title-${criterion.id}`;
  title.className = 'detail-title';
  title.innerHTML = `
    ${criterion.number} ${criterion.name}
    <span class="criterion-level level-${criterion.level.toLowerCase()}">Nivel ${criterion.level}</span>
  `;
  header.appendChild(title);
  
  detail.appendChild(header);
  
  // Contenido del detalle
  const content = document.createElement('div');
  content.className = 'detail-content';
  
  // Definición (NO colapsable - siempre visible)
  content.appendChild(createDetailSection('Definición', criterion.definition, 'text', '', false));
  
  // ¿Qué significa esto? (nueva sección pedagógica - COLAPSABLE)
  if (criterion.queSignifica) {
    content.appendChild(createDetailSection('¿Qué significa esto?', criterion.queSignifica, 'text', 'explanation-section', true));
  }
  
  // Propósito (COLAPSABLE)
  content.appendChild(createDetailSection('Propósito', criterion.purpose, 'text', '', true));
  
  // Cómo cumplirlo (COLAPSABLE)
  if (criterion.howToMeet && criterion.howToMeet.length > 0) {
    content.appendChild(createDetailSection('Cómo cumplirlo', criterion.howToMeet, 'list', '', true));
  }
  
  // Ejemplos de implementación (nueva sección con código - COLAPSABLE)
  if (criterion.ejemplos && criterion.ejemplos.length > 0) {
    content.appendChild(createExamplesSection(criterion.ejemplos));
  }
  
  // Técnicas suficientes (COLAPSABLE)
  if (criterion.sufficientTechniques && criterion.sufficientTechniques.length > 0) {
    const techniques = criterion.sufficientTechniques.map(tech => {
      const url = getTechniqueUrl(tech.id);
      return `<a href="${url}" target="_blank" rel="noopener noreferrer"><strong>${tech.id}:</strong> ${tech.description}<span class="sr-only"> (se abre en nueva ventana)</span></a>`;
    });
    content.appendChild(createDetailSection('Técnicas suficientes', techniques, 'list', '', true));
  }
  
  // Técnicas aconsejables (COLAPSABLE)
  if (criterion.advisoryTechniques && criterion.advisoryTechniques.length > 0) {
    const advisoryTechs = criterion.advisoryTechniques.map(tech => {
      if (typeof tech === 'string') {
        return tech;
      } else {
        const url = getTechniqueUrl(tech.id);
        return `<a href="${url}" target="_blank" rel="noopener noreferrer"><strong>${tech.id}:</strong> ${tech.description}<span class="sr-only"> (se abre en nueva ventana)</span></a>`;
      }
    });
    content.appendChild(createDetailSection('Técnicas aconsejables', advisoryTechs, 'list', '', true));
  }
  
  // Errores comunes (COLAPSABLE)
  if (criterion.failures && criterion.failures.length > 0) {
    const failures = criterion.failures.map(failure => {
      const url = getFailureUrl(failure.id);
      return `<a href="${url}" target="_blank" rel="noopener noreferrer"><strong>${failure.id}:</strong> ${failure.description}<span class="sr-only"> (se abre en nueva ventana)</span></a>`;
    });
    content.appendChild(createDetailSection('Errores comunes', failures, 'list', '', true));
  }
  
  // Recursos - ELIMINADA: redundante ya que todos apuntan a Understanding/HowToMeet
  
  detail.appendChild(content);
  
  // Manejar tecla Escape para cerrar
  detail.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const card = detail.closest('.criterion-card');
      const button = card.querySelector('.criterion-button');
      toggleCriterionDetail(criterion, card, button);
      button.focus();
    }
  });
  
  return detail;
}

/**
 * Crea una sección de detalle
 * @param {string} title - Título de la sección
 * @param {string|Array} content - Contenido (texto o array de items)
 * @param {string} type - Tipo de contenido ('text' o 'list')
 * @param {string} extraClass - Clase CSS adicional opcional
 * @param {boolean} collapsible - Si la sección debe ser colapsable (por defecto true)
 * @returns {HTMLElement} Elemento de sección
 */
function createDetailSection(title, content, type = 'text', extraClass = '', collapsible = true) {
  const section = document.createElement('section');
  section.className = `detail-section ${extraClass}`.trim();
  
  // Si es colapsable, usar <details>
  if (collapsible) {
    const details = document.createElement('details');
    details.className = 'section-details';
    
    const summary = document.createElement('summary');
    summary.className = 'section-summary';
    // Ocultar icono decorativo para lectores de pantalla
    summary.setAttribute('aria-label', title);
    summary.innerHTML = `<span aria-hidden="true"></span>${title}`;
    details.appendChild(summary);
    
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'section-content';
    
    // Añadir encabezado h6 dentro del contenido desplegable
    const heading = document.createElement('h6');
    heading.className = 'section-heading';
    heading.textContent = title;
    contentWrapper.appendChild(heading);
    
    if (type === 'list' && Array.isArray(content)) {
      const list = document.createElement('ul');
      content.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = item;
        list.appendChild(li);
      });
      contentWrapper.appendChild(list);
    } else {
      const p = document.createElement('p');
      // Preservar saltos de línea convirtiendo \n en <br>
      if (typeof content === 'string' && content.includes('\n')) {
        // Sanitizar contenido para evitar inyección HTML pero preservar formato
        const sanitized = content
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .split('\n')
          .map(line => line.trim())
          .filter(line => line.length > 0)
          .join('<br><br>');
        p.innerHTML = sanitized;
      } else {
        p.textContent = content;
      }
      contentWrapper.appendChild(p);
    }
    
    details.appendChild(contentWrapper);
    section.appendChild(details);
  } else {
    // Sección no colapsable (para Definición)
    const heading = document.createElement('h6');
    heading.textContent = title;
    section.appendChild(heading);
    
    if (type === 'list' && Array.isArray(content)) {
      const list = document.createElement('ul');
      content.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = item;
        list.appendChild(li);
      });
      section.appendChild(list);
    } else {
      const p = document.createElement('p');
      p.textContent = content;
      section.appendChild(p);
    }
  }
  
  return section;
}

/**
 * Crea la sección de ejemplos de implementación con código
 * @param {Array} ejemplos - Array de ejemplos con tipo, titulo, codigo y explicacion
 * @returns {HTMLElement} Elemento de sección de ejemplos
 */
function createExamplesSection(ejemplos) {
  const section = document.createElement('section');
  section.className = 'detail-section examples-section';
  
  // Hacer la sección colapsable
  const details = document.createElement('details');
  details.className = 'section-details';
  
  const summary = document.createElement('summary');
  summary.className = 'section-summary';
  // Ocultar icono decorativo para lectores de pantalla
  summary.setAttribute('aria-label', 'Ejemplos de implementación');
  summary.innerHTML = '<span aria-hidden="true"></span>Ejemplos de implementación';
  details.appendChild(summary);
  
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'section-content';
  
  // Añadir encabezado h6 dentro del contenido desplegable
  const heading = document.createElement('h6');
  heading.className = 'section-heading';
  heading.textContent = 'Ejemplos de implementación';
  contentWrapper.appendChild(heading);
  
  const examplesContainer = document.createElement('div');
  examplesContainer.className = 'examples-container';
  
  ejemplos.forEach((ejemplo, index) => {
    const exampleCard = document.createElement('div');
    exampleCard.className = `example-card example-${ejemplo.tipo}`;
    
    // Título del ejemplo con badge de tipo
    const exampleHeader = document.createElement('div');
    exampleHeader.className = 'example-header';
    
    const exampleTitle = document.createElement('h6');
    exampleTitle.className = 'example-title';
    exampleTitle.textContent = ejemplo.titulo;
    exampleHeader.appendChild(exampleTitle);
    
    const typeBadge = document.createElement('span');
    typeBadge.className = `example-badge badge-${ejemplo.tipo}`;
    typeBadge.textContent = ejemplo.tipo === 'incorrecto' ? '✗ Incorrecto' : 
                            ejemplo.tipo === 'correcto' ? '✓ Correcto' : 
                            '💡 Recomendación';
    typeBadge.setAttribute('aria-label', `Ejemplo ${ejemplo.tipo}`);
    exampleHeader.appendChild(typeBadge);
    
    exampleCard.appendChild(exampleHeader);
    
    // Bloque de código
    const codeBlock = document.createElement('div');
    codeBlock.className = 'code-block';
    
    const pre = document.createElement('pre');
    const code = document.createElement('code');
    code.className = 'language-html'; // Clase para syntax highlighting futuro
    code.textContent = ejemplo.codigo;
    pre.appendChild(code);
    codeBlock.appendChild(pre);
    
    // Botón copiar (preparado para funcionalidad futura)
    const copyButton = document.createElement('button');
    copyButton.className = 'copy-button';
    copyButton.textContent = 'Copiar';
    copyButton.setAttribute('aria-label', `Copiar código del ejemplo ${index + 1}`);
    copyButton.onclick = () => copyCodeToClipboard(ejemplo.codigo, copyButton);
    codeBlock.appendChild(copyButton);
    
    exampleCard.appendChild(codeBlock);
    
    // Explicación
    if (ejemplo.explicacion) {
      const explanation = document.createElement('p');
      explanation.className = 'example-explanation';
      explanation.textContent = ejemplo.explicacion;
      exampleCard.appendChild(explanation);
    }
    
    examplesContainer.appendChild(exampleCard);
  });
  
  contentWrapper.appendChild(examplesContainer);
  details.appendChild(contentWrapper);
  section.appendChild(details);
  return section;
}

/**
 * Copia código al portapapeles
 * @param {string} code - Código a copiar
 * @param {HTMLElement} button - Botón que activó la acción
 */
function copyCodeToClipboard(code, button) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code)
      .then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ Copiado';
        button.classList.add('copied');
        setTimeout(() => {
          button.textContent = originalText;
          button.classList.remove('copied');
        }, 2000);
      })
      .catch(err => {
        console.error('Error al copiar:', err);
        button.textContent = '✗ Error';
        setTimeout(() => {
          button.textContent = 'Copiar';
        }, 2000);
      });
  } else {
    // Fallback para navegadores antiguos
    const textArea = document.createElement('textarea');
    textArea.value = code;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      button.textContent = '✓ Copiado';
      setTimeout(() => {
        button.textContent = 'Copiar';
      }, 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
    document.body.removeChild(textArea);
  }
}

/**
 * Renderiza mensaje de "sin resultados"
 */
function renderNoResults() {
  if (!criteriaList) return;
  
  criteriaList.innerHTML = `
    <div class="no-results" role="status">
      <h3>No se encontraron criterios</h3>
      <p>Intenta ajustar los filtros o usar otros términos de búsqueda.</p>
    </div>
  `;
}

/**
 * Actualiza la UI cuando cambia el estado
 * @param {Object} state - Estado actual de la aplicación
 */
function updateUI(state) {
  // Actualizar contador de resultados
  updateResultsCount(state.filteredCriteria.length, state.allCriteria.length);
  
  // Obtener criterios organizados
  const organized = getOrganizedCriteria();
  
  // Renderizar lista de criterios
  renderCriteriaList(organized);
}

/**
 * Genera la URL de una técnica WCAG en la documentación oficial
 * @param {string} techniqueId - ID de la técnica (ej: G94, H37, ARIA6)
 * @returns {string} URL completa de la técnica
 */
function getTechniqueUrl(techniqueId) {
  // Determinar el tipo de técnica por su prefijo
  let type = 'general';
  
  if (techniqueId.startsWith('G')) {
    type = 'general';
  } else if (techniqueId.startsWith('H')) {
    type = 'html';
  } else if (techniqueId.startsWith('C')) {
    type = 'css';
  } else if (techniqueId.startsWith('SCR')) {
    type = 'client-side-script';
  } else if (techniqueId.startsWith('ARIA')) {
    type = 'aria';
  } else if (techniqueId.startsWith('SM')) {
    type = 'smil';
  } else if (techniqueId.startsWith('T')) {
    type = 'text';
  } else if (techniqueId.startsWith('SVR')) {
    type = 'server-side-script';
  } else if (techniqueId.startsWith('PDF')) {
    type = 'pdf';
  } else if (techniqueId.startsWith('FLASH')) {
    type = 'flash';
  } else if (techniqueId.startsWith('SL')) {
    type = 'silverlight';
  }
  
  return `https://www.w3.org/WAI/WCAG22/Techniques/${type}/${techniqueId}`;
}

/**
 * Genera la URL de un error común (failure) en la documentación oficial
 * @param {string} failureId - ID del error (ej: F3, F13)
 * @returns {string} URL completa del error
 */
function getFailureUrl(failureId) {
  return `https://www.w3.org/WAI/WCAG22/Techniques/failures/${failureId}`;
}

/**
 * Inicializa todos los componentes de UI
 */
function initializeUI() {
  initializeDOMReferences();
  initializeSearchComponent();
  initializeFilterComponent();
  
  // Suscribirse a cambios de estado
  addStateListener(updateUI);
}

// Exportar funciones públicas
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializeUI,
    updateUI,
    renderCriteriaList,
    updateResultsCount
  };
}

// Hacer disponible globalmente para el navegador
if (typeof window !== 'undefined') {
  window.initializeUI = initializeUI;
  window.updateUI = updateUI;
  window.renderCriteriaList = renderCriteriaList;
  window.updateResultsCount = updateResultsCount;
}

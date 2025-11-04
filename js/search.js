// Search Engine
// Motor de búsqueda con normalización de texto y debounce

/**
 * Normaliza texto para búsqueda flexible
 * Convierte a minúsculas y elimina acentos/diacríticos
 * @param {string} text - Texto a normalizar
 * @returns {string} Texto normalizado
 */
function normalizeText(text) {
  if (!text) return '';
  
  return text
    .toLowerCase()
    .normalize('NFD') // Descompone caracteres con acentos
    .replace(/[\u0300-\u036f]/g, '') // Elimina marcas diacríticas
    .trim();
}

/**
 * Verifica si un texto contiene el query de búsqueda
 * @param {string} text - Texto donde buscar
 * @param {string} query - Query de búsqueda normalizado
 * @returns {boolean} True si el texto contiene el query
 */
function textContainsQuery(text, query) {
  if (!text || !query) return false;
  return normalizeText(text).includes(query);
}

/**
 * Busca criterios que coincidan con el query
 * @param {Array} criteria - Array de criterios donde buscar
 * @param {string} query - Texto de búsqueda
 * @returns {Array} Array de criterios que coinciden con la búsqueda
 */
function searchCriteria(criteria, query) {
  // Si no hay query, devolver todos los criterios
  if (!query || query.trim() === '') {
    return criteria;
  }
  
  const normalizedQuery = normalizeText(query);
  
  return criteria.filter(criterion => {
    // Buscar en número del criterio
    if (textContainsQuery(criterion.number, normalizedQuery)) {
      return true;
    }
    
    // Buscar en nombre/título del criterio
    if (textContainsQuery(criterion.name, normalizedQuery)) {
      return true;
    }
    
    // Buscar en definición
    if (textContainsQuery(criterion.definition, normalizedQuery)) {
      return true;
    }
    
    // Buscar en propósito
    if (textContainsQuery(criterion.purpose, normalizedQuery)) {
      return true;
    }
    
    // Buscar en cómo cumplirlo (howToMeet)
    if (criterion.howToMeet && Array.isArray(criterion.howToMeet)) {
      if (criterion.howToMeet.some(item => textContainsQuery(item, normalizedQuery))) {
        return true;
      }
    }
    
    // Buscar en técnicas suficientes
    if (criterion.sufficientTechniques && Array.isArray(criterion.sufficientTechniques)) {
      if (criterion.sufficientTechniques.some(tech => 
        textContainsQuery(tech.id, normalizedQuery) || 
        textContainsQuery(tech.description, normalizedQuery)
      )) {
        return true;
      }
    }
    
    // Buscar en técnicas aconsejables
    if (criterion.advisoryTechniques && Array.isArray(criterion.advisoryTechniques)) {
      if (criterion.advisoryTechniques.some(tech => 
        typeof tech === 'string' 
          ? textContainsQuery(tech, normalizedQuery)
          : textContainsQuery(tech.description, normalizedQuery)
      )) {
        return true;
      }
    }
    
    // Buscar en errores comunes (failures)
    if (criterion.failures && Array.isArray(criterion.failures)) {
      if (criterion.failures.some(failure => 
        textContainsQuery(failure.id, normalizedQuery) || 
        textContainsQuery(failure.description, normalizedQuery)
      )) {
        return true;
      }
    }
    
    // Buscar en nombre del principio
    if (criterion.principleName && textContainsQuery(criterion.principleName, normalizedQuery)) {
      return true;
    }
    
    // Buscar en nombre de la pauta
    if (criterion.guidelineName && textContainsQuery(criterion.guidelineName, normalizedQuery)) {
      return true;
    }
    
    // Buscar en nivel (A, AA, AAA)
    if (textContainsQuery(criterion.level, normalizedQuery)) {
      return true;
    }
    
    return false;
  });
}

/**
 * Crea una función de búsqueda con debounce
 * @param {Function} searchFunction - Función de búsqueda a ejecutar
 * @param {number} delay - Delay en milisegundos (por defecto 300ms)
 * @returns {Function} Función de búsqueda con debounce
 */
function createDebouncedSearch(searchFunction, delay = 300) {
  let timeoutId = null;
  
  return function debouncedSearch(...args) {
    // Cancelar timeout anterior si existe
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    // Crear nuevo timeout
    timeoutId = setTimeout(() => {
      searchFunction.apply(this, args);
      timeoutId = null;
    }, delay);
  };
}

/**
 * Resalta el texto que coincide con el query de búsqueda
 * @param {string} text - Texto original
 * @param {string} query - Query de búsqueda
 * @returns {string} HTML con el texto resaltado
 */
function highlightSearchMatch(text, query) {
  if (!text || !query || query.trim() === '') {
    return text;
  }
  
  const normalizedQuery = normalizeText(query);
  const normalizedText = normalizeText(text);
  
  // Encontrar la posición de la coincidencia en el texto normalizado
  const matchIndex = normalizedText.indexOf(normalizedQuery);
  
  if (matchIndex === -1) {
    return text;
  }
  
  // Extraer la parte coincidente del texto original (preservando mayúsculas/acentos)
  const before = text.substring(0, matchIndex);
  const match = text.substring(matchIndex, matchIndex + query.length);
  const after = text.substring(matchIndex + query.length);
  
  return `${before}<mark class="search-highlight">${match}</mark>${after}`;
}

/**
 * Obtiene estadísticas de búsqueda
 * @param {Array} allCriteria - Todos los criterios
 * @param {Array} filteredCriteria - Criterios filtrados
 * @param {string} query - Query de búsqueda
 * @returns {Object} Objeto con estadísticas
 */
function getSearchStats(allCriteria, filteredCriteria, query) {
  return {
    total: allCriteria.length,
    filtered: filteredCriteria.length,
    hasQuery: query && query.trim() !== '',
    query: query,
    percentage: allCriteria.length > 0 
      ? Math.round((filteredCriteria.length / allCriteria.length) * 100)
      : 0
  };
}

/**
 * Valida el query de búsqueda
 * @param {string} query - Query a validar
 * @returns {Object} Objeto con resultado de validación {valid: boolean, message: string}
 */
function validateSearchQuery(query) {
  if (!query || query.trim() === '') {
    return { valid: true, message: '' };
  }
  
  // Verificar longitud mínima
  if (query.trim().length < 2) {
    return { 
      valid: false, 
      message: 'La búsqueda debe tener al menos 2 caracteres' 
    };
  }
  
  // Verificar longitud máxima
  if (query.length > 100) {
    return { 
      valid: false, 
      message: 'La búsqueda no puede exceder 100 caracteres' 
    };
  }
  
  return { valid: true, message: '' };
}

/**
 * Limpia el query de búsqueda de caracteres especiales peligrosos
 * @param {string} query - Query a limpiar
 * @returns {string} Query limpio
 */
function sanitizeSearchQuery(query) {
  if (!query) return '';
  
  // Eliminar caracteres HTML peligrosos
  return query
    .replace(/</g, '')
    .replace(/>/g, '')
    .replace(/"/g, '')
    .replace(/'/g, '')
    .trim();
}

/**
 * Obtiene sugerencias de búsqueda basadas en términos comunes
 * @param {string} query - Query parcial
 * @returns {Array<string>} Array de sugerencias
 */
function getSearchSuggestions(query) {
  if (!query || query.trim().length < 2) {
    return [];
  }
  
  const normalizedQuery = normalizeText(query);
  
  // Términos comunes de búsqueda en WCAG
  const commonTerms = [
    'contraste',
    'color',
    'teclado',
    'foco',
    'alternativas textuales',
    'subtítulos',
    'audio',
    'video',
    'navegación',
    'formulario',
    'etiquetas',
    'encabezados',
    'enlaces',
    'imágenes',
    'tiempo',
    'errores',
    'idioma',
    'zoom',
    'responsive',
    'accesible',
    'aria',
    'semántico'
  ];
  
  // Filtrar términos que coincidan con el query
  return commonTerms
    .filter(term => normalizeText(term).includes(normalizedQuery))
    .slice(0, 5); // Limitar a 5 sugerencias
}

// Exportar funciones públicas
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    normalizeText,
    textContainsQuery,
    searchCriteria,
    createDebouncedSearch,
    highlightSearchMatch,
    getSearchStats,
    validateSearchQuery,
    sanitizeSearchQuery,
    getSearchSuggestions
  };
}

// Hacer disponible globalmente para el navegador
if (typeof window !== 'undefined') {
  window.normalizeText = normalizeText;
  window.textContainsQuery = textContainsQuery;
  window.searchCriteria = searchCriteria;
  window.createDebouncedSearch = createDebouncedSearch;
  window.highlightSearchMatch = highlightSearchMatch;
  window.getSearchStats = getSearchStats;
  window.validateSearchQuery = validateSearchQuery;
  window.sanitizeSearchQuery = sanitizeSearchQuery;
  window.getSearchSuggestions = getSearchSuggestions;
}

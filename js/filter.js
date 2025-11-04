// Filter Engine
// Motor de filtrado por niveles de conformidad y combinación con búsqueda

/**
 * Filtra criterios por niveles de conformidad seleccionados
 * @param {Array} criteria - Array de criterios a filtrar
 * @param {Array<string>} selectedLevels - Array de niveles seleccionados ('A', 'AA', 'AAA')
 * @returns {Array} Array de criterios que coinciden con los niveles seleccionados
 */
function filterByLevel(criteria, selectedLevels) {
  // Si no hay niveles seleccionados, no mostrar ningún criterio
  if (!selectedLevels || selectedLevels.length === 0) {
    return [];
  }
  
  // Si todos los niveles están seleccionados, devolver todos los criterios
  if (selectedLevels.length === 3 && 
      selectedLevels.includes('A') && 
      selectedLevels.includes('AA') && 
      selectedLevels.includes('AAA')) {
    return criteria;
  }
  
  // Filtrar por niveles seleccionados
  return criteria.filter(criterion => 
    selectedLevels.includes(criterion.level)
  );
}

/**
 * Combina filtros de nivel y búsqueda
 * @param {Array} criteria - Array de criterios base
 * @param {Array<string>} selectedLevels - Niveles seleccionados
 * @param {string} searchQuery - Query de búsqueda
 * @param {Function} searchFunction - Función de búsqueda a aplicar
 * @returns {Array} Array de criterios filtrados
 */
function applyCombinedFilters(criteria, selectedLevels, searchQuery, searchFunction) {
  // Primero aplicar filtro de nivel
  let filtered = filterByLevel(criteria, selectedLevels);
  
  // Luego aplicar búsqueda si existe
  if (searchQuery && searchQuery.trim() !== '' && searchFunction) {
    filtered = searchFunction(filtered, searchQuery);
  }
  
  return filtered;
}

/**
 * Obtiene el conteo de criterios por nivel
 * @param {Array} criteria - Array de criterios
 * @returns {Object} Objeto con conteos {A: number, AA: number, AAA: number, total: number}
 */
function getCountByLevel(criteria) {
  const counts = {
    A: 0,
    AA: 0,
    AAA: 0,
    total: criteria.length
  };
  
  criteria.forEach(criterion => {
    if (criterion.level === 'A') {
      counts.A++;
    } else if (criterion.level === 'AA') {
      counts.AA++;
    } else if (criterion.level === 'AAA') {
      counts.AAA++;
    }
  });
  
  return counts;
}

/**
 * Verifica si un nivel está seleccionado
 * @param {Array<string>} selectedLevels - Niveles seleccionados
 * @param {string} level - Nivel a verificar
 * @returns {boolean} True si el nivel está seleccionado
 */
function isLevelSelected(selectedLevels, level) {
  return selectedLevels && selectedLevels.includes(level);
}

/**
 * Alterna la selección de un nivel
 * @param {Array<string>} selectedLevels - Niveles actualmente seleccionados
 * @param {string} level - Nivel a alternar
 * @returns {Array<string>} Nuevo array de niveles seleccionados
 */
function toggleLevel(selectedLevels, level) {
  const newLevels = [...selectedLevels];
  const index = newLevels.indexOf(level);
  
  if (index > -1) {
    // Si está seleccionado, quitarlo
    newLevels.splice(index, 1);
  } else {
    // Si no está seleccionado, agregarlo
    newLevels.push(level);
  }
  
  return newLevels;
}

/**
 * Selecciona todos los niveles
 * @returns {Array<string>} Array con todos los niveles
 */
function selectAllLevels() {
  return ['A', 'AA', 'AAA'];
}

/**
 * Deselecciona todos los niveles
 * @returns {Array<string>} Array vacío
 */
function deselectAllLevels() {
  return [];
}

/**
 * Verifica si todos los niveles están seleccionados
 * @param {Array<string>} selectedLevels - Niveles seleccionados
 * @returns {boolean} True si todos los niveles están seleccionados
 */
function areAllLevelsSelected(selectedLevels) {
  return selectedLevels && 
         selectedLevels.length === 3 &&
         selectedLevels.includes('A') &&
         selectedLevels.includes('AA') &&
         selectedLevels.includes('AAA');
}

/**
 * Verifica si ningún nivel está seleccionado
 * @param {Array<string>} selectedLevels - Niveles seleccionados
 * @returns {boolean} True si ningún nivel está seleccionado
 */
function areNoLevelsSelected(selectedLevels) {
  return !selectedLevels || selectedLevels.length === 0;
}

/**
 * Obtiene estadísticas de filtrado
 * @param {Array} allCriteria - Todos los criterios
 * @param {Array} filteredCriteria - Criterios filtrados
 * @param {Array<string>} selectedLevels - Niveles seleccionados
 * @returns {Object} Objeto con estadísticas detalladas
 */
function getFilterStats(allCriteria, filteredCriteria, selectedLevels) {
  const allCounts = getCountByLevel(allCriteria);
  const filteredCounts = getCountByLevel(filteredCriteria);
  
  return {
    total: {
      all: allCounts.total,
      filtered: filteredCounts.total,
      percentage: allCounts.total > 0 
        ? Math.round((filteredCounts.total / allCounts.total) * 100)
        : 0
    },
    byLevel: {
      A: {
        total: allCounts.A,
        filtered: filteredCounts.A,
        selected: isLevelSelected(selectedLevels, 'A')
      },
      AA: {
        total: allCounts.AA,
        filtered: filteredCounts.AA,
        selected: isLevelSelected(selectedLevels, 'AA')
      },
      AAA: {
        total: allCounts.AAA,
        filtered: filteredCounts.AAA,
        selected: isLevelSelected(selectedLevels, 'AAA')
      }
    },
    selectedLevels: [...selectedLevels],
    allSelected: areAllLevelsSelected(selectedLevels),
    noneSelected: areNoLevelsSelected(selectedLevels)
  };
}

/**
 * Filtra criterios por principio
 * @param {Array} criteria - Array de criterios
 * @param {string} principleId - ID del principio
 * @returns {Array} Criterios del principio especificado
 */
function filterByPrinciple(criteria, principleId) {
  if (!principleId) return criteria;
  return criteria.filter(criterion => criterion.principleId === principleId);
}

/**
 * Filtra criterios por pauta
 * @param {Array} criteria - Array de criterios
 * @param {string} guidelineId - ID de la pauta
 * @returns {Array} Criterios de la pauta especificada
 */
function filterByGuideline(criteria, guidelineId) {
  if (!guidelineId) return criteria;
  return criteria.filter(criterion => criterion.guidelineId === guidelineId);
}

/**
 * Obtiene los niveles únicos presentes en un array de criterios
 * @param {Array} criteria - Array de criterios
 * @returns {Array<string>} Array de niveles únicos ordenados
 */
function getUniqueLevels(criteria) {
  const levels = new Set();
  criteria.forEach(criterion => {
    if (criterion.level) {
      levels.add(criterion.level);
    }
  });
  
  // Convertir a array y ordenar (A, AA, AAA)
  const levelOrder = { 'A': 1, 'AA': 2, 'AAA': 3 };
  return Array.from(levels).sort((a, b) => levelOrder[a] - levelOrder[b]);
}

/**
 * Valida que los niveles seleccionados sean válidos
 * @param {Array<string>} selectedLevels - Niveles a validar
 * @returns {Object} {valid: boolean, message: string, validLevels: Array}
 */
function validateSelectedLevels(selectedLevels) {
  const validLevels = ['A', 'AA', 'AAA'];
  
  if (!Array.isArray(selectedLevels)) {
    return {
      valid: false,
      message: 'Los niveles seleccionados deben ser un array',
      validLevels: []
    };
  }
  
  // Filtrar solo niveles válidos
  const filtered = selectedLevels.filter(level => validLevels.includes(level));
  
  // Eliminar duplicados
  const unique = [...new Set(filtered)];
  
  return {
    valid: true,
    message: '',
    validLevels: unique
  };
}

/**
 * Crea un preset de filtros comunes
 * @param {string} presetName - Nombre del preset ('all', 'aa-compliant', 'minimum', 'enhanced')
 * @returns {Array<string>} Array de niveles para el preset
 */
function getFilterPreset(presetName) {
  const presets = {
    'all': ['A', 'AA', 'AAA'],
    'aa-compliant': ['A', 'AA'], // Conformidad AA (incluye A)
    'minimum': ['A'], // Solo requisitos mínimos
    'enhanced': ['AAA'] // Solo requisitos mejorados
  };
  
  return presets[presetName] || presets['all'];
}

/**
 * Obtiene el nombre descriptivo de un preset
 * @param {Array<string>} selectedLevels - Niveles seleccionados
 * @returns {string} Nombre del preset o descripción personalizada
 */
function getPresetName(selectedLevels) {
  if (areAllLevelsSelected(selectedLevels)) {
    return 'Todos los niveles';
  }
  
  if (selectedLevels.length === 2 && 
      selectedLevels.includes('A') && 
      selectedLevels.includes('AA')) {
    return 'Conformidad AA';
  }
  
  if (selectedLevels.length === 1) {
    return `Solo nivel ${selectedLevels[0]}`;
  }
  
  if (selectedLevels.length === 0) {
    return 'Ningún nivel seleccionado';
  }
  
  return `Niveles: ${selectedLevels.join(', ')}`;
}

// Exportar funciones públicas
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    filterByLevel,
    applyCombinedFilters,
    getCountByLevel,
    isLevelSelected,
    toggleLevel,
    selectAllLevels,
    deselectAllLevels,
    areAllLevelsSelected,
    areNoLevelsSelected,
    getFilterStats,
    filterByPrinciple,
    filterByGuideline,
    getUniqueLevels,
    validateSelectedLevels,
    getFilterPreset,
    getPresetName
  };
}

// Hacer disponible globalmente para el navegador
if (typeof window !== 'undefined') {
  window.filterByLevel = filterByLevel;
  window.applyCombinedFilters = applyCombinedFilters;
  window.getCountByLevel = getCountByLevel;
  window.isLevelSelected = isLevelSelected;
  window.toggleLevel = toggleLevel;
  window.selectAllLevels = selectAllLevels;
  window.deselectAllLevels = deselectAllLevels;
  window.areAllLevelsSelected = areAllLevelsSelected;
  window.areNoLevelsSelected = areNoLevelsSelected;
  window.getFilterStats = getFilterStats;
  window.filterByPrinciple = filterByPrinciple;
  window.filterByGuideline = filterByGuideline;
  window.getUniqueLevels = getUniqueLevels;
  window.validateSelectedLevels = validateSelectedLevels;
  window.getFilterPreset = getFilterPreset;
  window.getPresetName = getPresetName;
}

// Application State Management
// Gestión centralizada del estado de la aplicación

// Estado global de la aplicación
const appState = {
  // Datos
  allCriteria: [], // Todos los criterios cargados desde data.js
  
  // Filtros y búsqueda
  searchQuery: '', // Texto de búsqueda actual
  selectedLevels: ['A', 'AA', 'AAA'], // Niveles de conformidad seleccionados
  
  // Resultados
  filteredCriteria: [], // Criterios después de aplicar filtros y búsqueda
  
  // UI
  expandedCriterion: null, // ID del criterio actualmente expandido
  focusedElement: null // Elemento que tenía el foco antes de expandir (para restaurar)
};

// Listeners para cambios de estado
const stateListeners = [];

/**
 * Inicializa el estado de la aplicación con los datos de criterios
 * @param {Object} wcagData - Datos de criterios WCAG 2.2
 */
function initializeState(wcagData) {
  // Aplanar la estructura jerárquica de principios > pautas > criterios
  // en un array plano de criterios para facilitar búsqueda y filtrado
  const criteria = [];
  
  wcagData.principles.forEach(principle => {
    principle.guidelines.forEach(guideline => {
      guideline.criteria.forEach(criterion => {
        // Añadir información de contexto a cada criterio
        criteria.push({
          ...criterion,
          principleId: principle.id,
          principleNumber: principle.number,
          principleName: principle.name,
          guidelineId: guideline.id,
          guidelineNumber: guideline.number,
          guidelineName: guideline.name
        });
      });
    });
  });
  
  appState.allCriteria = criteria;
  appState.filteredCriteria = [...criteria]; // Inicialmente, todos los criterios están visibles
  
  notifyListeners();
}

/**
 * Actualiza el query de búsqueda
 * @param {string} query - Nuevo texto de búsqueda
 */
function updateSearchQuery(query) {
  appState.searchQuery = query.trim();
  updateFilteredCriteria();
  notifyListeners();
}

/**
 * Actualiza los niveles de conformidad seleccionados
 * @param {Array<string>} levels - Array de niveles seleccionados ('A', 'AA', 'AAA')
 */
function updateSelectedLevels(levels) {
  appState.selectedLevels = [...levels];
  updateFilteredCriteria();
  notifyListeners();
}

/**
 * Actualiza los criterios filtrados basándose en búsqueda y niveles seleccionados
 * Esta función combina los filtros de búsqueda y nivel
 */
function updateFilteredCriteria() {
  let filtered = [...appState.allCriteria];
  
  // Aplicar filtro de nivel
  if (appState.selectedLevels.length > 0) {
    filtered = filtered.filter(criterion => 
      appState.selectedLevels.includes(criterion.level)
    );
  }
  
  // Aplicar filtro de búsqueda
  if (appState.searchQuery) {
    const query = appState.searchQuery.toLowerCase();
    filtered = filtered.filter(criterion => {
      // Buscar en título
      if (criterion.name.toLowerCase().includes(query)) {
        return true;
      }
      
      // Buscar en número
      if (criterion.number.toLowerCase().includes(query)) {
        return true;
      }
      
      // Buscar en definición
      if (criterion.definition.toLowerCase().includes(query)) {
        return true;
      }
      
      // Buscar en propósito
      if (criterion.purpose.toLowerCase().includes(query)) {
        return true;
      }
      
      // Buscar en cómo cumplirlo
      if (criterion.howToMeet.some(item => item.toLowerCase().includes(query))) {
        return true;
      }
      
      // Buscar en técnicas suficientes
      if (criterion.sufficientTechniques.some(tech => 
        tech.id.toLowerCase().includes(query) || 
        tech.description.toLowerCase().includes(query)
      )) {
        return true;
      }
      
      // Buscar en nombre de principio y pauta
      if (criterion.principleName.toLowerCase().includes(query) ||
          criterion.guidelineName.toLowerCase().includes(query)) {
        return true;
      }
      
      return false;
    });
  }
  
  appState.filteredCriteria = filtered;
}

/**
 * Establece el criterio expandido actualmente
 * @param {string|null} criterionId - ID del criterio a expandir, o null para colapsar
 * @param {HTMLElement|null} focusElement - Elemento que tenía el foco (para restaurar después)
 */
function setExpandedCriterion(criterionId, focusElement = null) {
  appState.expandedCriterion = criterionId;
  appState.focusedElement = focusElement;
  notifyListeners();
}

/**
 * Obtiene el estado actual completo
 * @returns {Object} Copia del estado actual
 */
function getState() {
  return {
    ...appState,
    allCriteria: [...appState.allCriteria],
    selectedLevels: [...appState.selectedLevels],
    filteredCriteria: [...appState.filteredCriteria]
  };
}

/**
 * Obtiene los criterios filtrados organizados por principio y pauta
 * @returns {Array} Array de principios con sus pautas y criterios filtrados
 */
function getOrganizedCriteria() {
  const organized = [];
  
  // Agrupar criterios por principio
  const principleMap = new Map();
  
  appState.filteredCriteria.forEach(criterion => {
    const principleKey = criterion.principleId;
    
    if (!principleMap.has(principleKey)) {
      principleMap.set(principleKey, {
        id: criterion.principleId,
        number: criterion.principleNumber,
        name: criterion.principleName,
        guidelines: new Map()
      });
    }
    
    const principle = principleMap.get(principleKey);
    const guidelineKey = criterion.guidelineId;
    
    if (!principle.guidelines.has(guidelineKey)) {
      principle.guidelines.set(guidelineKey, {
        id: criterion.guidelineId,
        number: criterion.guidelineNumber,
        name: criterion.guidelineName,
        criteria: []
      });
    }
    
    principle.guidelines.get(guidelineKey).criteria.push(criterion);
  });
  
  // Convertir Maps a Arrays y ordenar
  principleMap.forEach(principle => {
    const guidelines = [];
    principle.guidelines.forEach(guideline => {
      guidelines.push(guideline);
    });
    
    // Ordenar pautas por número
    guidelines.sort((a, b) => {
      const aNum = parseFloat(a.number);
      const bNum = parseFloat(b.number);
      return aNum - bNum;
    });
    
    // Ordenar criterios dentro de cada pauta por número
    guidelines.forEach(guideline => {
      guideline.criteria.sort((a, b) => {
        const aNum = parseFloat(a.number);
        const bNum = parseFloat(b.number);
        return aNum - bNum;
      });
    });
    
    organized.push({
      ...principle,
      guidelines
    });
  });
  
  // Ordenar principios por número
  organized.sort((a, b) => {
    const aNum = parseInt(a.number);
    const bNum = parseInt(b.number);
    return aNum - bNum;
  });
  
  return organized;
}

/**
 * Obtiene el conteo de criterios por nivel
 * @returns {Object} Objeto con conteos por nivel {A: number, AA: number, AAA: number}
 */
function getCriteriaCountByLevel() {
  const counts = {
    A: 0,
    AA: 0,
    AAA: 0
  };
  
  appState.allCriteria.forEach(criterion => {
    if (counts.hasOwnProperty(criterion.level)) {
      counts[criterion.level]++;
    }
  });
  
  return counts;
}

/**
 * Obtiene el conteo de criterios filtrados
 * @returns {number} Número de criterios que pasan los filtros actuales
 */
function getFilteredCount() {
  return appState.filteredCriteria.length;
}

/**
 * Registra un listener para cambios de estado
 * @param {Function} listener - Función a llamar cuando cambie el estado
 * @returns {Function} Función para desregistrar el listener
 */
function addStateListener(listener) {
  stateListeners.push(listener);
  
  // Retornar función para desregistrar
  return () => {
    const index = stateListeners.indexOf(listener);
    if (index > -1) {
      stateListeners.splice(index, 1);
    }
  };
}

/**
 * Notifica a todos los listeners que el estado ha cambiado
 */
function notifyListeners() {
  stateListeners.forEach(listener => {
    try {
      listener(getState());
    } catch (error) {
      console.error('Error en state listener:', error);
    }
  });
}

/**
 * Resetea el estado a sus valores iniciales
 */
function resetState() {
  appState.searchQuery = '';
  appState.selectedLevels = ['A', 'AA', 'AAA'];
  appState.expandedCriterion = null;
  appState.focusedElement = null;
  updateFilteredCriteria();
  notifyListeners();
}

// Exportar funciones públicas
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializeState,
    updateSearchQuery,
    updateSelectedLevels,
    setExpandedCriterion,
    getState,
    getOrganizedCriteria,
    getCriteriaCountByLevel,
    getFilteredCount,
    addStateListener,
    resetState
  };
}

// Hacer disponible globalmente para el navegador
if (typeof window !== 'undefined') {
  window.initializeState = initializeState;
  window.updateSearchQuery = updateSearchQuery;
  window.updateSelectedLevels = updateSelectedLevels;
  window.setExpandedCriterion = setExpandedCriterion;
  window.getState = getState;
  window.getOrganizedCriteria = getOrganizedCriteria;
  window.getCriteriaCountByLevel = getCriteriaCountByLevel;
  window.getFilteredCount = getFilteredCount;
  window.addStateListener = addStateListener;
  window.resetState = resetState;
}

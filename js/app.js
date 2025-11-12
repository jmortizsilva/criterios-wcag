// Application Initialization
// Punto de entrada principal de la aplicación

/**
 * Inicializa la aplicación
 */
function initializeApp() {
  try {
    console.log('Inicializando aplicación WCAG 2.2 Criteria Browser...');
    
    // 1. Inicializar utilidades de accesibilidad
    initializeAccessibility();
    console.log('✓ Utilidades de accesibilidad inicializadas');
    
    // 2. Cargar y inicializar datos
    if (typeof wcagData === 'undefined') {
      throw new Error('Los datos WCAG 2.2 no están disponibles');
    }
    
    initializeState(wcagData);
    console.log('✓ Estado inicializado con', wcagData.principles.length, 'principios');
    
    // 3. Inicializar componentes de UI
    initializeUI();
    console.log('✓ Componentes de UI inicializados');
    
    // 4. Renderizar interfaz inicial
    const initialState = getState();
    // Actualizar el contador estático en el HTML como comprobación/fallback
    // Esto garantiza que el número mostrado coincide con los datos cargados
    try {
      const resultsCountEl = document.querySelector('.results-count');
      if (resultsCountEl) {
        const count = (initialState.filteredCriteria && Array.isArray(initialState.filteredCriteria))
          ? initialState.filteredCriteria.length
          : (initialState.allCriteria && Array.isArray(initialState.allCriteria))
            ? initialState.allCriteria.length
            : 0;
        const countText = count === 1 ? 'criterio' : 'criterios';
        resultsCountEl.innerHTML = `Mostrando <strong>${count}</strong> ${countText}`;
      }
    } catch (e) {
      // No interrumpir la inicialización por un fallo menor al actualizar el DOM
      console.warn('No se pudo actualizar el contador estático:', e);
    }

    updateUI(initialState);
    console.log('✓ Interfaz renderizada con', initialState.filteredCriteria.length, 'criterios');
    
    // 5. Anunciar que la aplicación está lista
    announceToScreenReader('Aplicación cargada. ' + initialState.filteredCriteria.length + ' criterios WCAG 2.2 disponibles.', 'polite');
    
    console.log('✓ Aplicación inicializada correctamente');
    
  } catch (error) {
    console.error('Error al inicializar la aplicación:', error);
    showErrorMessage(error.message);
  }
}

/**
 * Muestra un mensaje de error en la interfaz
 * @param {string} message - Mensaje de error
 */
function showErrorMessage(message) {
  const mainContent = document.querySelector('.main-content');
  if (!mainContent) return;
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'message message-error';
  errorDiv.setAttribute('role', 'alert');
  errorDiv.innerHTML = `
    <h2>Error al cargar la aplicación</h2>
    <p>${message}</p>
    <p>Por favor, recarga la página o consulta la <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">documentación oficial de WCAG 2.2</a>.</p>
    <button class="btn btn-primary" onclick="location.reload()">Recargar página</button>
  `;
  
  mainContent.insertBefore(errorDiv, mainContent.firstChild);
  
  // Anunciar error a lectores de pantalla
  announceToScreenReader('Error al cargar la aplicación: ' + message, 'assertive');
}

/**
 * Maneja errores globales
 */
function setupErrorHandling() {
  window.addEventListener('error', (event) => {
    console.error('Error global:', event.error);
  });
  
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Promise rechazada:', event.reason);
  });
}

/**
 * Verifica que el navegador soporta las características necesarias
 * @returns {boolean} True si el navegador es compatible
 */
function checkBrowserCompatibility() {
  const required = {
    'querySelector': 'querySelector' in document,
    'addEventListener': 'addEventListener' in window,
    'classList': 'classList' in document.createElement('div'),
    'JSON': typeof JSON !== 'undefined',
    'Array.from': typeof Array.from === 'function',
    'Promise': typeof Promise !== 'undefined'
  };
  
  const unsupported = [];
  for (const [feature, supported] of Object.entries(required)) {
    if (!supported) {
      unsupported.push(feature);
    }
  }
  
  if (unsupported.length > 0) {
    console.warn('Características no soportadas:', unsupported);
    return false;
  }
  
  return true;
}

/**
 * Muestra mensaje de navegador no compatible
 */
function showBrowserIncompatibilityMessage() {
  const body = document.body;
  if (!body) return;
  
  const message = document.createElement('div');
  message.className = 'message message-warning';
  message.setAttribute('role', 'alert');
  message.style.margin = '2rem';
  message.innerHTML = `
    <h2>Navegador no compatible</h2>
    <p>Tu navegador no soporta todas las características necesarias para esta aplicación.</p>
    <p>Por favor, actualiza tu navegador o usa uno moderno como Chrome, Firefox, Safari o Edge.</p>
    <p>Alternativamente, puedes consultar la <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">documentación oficial de WCAG 2.2</a>.</p>
  `;
  
  body.insertBefore(message, body.firstChild);
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    // Verificar compatibilidad del navegador
    if (!checkBrowserCompatibility()) {
      showBrowserIncompatibilityMessage();
      return;
    }
    
    // Configurar manejo de errores
    setupErrorHandling();
    
    // Inicializar aplicación
    initializeApp();
  });
} else {
  // DOM ya está listo
  if (!checkBrowserCompatibility()) {
    showBrowserIncompatibilityMessage();
  } else {
    setupErrorHandling();
    initializeApp();
  }
}

// Exportar funciones públicas
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializeApp,
    showErrorMessage,
    checkBrowserCompatibility
  };
}

// Hacer disponible globalmente para el navegador
if (typeof window !== 'undefined') {
  window.initializeApp = initializeApp;
  window.showErrorMessage = showErrorMessage;
  window.checkBrowserCompatibility = checkBrowserCompatibility;
}

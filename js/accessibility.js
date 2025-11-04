// Accessibility Utilities
// Funciones auxiliares para mejorar la accesibilidad

/**
 * Gestiona el foco dentro de un contenedor (trap focus)
 * @param {HTMLElement} container - Contenedor donde atrapar el foco
 * @returns {Function} Función para liberar el trap
 */
function trapFocus(container) {
  if (!container) return () => {};
  
  // Obtener todos los elementos focusables
  const focusableElements = container.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  
  if (focusableElements.length === 0) return () => {};
  
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];
  
  // Handler para el evento keydown
  const handleKeyDown = (event) => {
    if (event.key !== 'Tab') return;
    
    if (event.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstFocusable) {
        event.preventDefault();
        lastFocusable.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastFocusable) {
        event.preventDefault();
        firstFocusable.focus();
      }
    }
  };
  
  container.addEventListener('keydown', handleKeyDown);
  
  // Mover foco al primer elemento
  firstFocusable.focus();
  
  // Retornar función para liberar el trap
  return () => {
    container.removeEventListener('keydown', handleKeyDown);
  };
}

/**
 * Restaura el foco a un elemento previamente guardado
 * @param {HTMLElement} element - Elemento al que restaurar el foco
 */
function restoreFocus(element) {
  if (element && typeof element.focus === 'function') {
    // Usar setTimeout para asegurar que el DOM está listo
    setTimeout(() => {
      element.focus();
    }, 0);
  }
}

/**
 * Anuncia un mensaje a lectores de pantalla
 * @param {string} message - Mensaje a anunciar
 * @param {string} priority - Prioridad ('polite' o 'assertive')
 */
function announceToScreenReader(message, priority = 'polite') {
  // Buscar o crear región aria-live
  let liveRegion = document.getElementById('aria-live-region');
  
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'aria-live-region';
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('aria-live', priority);
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
  }
  
  // Actualizar prioridad si es diferente
  if (liveRegion.getAttribute('aria-live') !== priority) {
    liveRegion.setAttribute('aria-live', priority);
  }
  
  // Limpiar y establecer nuevo mensaje
  liveRegion.textContent = '';
  setTimeout(() => {
    liveRegion.textContent = message;
  }, 100);
}

/**
 * Detecta si el usuario está navegando con teclado
 * @returns {boolean} True si está usando teclado
 */
function isKeyboardNavigation() {
  let isKeyboard = false;
  
  // Detectar uso de teclado
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      isKeyboard = true;
      document.body.classList.add('keyboard-navigation');
    }
  });
  
  // Detectar uso de ratón
  document.addEventListener('mousedown', () => {
    isKeyboard = false;
    document.body.classList.remove('keyboard-navigation');
  });
  
  return isKeyboard;
}

/**
 * Inicializa la detección de navegación por teclado
 */
function initializeKeyboardDetection() {
  let usingKeyboard = false;
  
  // Detectar Tab
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      if (!usingKeyboard) {
        usingKeyboard = true;
        document.body.classList.add('keyboard-navigation');
      }
    }
  });
  
  // Detectar mouse
  document.addEventListener('mousedown', () => {
    if (usingKeyboard) {
      usingKeyboard = false;
      document.body.classList.remove('keyboard-navigation');
    }
  });
  
  // Detectar touch
  document.addEventListener('touchstart', () => {
    if (usingKeyboard) {
      usingKeyboard = false;
      document.body.classList.remove('keyboard-navigation');
    }
  });
}

/**
 * Obtiene el primer elemento focusable dentro de un contenedor
 * @param {HTMLElement} container - Contenedor donde buscar
 * @returns {HTMLElement|null} Primer elemento focusable o null
 */
function getFirstFocusable(container) {
  if (!container) return null;
  
  const focusableElements = container.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  
  return focusableElements.length > 0 ? focusableElements[0] : null;
}

/**
 * Obtiene el último elemento focusable dentro de un contenedor
 * @param {HTMLElement} container - Contenedor donde buscar
 * @returns {HTMLElement|null} Último elemento focusable o null
 */
function getLastFocusable(container) {
  if (!container) return null;
  
  const focusableElements = container.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  
  return focusableElements.length > 0 ? focusableElements[focusableElements.length - 1] : null;
}

/**
 * Verifica si un elemento es visible
 * @param {HTMLElement} element - Elemento a verificar
 * @returns {boolean} True si el elemento es visible
 */
function isElementVisible(element) {
  if (!element) return false;
  
  return !!(
    element.offsetWidth ||
    element.offsetHeight ||
    element.getClientRects().length
  ) && window.getComputedStyle(element).visibility !== 'hidden';
}

/**
 * Desplaza la página para hacer visible un elemento
 * @param {HTMLElement} element - Elemento a hacer visible
 * @param {Object} options - Opciones de scroll
 */
function scrollToElement(element, options = {}) {
  if (!element) return;
  
  const defaultOptions = {
    behavior: 'smooth',
    block: 'nearest',
    inline: 'nearest',
    ...options
  };
  
  element.scrollIntoView(defaultOptions);
}

/**
 * Gestiona el estado de aria-expanded
 * @param {HTMLElement} trigger - Elemento que dispara la expansión
 * @param {HTMLElement} content - Contenido que se expande/colapsa
 * @param {boolean} expanded - Estado expandido
 */
function setAriaExpanded(trigger, content, expanded) {
  if (!trigger || !content) return;
  
  trigger.setAttribute('aria-expanded', expanded.toString());
  
  if (expanded) {
    content.removeAttribute('hidden');
  } else {
    content.setAttribute('hidden', '');
  }
}

/**
 * Crea un ID único para elementos
 * @param {string} prefix - Prefijo para el ID
 * @returns {string} ID único
 */
function generateUniqueId(prefix = 'element') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Asocia una etiqueta con un control usando aria-labelledby
 * @param {HTMLElement} control - Control a etiquetar
 * @param {HTMLElement} label - Etiqueta
 */
function associateLabelWithControl(control, label) {
  if (!control || !label) return;
  
  // Asegurar que la etiqueta tiene un ID
  if (!label.id) {
    label.id = generateUniqueId('label');
  }
  
  control.setAttribute('aria-labelledby', label.id);
}

/**
 * Maneja el evento Escape para cerrar elementos
 * @param {Function} callback - Función a ejecutar cuando se presiona Escape
 * @returns {Function} Función para remover el listener
 */
function handleEscapeKey(callback) {
  const handler = (event) => {
    if (event.key === 'Escape') {
      callback(event);
    }
  };
  
  document.addEventListener('keydown', handler);
  
  return () => {
    document.removeEventListener('keydown', handler);
  };
}

/**
 * Verifica si el usuario prefiere movimiento reducido
 * @returns {boolean} True si prefiere movimiento reducido
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Obtiene la duración de animación apropiada según preferencias
 * @param {number} defaultDuration - Duración por defecto en ms
 * @returns {number} Duración ajustada
 */
function getAnimationDuration(defaultDuration = 300) {
  return prefersReducedMotion() ? 0 : defaultDuration;
}

/**
 * Inicializa todas las utilidades de accesibilidad
 */
function initializeAccessibility() {
  initializeKeyboardDetection();
  
  // Crear región aria-live si no existe
  if (!document.getElementById('aria-live-region')) {
    const liveRegion = document.createElement('div');
    liveRegion.id = 'aria-live-region';
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
  }
  
  // Manejar skip links
  const skipLinks = document.querySelectorAll('.skip-link');
  skipLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus();
        scrollToElement(target);
      }
    });
  });
}

// Exportar funciones públicas
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    trapFocus,
    restoreFocus,
    announceToScreenReader,
    isKeyboardNavigation,
    initializeKeyboardDetection,
    getFirstFocusable,
    getLastFocusable,
    isElementVisible,
    scrollToElement,
    setAriaExpanded,
    generateUniqueId,
    associateLabelWithControl,
    handleEscapeKey,
    prefersReducedMotion,
    getAnimationDuration,
    initializeAccessibility
  };
}

// Hacer disponible globalmente para el navegador
if (typeof window !== 'undefined') {
  window.trapFocus = trapFocus;
  window.restoreFocus = restoreFocus;
  window.announceToScreenReader = announceToScreenReader;
  window.isKeyboardNavigation = isKeyboardNavigation;
  window.initializeKeyboardDetection = initializeKeyboardDetection;
  window.getFirstFocusable = getFirstFocusable;
  window.getLastFocusable = getLastFocusable;
  window.isElementVisible = isElementVisible;
  window.scrollToElement = scrollToElement;
  window.setAriaExpanded = setAriaExpanded;
  window.generateUniqueId = generateUniqueId;
  window.associateLabelWithControl = associateLabelWithControl;
  window.handleEscapeKey = handleEscapeKey;
  window.prefersReducedMotion = prefersReducedMotion;
  window.getAnimationDuration = getAnimationDuration;
  window.initializeAccessibility = initializeAccessibility;
}

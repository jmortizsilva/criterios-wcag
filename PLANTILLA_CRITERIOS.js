// PLANTILLA PARA COMPLETAR CRITERIOS
// Copia esta estructura y rellena con el contenido correspondiente

{
  id: "criterio-id",
  number: "X.X.X",
  name: "Nombre del criterio",
  level: "A|AA|AAA",
  
  // Texto oficial de WCAG (mantener del libro de Olga Carreras)
  definition: "Definición normativa oficial del criterio...",
  
  // TRUE solo para los 9 criterios nuevos de WCAG 2.2
  // (ver CRITERIOS_NUEVOS_WCAG22.md)
  nuevoEn22: false,
  
  // Explicación en lenguaje llano y práctico
  // Inspirado en la herramienta de referencia krawid
  // Usa ejemplos cotidianos, bullet points, y evita jerga técnica
  queSignifica: "Explicación clara y práctica del criterio.\n\nPuedes usar:\n• Bullet points para listar ideas\n• Ejemplos de situaciones reales\n• Analogías comprensibles\n\nIncluye:\n- Para qué sirve el criterio\n- Quién se beneficia\n- Cuándo aplica (y cuándo no)\n- Excepciones importantes",
  
  // Propósito (mantener texto actual si existe)
  purpose: "Objetivo del criterio...",
  
  // Cómo cumplirlo (mantener actual si existe)
  howToMeet: [
    "Lista de pasos o recomendaciones..."
  ],
  
  // EJEMPLOS DE CÓDIGO - La parte más importante
  // Seguir el patrón: incorrecto -> correcto
  ejemplos: [
    {
      tipo: "incorrecto", // o "correcto" o "advisory"
      titulo: "Título descriptivo del ejemplo",
      codigo: '<div>Código HTML/CSS/JS del ejemplo</div>',
      explicacion: "Por qué esto falla o por qué esto funciona"
    },
    {
      tipo: "correcto",
      titulo: "Solución correcta",
      codigo: '<div>Código corregido</div>',
      explicacion: "Qué hace que este código sea accesible"
    }
  ],
  
  // Mantener técnicas y recursos actuales
  sufficientTechniques: [...],
  advisoryTechniques: [...],
  failures: [...],
  resources: [...]
}

// ===========================================
// TIPOS DE EJEMPLOS
// ===========================================

// tipo: "incorrecto"
// - Muestra código que NO cumple el criterio
// - Incluye comentarios explicando el problema
// - Usa etiquetas como <!-- ERROR: ... -->

// tipo: "correcto"  
// - Muestra código que SÍ cumple el criterio
// - Explica por qué es la solución correcta
// - Debe contrastar con un ejemplo incorrecto

// tipo: "advisory"
// - Recomendaciones adicionales
// - Buenas prácticas
// - Notas técnicas importantes

// ===========================================
// CONSEJOS PARA "queSignifica"
// ===========================================

// 1. Empieza con una frase clara y directa
//    "Este criterio significa que..."
//    "Debes asegurarte de que..."
//    "No puedes..."

// 2. Usa segunda persona (tú/usted)
//    "Debes proporcionar..." mejor que "Se debe proporcionar..."

// 3. Da ejemplos concretos
//    "Por ejemplo, si tienes un botón rojo..."

// 4. Menciona casos comunes de error
//    "El error más común es..."

// 5. Explica las excepciones
//    "Esto NO aplica si..."

// 6. Usa saltos de línea \n\n para párrafos
//    y \n para listas dentro de párrafos

// ===========================================
// CONSEJOS PARA EJEMPLOS DE CÓDIGO
// ===========================================

// 1. Siempre incluir pares incorrecto/correcto

// 2. Usar código real y funcional
//    No pseudocódigo ni "..."

// 3. Comentarios en el código cuando ayude
//    <!-- Este input no tiene label -->

// 4. Mantener ejemplos simples y enfocados
//    No incluir código no relacionado

// 5. Usar \n para saltos de línea en el código
//    Para mantener el formato legible

// 6. Ejemplos múltiples si hay diferentes casos
//    Ej: imagen decorativa vs informativa

// ===========================================
// FUENTES DE INSPIRACIÓN
// ===========================================

// 1. Herramienta krawid.github.io
//    - Tono pedagógico
//    - Ejemplos prácticos
//    - Estructura clara

// 2. Libro de Olga Carreras
//    - Texto oficial normativo
//    - Contexto en español
//    - Terminología correcta

// 3. WCAG 2.2 Understanding docs
//    - Técnicas oficiales
//    - Casos de uso
//    - Errores comunes

// 4. MDN Web Docs
//    - Ejemplos de código HTML/CSS/JS
//    - Mejores prácticas
//    - Compatibilidad

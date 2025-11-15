// WCAG 2.2 Criteria Data
// Estructura de datos completa con los 86 criterios de conformidad

const wcagData = {
  version: "2.2",
  principles: [
    {
      id: "perceivable",
      number: "1",
      name: "Perceptible",
      description: "La información y los componentes de la interfaz de usuario deben presentarse a los usuarios de modo que puedan percibirlos.",
      guidelines: []
    },
    {
      id: "operable",
      number: "2",
      name: "Operable",
      description: "Los componentes de la interfaz de usuario y la navegación deben ser operables.",
      guidelines: []
    },
    {
      id: "understandable",
      number: "3",
      name: "Comprensible",
      description: "La información y el manejo de la interfaz de usuario deben ser comprensibles.",
      guidelines: []
    },
    {
      id: "robust",
      number: "4",
      name: "Robusto",
      description: "El contenido debe ser suficientemente robusto para que pueda ser interpretado de forma fiable por una amplia variedad de aplicaciones de usuario, incluyendo las ayudas técnicas.",
      guidelines: []
    }
  ]
};


// ========== PRINCIPIO 1: PERCEPTIBLE ==========

// Pauta 1.1 - Alternativas textuales
wcagData.principles[0].guidelines.push({
  id: "text-alternatives",
  number: "1.1",
  name: "Alternativas textuales",
  description: "Proporciona alternativas textuales para todo contenido no textual.",
  criteria: [
    {
      id: "non-text-content",
      number: "1.1.1",
      name: "Contenido no textual",
      level: "A",
      definition: "Todo el contenido no textual que se presenta al usuario tiene una alternativa textual que cumple el mismo propósito, excepto en las situaciones indicadas a continuación: controles e entrada, multimedia basado en el tiempo, test, sensorial, CAPTCHA, decoración, formato, invisible.",
      queSignifica: "Es el criterio fundamental de la accesibilidad web. Si pones una imagen (<img>), un icono, una gráfica o cualquier elemento no textual, debes proporcionar un texto alternativo (normalmente con el atributo alt) que describa la información o función de esa imagen.\n\nEsto es vital para usuarios de lectores de pantalla (que oirán el texto alternativo) y para usuarios que bloquean imágenes (que verán el texto).\n\nSi la imagen es puramente decorativa (no aporta información ni tiene función, como un borde), el atributo alt debe estar presente pero vacío (alt=\"\"). Esto le dice al lector de pantalla que la ignore y no anuncie nada.",
      purpose: "Este criterio de conformidad ayuda a las personas que tienen dificultades para percibir el contenido visual. Las tecnologías de asistencia pueden leer en voz alta el texto alternativo, presentarlo visualmente o convertirlo a braille.",
      howToMeet: [
        "Utiliza el atributo alt en imágenes para proporcionar descripciones textuales",
        "Usa los atributos aria-label o aria-labelledby para elementos interactivos",
        "Proporciona transcripciones para contenido de audio",
        "Describe gráficos y diagramas con texto alternativo detallado",
        "Marca las imágenes decorativas con alt vacío (alt=\"\")"
      ],
      ejemplos: [
        {
          tipo: "incorrecto",
          titulo: "Imagen sin alt",
          codigo: '<img src="logo.png">',
          explicacion: "Lector de pantalla no sabe qué es la imagen"
        },
        {
          tipo: "incorrecto",
          titulo: "Alt genérico",
          codigo: '<img src="grafico.png" alt="imagen">',
          explicacion: "No describe la información del gráfico"
        },
        {
          tipo: "correcto",
          titulo: "Alt descriptivo",
          codigo: '<img src="ventas.png" alt="Gráfico de barras mostrando aumento de ventas del 35% en Q3">',
          explicacion: "Describe la información visual"
        },
        {
          tipo: "correcto",
          titulo: "Imagen decorativa",
          codigo: '<img src="decoracion.png" alt="">',
          explicacion: "Alt vacío para imagen puramente decorativa"
        }
      ],
      sufficientTechniques: [
        { id: "G94", description: "Proporcionar alternativas textuales breves para contenido no textual que cumple el mismo propósito" },
        { id: "H37", description: "Usar atributos alt en elementos img" },
        { id: "H36", description: "Usar atributos alt en imágenes usadas como botones de envío" },
        { id: "ARIA6", description: "Usar aria-label para proporcionar etiquetas a objetos" },
        { id: "ARIA10", description: "Usar aria-labelledby para proporcionar una alternativa textual" }
      ],
      advisoryTechniques: [
        "Proporcionar descripciones largas para imágenes complejas",
        "Usar CSS para incluir imágenes decorativas en lugar de HTML"
      ],
      failures: [
        { id: "F3", description: "No actualizar alternativas textuales cuando cambia el contenido no textual" },
        { id: "F13", description: "Tener una alternativa textual que no incluye información transmitida por diferencias de color" },
        { id: "F30", description: "Usar alternativas textuales que no son alternativas" },
        { id: "F67", description: "Proporcionar descripciones largas para contenido no textual que no sirven al mismo propósito" }
      ],
      resources: [
        { title: "Understanding 1.1.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-content" },
        { title: "How to Meet 1.1.1", url: "https://www.w3.org/WAI/WCAG22/quickref/#non-text-content" }
      ]
    }
  ]
});

// Pauta 1.2 - Medios tempodependientes
wcagData.principles[0].guidelines.push({
  id: "time-based-media",
  number: "1.2",
  name: "Medios tempodependientes",
  description: "Proporciona alternativas para medios tempodependientes.",
  criteria: [
    {
      id: "audio-only-video-only-prerecorded",
      number: "1.2.1",
      name: "Solo audio y solo vídeo (grabado)",
      level: "A",
      definition: "Para medios de solo audio y solo vídeo grabados, se cumple lo siguiente, excepto cuando el audio o el vídeo es un medio alternativo al texto y está claramente identificado como tal: Solo audio grabado: Se proporciona una alternativa para los medios tempodependientes que presenta información equivalente. Solo vídeo grabado: Se proporciona una alternativa para los medios tempodependientes o una pista de audio que presenta información equivalente.",
      queSignifica: "Este criterio cubre los medios que solo tienen una pista (o audio o vídeo), pero no ambas.\n\n• Si es un podcast (solo audio): Debes proporcionar una transcripción textual. Esto ayuda a personas sordas o con dificultades auditivas.\n\n• Si es un vídeo mudo (solo vídeo): Debes proporcionar una descripción textual o una pista de audio que describa lo que ocurre. Esto ayuda a personas ciegas.",
      purpose: "Este criterio ayuda a las personas sordas o con dificultades auditivas a acceder a información en presentaciones de solo audio, y a personas ciegas o con baja visión a acceder a información en presentaciones de solo vídeo.",
      howToMeet: [
        "Proporciona transcripciones de texto para contenido de solo audio",
        "Proporciona descripciones de audio o transcripciones para contenido de solo vídeo",
        "Asegúrate de que las alternativas incluyen toda la información importante"
      ],
      ejemplos: [
        {
          tipo: "correcto",
          titulo: "Podcast con transcripción",
          codigo: '<audio src="podcast.mp3" controls></audio>\\n<details><summary>Transcripción</summary><p>Hoy hablamos de...</p></details>',
          explicacion: "Transcripción disponible para personas sordas"
        },
        {
          tipo: "correcto",
          titulo: "Vídeo mudo con audiodescripción",
          codigo: '<video src="tutorial-mudo.mp4" controls></video>\\n<audio src="audiodescripcion.mp3" controls></audio>',
          explicacion: "Audio describe las acciones visuales"
        }
      ],
      sufficientTechniques: [
        { id: "G158", description: "Proporcionar una alternativa para medios tempodependientes de solo audio" },
        { id: "G159", description: "Proporcionar una alternativa para medios tempodependientes de solo vídeo" }
      ],
      advisoryTechniques: [
        "Proporcionar un enlace a la transcripción cerca del contenido de audio/vídeo"
      ],
      failures: [
        { id: "F30", description: "No proporcionar alternativas textuales para contenido no textual" },
        { id: "F67", description: "Proporcionar descripciones largas que no sirven al mismo propósito" }
      ],
      resources: [
        { title: "Understanding 1.2.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded" }
      ]
    },
    {
      id: "captions-prerecorded",
      number: "1.2.2",
      name: "Subtítulos (grabado)",
      level: "A",
      definition: "Se proporcionan subtítulos para todo el contenido de audio grabado dentro de contenido multimedia sincronizado, excepto cuando el contenido multimedia es un medio alternativo al texto y está claramente identificado como tal.",
      queSignifica: "Si tienes un vídeo grabado que tiene audio (como una entrevista, una película, un vídeo de marketing), debe tener subtítulos sincronizados.\n\nLos subtítulos (captions en inglés) no solo transcriben el diálogo, sino también los sonidos importantes (Ej: '[Música tensa]', '[Portazo]', '[Risas]').\n\nImportante: Los subtítulos generados automáticamente (como los de YouTube) no son suficientes para cumplir este criterio, ya que suelen tener errores. Deben ser revisados y corregidos por un humano.",
      purpose: "Los subtítulos permiten a las personas sordas o con dificultades auditivas ver el contenido multimedia sincronizado. Los subtítulos proporcionan la parte de audio del contenido a través de texto.",
      howToMeet: [
        "Proporciona subtítulos sincronizados para todo el contenido de vídeo con audio",
        "Incluye en los subtítulos diálogos, efectos de sonido importantes y música relevante",
        "Identifica quién está hablando cuando sea necesario",
        "Usa formatos de subtítulos estándar como WebVTT"
      ],
      sufficientTechniques: [
        { id: "G93", description: "Proporcionar subtítulos abiertos (siempre visibles)" },
        { id: "G87", description: "Proporcionar subtítulos cerrados" },
        { id: "H95", description: "Usar el elemento track para proporcionar subtítulos" }
      ],
      advisoryTechniques: [
        "Proporcionar subtítulos en múltiples idiomas"
      ],
      failures: [
        { id: "F8", description: "No proporcionar subtítulos para contenido multimedia sincronizado" },
        { id: "F75", description: "Proporcionar subtítulos que no incluyen toda la información de audio" }
      ],
      resources: [
        { title: "Understanding 1.2.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded" }
      ]
    },
    {
      id: "audio-description-or-media-alternative-prerecorded",
      number: "1.2.3",
      name: "Audiodescripción o medio alternativo (grabado)",
      level: "A",
      definition: "Se proporciona una alternativa para los medios tempodependientes o una audiodescripción del contenido de vídeo grabado para los contenidos multimedia sincronizados, excepto cuando el contenido multimedia es un medio alternativo al texto y está claramente identificado como tal.",
      queSignifica: "Este criterio es para personas ciegas o con baja visión. Si un vídeo grabado tiene información visual que no se explica en el audio original (por ejemplo: un personaje pone los ojos en blanco, un gráfico aparece en pantalla, cambia la escena), esa información debe proporcionarse.\n\nTienes dos opciones para Nivel A:\n\n1. Audiodescripción: Añadir una pista de audio separada donde un narrador describe las acciones visuales en las pausas naturales del diálogo.\n\n2. Medio Alternativo (Transcripción descriptiva): Proporcionar un documento de texto que describa tanto el audio como lo visual.",
      purpose: "Proporciona acceso a la información visual en contenido multimedia sincronizado para personas ciegas o con baja visión.",
      howToMeet: [
        "Proporciona audiodescripción que describe las acciones, personajes, cambios de escena y texto en pantalla",
        "Alternativamente, proporciona una transcripción completa que incluye tanto el audio como las descripciones visuales"
      ],
      sufficientTechniques: [
        { id: "G69", description: "Proporcionar una alternativa para medios tempodependientes" },
        { id: "G78", description: "Proporcionar una segunda pista de audio con audiodescripción" },
        { id: "G173", description: "Proporcionar una versión del vídeo con audiodescripción" }
      ],
      advisoryTechniques: [
        "Proporcionar audiodescripción en múltiples idiomas"
      ],
      failures: [
        { id: "F8", description: "No proporcionar una alternativa textual o audiodescripción" }
      ],
      resources: [
        { title: "Understanding 1.2.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/audio-description-or-media-alternative-prerecorded" }
      ]
    },
    {
      id: "captions-live",
      number: "1.2.4",
      name: "Subtítulos (en directo)",
      level: "AA",
      definition: "Se proporcionan subtítulos para todo el contenido de audio en directo dentro de contenido multimedia sincronizado.",
      queSignifica: "Es similar al criterio 1.2.2, pero para contenido en directo (live streaming). Si emites un webinar, un evento deportivo o una rueda de prensa en directo, debes proporcionar subtítulos en tiempo real.\n\nEsto generalmente requiere servicios de 'estenotipia en tiempo real' (CART, en inglés) o plataformas de streaming que integren herramientas de reconocimiento de voz automático (ASR), aunque la precisión de estas últimas puede variar.",
      purpose: "Permite a las personas sordas o con dificultades auditivas ver presentaciones en tiempo real, como transmisiones web, videoconferencias y eventos en vivo.",
      howToMeet: [
        "Proporciona subtítulos en tiempo real para contenido en directo",
        "Usa servicios de subtitulado en vivo o software de reconocimiento de voz",
        "Asegúrate de que los subtítulos se sincronizan con el audio en tiempo real"
      ],
      sufficientTechniques: [
        { id: "G9", description: "Crear subtítulos para contenido multimedia sincronizado en directo" },
        { id: "G93", description: "Proporcionar subtítulos abiertos (siempre visibles)" },
        { id: "G87", description: "Proporcionar subtítulos cerrados" }
      ],
      advisoryTechniques: [
        "Usar servicios profesionales de subtitulado en vivo para mayor precisión"
      ],
      failures: [
        { id: "F8", description: "No proporcionar subtítulos para contenido en directo" }
      ],
      resources: [
        { title: "Understanding 1.2.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/captions-live" }
      ]
    },
    {
      id: "audio-description-prerecorded",
      number: "1.2.5",
      name: "Audiodescripción (grabado)",
      level: "AA",
      definition: "Se proporciona audiodescripción para todo el contenido de vídeo grabado dentro de contenido multimedia sincronizado.",
      queSignifica: "Este criterio eleva el Nivel A (1.2.3). En Nivel A, podías elegir entre audiodescripción O una transcripción descriptiva.\n\nEn Nivel AA, la opción de la transcripción desaparece. Debes proporcionar una pista de audiodescripción sincronizada con el vídeo.\n\nLa audiodescripción debe incluir descripciones de acciones, lenguaje corporal, expresiones faciales y cambios de escena importantes que no se mencionan en el audio original.",
      purpose: "Proporciona acceso a personas ciegas o con baja visión a la información visual en vídeo que no está disponible en la pista de audio predeterminada.",
      howToMeet: [
        "Proporciona una pista de audiodescripción que describe elementos visuales importantes",
        "Incluye descripciones de acciones, lenguaje corporal, expresiones faciales y cambios de escena",
        "Inserta las descripciones en pausas naturales del diálogo"
      ],
      sufficientTechniques: [
        { id: "G78", description: "Proporcionar una segunda pista de audio con audiodescripción" },
        { id: "G173", description: "Proporcionar una versión del vídeo con audiodescripción" },
        { id: "G8", description: "Proporcionar un vídeo con audiodescripción extendida" }
      ],
      advisoryTechniques: [
        "Proporcionar audiodescripción en múltiples idiomas"
      ],
      failures: [
        { id: "F8", description: "No proporcionar audiodescripción para contenido de vídeo" }
      ],
      resources: [
        { title: "Understanding 1.2.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded" }
      ]
    }
  ]
});

// Pauta 1.3 - Adaptable
wcagData.principles[0].guidelines.push({
  id: "adaptable",
  number: "1.3",
  name: "Adaptable",
  description: "Crea contenido que pueda presentarse de diferentes formas sin perder información o estructura.",
  criteria: [
    {
      id: "info-and-relationships",
      number: "1.3.1",
      name: "Información y relaciones",
      level: "A",
      definition: "La información, estructura y relaciones transmitidas a través de la presentación pueden ser determinadas por software o están disponibles como texto.",
      queSignifica: "Este es uno de los criterios más importantes y abstractos. Significa: 'No uses solo CSS para dar significado; usa el HTML correcto'.\n\nSi algo parece un encabezado (texto grande y en negrita), debe ser un <h1>, <h2>, etc. Si algo es una lista, debe usar <ul> o <ol>. Si es un grupo de campos de formulario, debe usar <fieldset>.\n\nUn lector de pantalla se basa en estas etiquetas HTML para entender la estructura de la página y navegar por ella (Ej: 'saltar al siguiente encabezado'). Si solo usas CSS para hacer que algo se vea como un encabezado, el lector de pantalla no lo reconocerá.",
      purpose: "Asegura que la información transmitida visualmente también esté disponible para tecnologías de asistencia.",
      howToMeet: [
        "Usa elementos HTML semánticos (header, nav, main, article, etc.)",
        "Usa encabezados (h1-h6) para crear una jerarquía lógica",
        "Usa listas (ul, ol) para agrupar elementos relacionados",
        "Usa tablas con th y scope para datos tabulares",
        "Usa fieldset y legend para agrupar controles de formulario"
      ],
      sufficientTechniques: [
        { id: "G115", description: "Usar elementos semánticos para marcar estructura" },
        { id: "H49", description: "Usar marcado semántico para marcar texto enfatizado o especial" },
        { id: "H51", description: "Usar marcado de tabla para presentar información tabular" },
        { id: "H71", description: "Proporcionar una descripción para grupos de controles de formulario usando fieldset y legend" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F43", description: "Usar marcado estructural de forma que no representa relaciones" },
        { id: "F68", description: "Asociación incorrecta de controles de formulario con etiquetas" }
      ],
      resources: [
        { title: "Understanding 1.3.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships" }
      ]
    },
    {
      id: "meaningful-sequence",
      number: "1.3.2",
      name: "Secuencia significativa",
      level: "A",
      definition: "Cuando la secuencia en que se presenta el contenido afecta a su significado, se puede determinar por software una secuencia de lectura correcta.",
      queSignifica: "El orden en que escribes el HTML importa. Aunque con CSS puedes mover elementos visualmente a cualquier posición, el código HTML debe estar en el orden lógico de lectura.\n\nPor ejemplo: si visualmente colocas el menú a la izquierda y el contenido principal a la derecha usando CSS Grid o Flexbox, en el HTML el contenido principal debería ir ANTES del menú lateral (porque es más importante).\n\nLos lectores de pantalla y navegadores sin CSS leen el contenido en el orden del HTML, no del diseño visual.",
      purpose: "Asegura que el contenido se presenta en un orden lógico cuando se lee secuencialmente.",
      howToMeet: [
        "Ordena el código HTML en el orden de lectura lógico",
        "No uses CSS para reordenar contenido de forma que cambie el significado",
        "Asegúrate de que el orden de tabulación es lógico"
      ],
      sufficientTechniques: [
        { id: "G57", description: "Ordenar el contenido en una secuencia significativa" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F1", description: "Cambiar el significado del contenido posicionándolo con CSS" },
        { id: "F49", description: "Usar una tabla de diseño HTML que no tiene sentido cuando se linealiza" }
      ],
      resources: [
        { title: "Understanding 1.3.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence" }
      ]
    },
    {
      id: "sensory-characteristics",
      number: "1.3.3",
      name: "Características sensoriales",
      level: "A",
      definition: "Las instrucciones para comprender y operar el contenido no se basan únicamente en características sensoriales de los componentes como forma, color, tamaño, ubicación visual, orientación o sonido.",
      queSignifica: "No puedes decir cosas como 'Haz clic en el botón redondo', 'Presiona el botón verde' o 'Pulsa el botón de la derecha'.\n\nEsto excluye a personas ciegas (no ven formas/colores), con daltonismo (no distinguen colores), o que usan lectores de pantalla (no perciben ubicación visual).\n\nEn su lugar, di: 'Haz clic en el botón Enviar' o 'Presiona el botón verde de Enviar' (combinas color + texto).",
      purpose: "Asegura que las instrucciones sean comprensibles para personas que no pueden percibir ciertas características sensoriales.",
      howToMeet: [
        "No uses solo color para transmitir información",
        "No uses solo ubicación visual (ej: 'botón de la derecha')",
        "Proporciona instrucciones textuales además de indicadores visuales",
        "Usa múltiples señales (color + icono + texto)"
      ],
      sufficientTechniques: [
        { id: "G96", description: "Proporcionar identificación textual de elementos identificados solo sensorialmente" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F14", description: "Identificar contenido solo por su forma o ubicación" },
        { id: "F26", description: "Usar solo una presentación visual para transmitir información" }
      ],
      resources: [
        { title: "Understanding 1.3.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics" }
      ]
    }
  ]
});

// Pauta 1.4 - Distinguible
wcagData.principles[0].guidelines.push({
  id: "distinguishable",
  number: "1.4",
  name: "Distinguible",
  description: "Facilita a los usuarios ver y oír el contenido, incluyendo la separación entre el primer plano y el fondo.",
  criteria: [
    {
      id: "use-of-color",
      number: "1.4.1",
      name: "Uso del color",
      level: "A",
      definition: "El color no se usa como único medio visual para transmitir información, indicar una acción, solicitar una respuesta o distinguir un elemento visual.",
      queSignifica: "No uses SOLO el color para comunicar algo importante. Siempre combina el color con otro indicador visual (texto, icono, subrayado, negrita, etc.).\n\nEjemplos comunes:\n- Errores en formularios: no solo bordes rojos, también un icono ❌ y mensaje de error\n- Enlaces: no solo cambio de color, también subrayado\n- Gráficos: no solo líneas de diferentes colores, también diferentes estilos (sólida, punteada, guiones)\n\nBeneficia a: Personas con daltonismo, personas ciegas, usuarios de pantallas monocromáticas.",
      purpose: "Asegura que la información no se pierda para usuarios que no pueden distinguir ciertos colores.",
      howToMeet: [
        "Usa texto además de color para transmitir información",
        "Usa iconos o patrones además de color",
        "Asegura que los enlaces se distinguen por algo más que el color",
        "Usa bordes, subrayado o negrita además de color"
      ],
      sufficientTechniques: [
        { id: "G14", description: "Asegurar que la información transmitida por diferencias de color también está disponible en texto" },
        { id: "G205", description: "Incluir una señal textual cuando el color se usa para transmitir información" },
        { id: "G182", description: "Asegurar que señales visuales adicionales están disponibles cuando se usan diferencias de color" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F13", description: "Tener una alternativa textual que no incluye información transmitida por diferencias de color" },
        { id: "F73", description: "Crear enlaces que no se distinguen visualmente del texto circundante sin una señal no basada en color" },
        { id: "F81", description: "Identificar campos de formulario requeridos o de error solo con color" }
      ],
      resources: [
        { title: "Understanding 1.4.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color" }
      ]
    },
    {
      id: "audio-control",
      number: "1.4.2",
      name: "Control del audio",
      level: "A",
      definition: "Si el audio en una página web suena automáticamente durante más de 3 segundos, se proporciona un mecanismo para pausar o detener el audio, o un mecanismo para controlar el volumen del audio independientemente del nivel de volumen general del sistema.",
      queSignifica: "NO reproduzcas audio automáticamente cuando se carga una página, o si lo haces, que dure menos de 3 segundos o proporciona un botón de pausa/silenciar muy visible.\n\nRazón: Usuarios de lectores de pantalla necesitan oír su lector. Si hay audio de fondo, no pueden escuchar las instrucciones del lector.\n\nError común: Vídeos de fondo que se reproducen automáticamente con sonido.",
      purpose: "Permite a los usuarios de lectores de pantalla escuchar su lector sin interferencia de audio de fondo.",
      howToMeet: [
        "Proporciona un botón de pausa/detener para audio que se reproduce automáticamente",
        "Proporciona un control de volumen independiente",
        "No reproduzcas audio automáticamente por más de 3 segundos"
      ],
      sufficientTechniques: [
        { id: "G60", description: "Reproducir un sonido que se apaga automáticamente en tres segundos o menos" },
        { id: "G170", description: "Proporcionar un control cerca del inicio de la página web que apaga los sonidos" },
        { id: "G171", description: "Reproducir sonidos solo a petición del usuario" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F23", description: "Reproducir un sonido más de 3 segundos sin un mecanismo para pausarlo o detenerlo" },
        { id: "F93", description: "Reproducir un sonido automáticamente sin proporcionar un mecanismo para pausarlo o detenerlo" }
      ],
      resources: [
        { title: "Understanding 1.4.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/audio-control" }
      ]
    }
  ]
});

// ========== PRINCIPIO 2: OPERABLE ==========

// Pauta 2.1 - Accesible por teclado
wcagData.principles[1].guidelines.push({
  id: "keyboard-accessible",
  number: "2.1",
  name: "Accesible por teclado",
  description: "Haz que toda la funcionalidad esté disponible desde un teclado.",
  criteria: [
    {
      id: "keyboard",
      number: "2.1.1",
      name: "Teclado",
      level: "A",
      definition: "Toda la funcionalidad del contenido es operable a través de una interfaz de teclado sin que se requiera una cadencia específica para cada pulsación de las teclas, excepto cuando la función interna requiere una entrada que depende del trazado de los movimientos del usuario y no solo de los puntos inicial y final.",
      queSignifica: "TODO debe funcionar con teclado, sin necesidad de ratón. Personas con discapacidad motriz usan solo teclado (o dispositivos que simulan teclado).\n\n**Prueba básica**: Intenta usar tu sitio SIN ratón. Solo con Tab, Enter, Espacio, flechas. Si algo no funciona, incumples este criterio.\n\nErrores comunes: Menús que solo abren con hover, botones que solo responden a click (no a Enter/Espacio), contenido que requiere arrastrar sin alternativa de teclado.",
      purpose: "Permite a personas que no pueden usar un ratón acceder a toda la funcionalidad mediante teclado.",
      howToMeet: [
        "Asegura que todos los controles interactivos son accesibles con Tab",
        "Permite activar controles con Enter o Espacio",
        "No uses eventos solo de ratón (onmouseover, onclick sin teclado)",
        "Proporciona alternativas de teclado para funcionalidad de arrastrar y soltar"
      ],
      sufficientTechniques: [
        { id: "G202", description: "Asegurar control por teclado para toda la funcionalidad" },
        { id: "H91", description: "Usar controles de formulario HTML y enlaces" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F54", description: "Usar solo eventos específicos de dispositivo de puntero" },
        { id: "F55", description: "Usar script para eliminar el foco cuando el foco es recibido" },
        { id: "F42", description: "Emular enlaces de forma que no son operables por teclado" }
      ],
      resources: [
        { title: "Understanding 2.1.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard" }
      ]
    },
    {
      id: "no-keyboard-trap",
      number: "2.1.2",
      name: "Sin trampas para el foco del teclado",
      level: "A",
      definition: "Si es posible mover el foco a un componente de la página usando una interfaz de teclado, entonces el foco se puede quitar de ese componente usando solo la interfaz de teclado y, si se requiere algo más que las teclas de flecha o tabulación, se informa al usuario del método para mover el foco.",
      queSignifica: "No puedes 'atrapar' al usuario en una parte de la página. Si el foco entra en un componente, el usuario debe poder salir con teclado.\n\nEjemplo común: Modal que se abre pero no se puede cerrar con Escape. Usuario queda atrapado en el modal.\n\nSolución: Permite cerrar modales con Escape, asegura que Tab funciona dentro y fuera de componentes.",
      purpose: "Asegura que los usuarios de teclado no queden atrapados en una sección del contenido.",
      howToMeet: [
        "Asegura que el foco puede moverse fuera de todos los componentes",
        "Si usas un modal, permite cerrarlo con Escape",
        "Documenta cualquier método no estándar para mover el foco",
        "Evita plugins que crean trampas de teclado"
      ],
      sufficientTechniques: [
        { id: "G21", description: "Asegurar que los usuarios no quedan atrapados en el contenido" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F10", description: "Combinar múltiples archivos de contenido en uno que crea una trampa de teclado" }
      ],
      resources: [
        { title: "Understanding 2.1.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap" }
      ]
    },
    {
      id: "character-key-shortcuts",
      number: "2.1.4",
      name: "Atajos de teclado de caracteres",
      level: "A",
      definition: "Si se implementa un atajo de teclado en el contenido usando solo letras, signos de puntuación, números o símbolos, entonces al menos una de las siguientes afirmaciones es verdadera: Desactivar, Reasignar, Activo solo en el foco.",
      queSignifica: "No uses atajos de UN SOLO carácter (ej: presionar 's' para buscar) que estén activos globalmente en toda la página.\n\nProblema: Usuarios de entrada por voz dicen letras/palabras que activan atajos accidentalmente.\n\nSoluciones: 1) Usa Ctrl+S en lugar de solo S, 2) Permite desactivar atajos, 3) Activa atajos solo cuando el componente tiene foco.",
      purpose: "Evita que los atajos de teclado interfieran con tecnologías de asistencia o entrada por voz.",
      howToMeet: [
        "Permite a los usuarios desactivar atajos de un solo carácter",
        "Permite reasignar atajos a combinaciones con modificadores",
        "Activa atajos solo cuando el componente relevante tiene el foco"
      ],
      sufficientTechniques: [
        { id: "G217", description: "Proporcionar un mecanismo para permitir a los usuarios reasignar o desactivar atajos de teclado de caracteres" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F99", description: "Implementar atajos de teclado de caracteres que no pueden ser desactivados o reasignados" }
      ],
      resources: [
        { title: "Understanding 2.1.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts" }
      ]
    }
  ]
});

// Pauta 2.2 - Tiempo suficiente
wcagData.principles[1].guidelines.push({
  id: "enough-time",
  number: "2.2",
  name: "Tiempo suficiente",
  description: "Proporciona a los usuarios el tiempo suficiente para leer y usar el contenido.",
  criteria: [
    {
      id: "timing-adjustable",
      number: "2.2.1",
      name: "Tiempo ajustable",
      level: "A",
      definition: "Para cada límite de tiempo impuesto por el contenido, se cumple al menos uno de los siguientes casos: Apagar, Ajustar, Extender, Excepción de tiempo real, Excepción esencial, Excepción de 20 horas.",
      queSignifica: "Si estableces un límite de tiempo (ej: sesión expira en 15 minutos, formulario se borra después de X tiempo), el usuario debe poder:\n\n1. **Apagarlo** antes de encontrarlo, O\n2. **Ajustarlo** a al menos 10x el tiempo por defecto, O\n3. **Extenderlo** fácilmente cuando está por expirar (con al menos 20 segundos de advertencia).\n\nPersonas con discapacidades cognitivas o motoras necesitan más tiempo.",
      purpose: "Permite a personas que necesitan más tiempo completar tareas sin perder su trabajo.",
      howToMeet: [
        "Permite a los usuarios desactivar límites de tiempo",
        "Permite ajustar el límite de tiempo antes de encontrarlo",
        "Advierte a los usuarios antes de que expire el tiempo y permite extenderlo",
        "Proporciona al menos 10 veces el tiempo predeterminado para extender"
      ],
      sufficientTechniques: [
        { id: "G133", description: "Proporcionar una casilla de verificación en la primera página de un formulario multipágina que permite a los usuarios solicitar un límite de tiempo de sesión más largo" },
        { id: "G198", description: "Proporcionar una forma para que el usuario solicite más tiempo" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F40", description: "Usar meta refresh con un límite de tiempo" },
        { id: "F41", description: "Usar meta refresh para recargar la página" },
        { id: "F58", description: "Usar una técnica del lado del servidor para expirar automáticamente la sesión del usuario" }
      ],
      resources: [
        { title: "Understanding 2.2.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable" }
      ]
    },
    {
      id: "pause-stop-hide",
      number: "2.2.2",
      name: "Pausar, detener, ocultar",
      level: "A",
      definition: "Para información en movimiento, parpadeante, desplazándose o actualizándose automáticamente, se cumple lo siguiente: Movimiento, parpadeo, desplazamiento, Actualización automática.",
      purpose: "Permite a los usuarios leer contenido sin distracciones de movimiento o actualizaciones.",
      queSignifica: "Si tienes contenido que se MUEVE, PARPADEA o se ACTUALIZA automáticamente (como carruseles, noticias en vivo, animaciones), el usuario DEBE poder pausarlo, detenerlo u ocultarlo.\n\n¿Por qué? Imagina intentar leer un texto mientras algo parpadea al lado. Para personas con:\n- TDAH o problemas de atención: El movimiento constante es una distracción imposible de ignorar\n- Lectores de pantalla: Necesitan tiempo para leer sin que el contenido cambie\n- Epilepsia fotosensible: Los parpadeos pueden provocar ataques\n- Problemas cognitivos: El movimiento dificulta la comprensión\n\nEXCEPCIONES:\n- Si el movimiento dura MENOS de 5 segundos, está bien\n- Si es esencial para la funcionalidad (ej: un medidor en tiempo real)\n\nEjemplo común: Un carrusel de noticias que cambia cada 3 segundos SIN controles para pausarlo = FALLA. Solución: Añade botones de play/pausa, o haz que se pause al pasar el ratón.",
      howToMeet: [
        "Proporciona un mecanismo para pausar contenido en movimiento",
        "Proporciona un mecanismo para detener actualizaciones automáticas",
        "No uses contenido parpadeante que dure más de 5 segundos",
        "Permite a los usuarios ocultar contenido en movimiento"
      ],
      sufficientTechniques: [
        { id: "G4", description: "Permitir que el contenido se pause y se reinicie desde donde se pausó" },
        { id: "G11", description: "Crear contenido que parpadea durante menos de 5 segundos" },
        { id: "G186", description: "Usar un control en la página web que detiene el movimiento, parpadeo o actualización automática" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F16", description: "Incluir contenido desplazándose que no se puede pausar" },
        { id: "F47", description: "Usar el elemento blink" },
        { id: "F4", description: "Usar text-decoration:blink sin un mecanismo para detenerlo" }
      ],
      resources: [
        { title: "Understanding 2.2.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide" }
      ]
    }
  ]
});

// Pauta 2.3 - Convulsiones y reacciones físicas
wcagData.principles[1].guidelines.push({
  id: "seizures-and-physical-reactions",
  number: "2.3",
  name: "Convulsiones y reacciones físicas",
  description: "No diseñes contenido de un modo que se sepa podría provocar ataques, espasmos o convulsiones.",
  criteria: [
    {
      id: "three-flashes-or-below-threshold",
      number: "2.3.1",
      name: "Umbral de tres destellos o menos",
      level: "A",
      definition: "Las páginas web no contienen nada que destelle más de tres veces en un segundo, o el destello está por debajo de los umbrales de destello general y de destello rojo.",
      purpose: "Previene ataques epilépticos causados por contenido que destella.",
      queSignifica: "NUNCA pongas contenido que DESTELLE más de 3 veces por segundo. Esto NO es negociable. Puede causar ataques epilépticos que son potencialmente MORTALES.\n\n¿Qué es un destello? Un cambio rápido entre colores muy contrastados (especialmente rojo) o entre luz y oscuridad.\n\nEjemplos PELIGROSOS:\n- Luces estroboscópicas en animaciones\n- Efectos de 'alarma' con parpadeos rojos rápidos\n- Transiciones rápidas entre negro y blanco\n- GIFs con destellos rápidos\n\nLa epilepsia fotosensible afecta aproximadamente al 3% de personas con epilepsia. Los destellos entre 15-20 Hz son los MÁS peligrosos.\n\nREGLA DE ORO: Si algo destella rápidamente, ELIMÍNALO o redúcelo a máximo 3 veces por segundo. Mejor aún: NO uses destellos en absoluto. Hay formas más elegantes de llamar la atención.\n\nHerramientas como PEAT (Photosensitive Epilepsy Analysis Tool) pueden analizar tu contenido para detectar destellos peligrosos.",
      howToMeet: [
        "Evita contenido que destelle más de tres veces por segundo",
        "Si usas destellos, asegúrate de que están por debajo de los umbrales",
        "Usa herramientas para analizar contenido que destella",
        "Proporciona advertencias para contenido que podría causar convulsiones"
      ],
      sufficientTechniques: [
        { id: "G19", description: "Asegurar que ningún componente del contenido destella más de tres veces en un segundo" },
        { id: "G176", description: "Mantener el área de destello suficientemente pequeña" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F3", description: "Incluir contenido que destella más de tres veces por segundo" }
      ],
      resources: [
        { title: "Understanding 2.3.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold" }
      ]
    }
  ]
});

// Pauta 2.4 - Navegable
wcagData.principles[1].guidelines.push({
  id: "navigable",
  number: "2.4",
  name: "Navegable",
  description: "Proporciona medios para ayudar a los usuarios a navegar, encontrar contenido y determinar dónde se encuentran.",
  criteria: [
    {
      id: "bypass-blocks",
      number: "2.4.1",
      name: "Evitar bloques",
      level: "A",
      definition: "Existe un mecanismo para evitar bloques de contenido que se repiten en múltiples páginas web.",
      purpose: "Permite a usuarios de teclado y lectores de pantalla saltar contenido repetitivo.",
      queSignifica: "Imagina tener que escuchar los mismos 50 enlaces del menú de navegación EN CADA PÁGINA antes de llegar al contenido que realmente quieres leer. Eso es lo que viven usuarios de lectores de pantalla sin este criterio.\n\n¿La solución? Proporciona un ATAJO para saltar bloques repetitivos (menú, header, sidebar) e ir directo al contenido principal.\n\nFormas de cumplirlo:\n1. **'Skip to main content' link**: Un enlace al inicio de la página que salta al contenido principal\n2. **Landmarks ARIA**: <main>, <nav>, <aside> permiten a lectores saltar entre secciones\n3. **Encabezados correctos**: <h1>, <h2>, etc. permiten navegar por estructura\n\nPrueba: Intenta navegar tu sitio SOLO con TAB. ¿Cuántas veces debes presionar TAB para llegar al contenido? Si son más de 3-4, necesitas un 'skip link'.\n\nEl enlace 'skip' puede ser invisible hasta recibir foco (para no molestar a usuarios de ratón), pero DEBE aparecer cuando recibe foco de teclado.",
      howToMeet: [
        "Proporciona enlaces de salto al contenido principal",
        "Usa encabezados para estructurar el contenido",
        "Usa landmarks ARIA (main, nav, aside, etc.)",
        "Agrupa bloques repetitivos y proporciona un mecanismo para saltarlos"
      ],
      sufficientTechniques: [
        { id: "G1", description: "Añadir un enlace en la parte superior de cada página que va directamente al área de contenido principal" },
        { id: "G123", description: "Añadir un enlace al principio de un bloque de contenido repetido para ir al final del bloque" },
        { id: "G124", description: "Añadir enlaces en la parte superior de la página a cada área del contenido" }
      ],
      advisoryTechniques: [],
      failures: [],
      resources: [
        { title: "Understanding 2.4.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks" }
      ]
    },
    {
      id: "page-titled",
      number: "2.4.2",
      name: "Titulado de páginas",
      level: "A",
      definition: "Las páginas web tienen títulos que describen su tema o propósito.",
      purpose: "Ayuda a los usuarios a identificar y navegar entre páginas.",
      queSignifica: "Cada página DEBE tener un <title> descriptivo y único. Parece obvio, pero ¿sabes cuántos sitios tienen 'Página sin título' o el mismo título en TODAS las páginas?\n\n¿Por qué importa tanto?\n- Lectores de pantalla lo ANUNCIAN primero al cargar la página\n- Aparece en pestañas del navegador (intenta distinguir 15 pestañas con 'Home')\n- Aparece en resultados de búsqueda\n- Se guarda en favoritos\n- Se usa en historial del navegador\n\nFormato recomendado: **Tema Específico - Sección - Nombre del Sitio**\n\nEjemplos:\n✓ 'Zapatillas Running Nike - Calzado - Tienda Deportiva'\n✗ 'Home'\n✗ 'Tienda Deportiva' (en todas las páginas)\n✗ 'Página 1'\n\nCONSEJO: Pon la información MÁS específica PRIMERO. Si alguien tiene 20 pestañas abiertas, solo verá las primeras palabras del título. 'Nike Air Max...' es más útil que 'Tienda Deportiva - Calzado - Nike...'.",
      howToMeet: [
        "Proporciona un elemento title descriptivo en cada página",
        "Usa títulos únicos para cada página",
        "Coloca la información más específica primero en el título",
        "Incluye el nombre del sitio al final del título"
      ],
      sufficientTechniques: [
        { id: "G88", description: "Proporcionar títulos descriptivos para páginas web" },
        { id: "H25", description: "Proporcionar un título usando el elemento title" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F25", description: "Título de una página web que no identifica el contenido" }
      ],
      resources: [
        { title: "Understanding 2.4.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/page-titled" }
      ]
    },
    {
      id: "focus-order",
      number: "2.4.3",
      name: "Orden del foco",
      level: "A",
      definition: "Si una página web puede navegarse de forma secuencial y las secuencias de navegación afectan al significado o funcionamiento, los componentes que pueden recibir el foco lo hacen en un orden que conserva el significado y la operabilidad.",
      purpose: "Asegura que la navegación por teclado sigue un orden lógico.",
      queSignifica: "Cuando navegas con TAB, el foco debe moverse en un orden que TENGA SENTIDO. Si lees de izquierda a derecha, el foco debería seguir ese patrón, no saltar aleatoriamente por toda la página.\n\nPrueba simple: Presiona TAB repetidamente en tu página. ¿El orden tiene sentido? ¿O el foco salta del header al footer, luego a mitad de página, luego al sidebar?\n\nCausas comunes de orden roto:\n- Usar **position: absolute** o **flexbox/grid** sin cuidado (el orden visual ≠ orden HTML)\n- Usar **tabindex positivo** (tabindex='5', tabindex='3') - ¡NUNCA hagas esto!\n- JavaScript que inserta elementos dinámicamente sin pensar en el orden\n\nSOLUCIÓN: El orden del foco sigue el orden del HTML. Si tu HTML está bien estructurado, el orden del foco será correcto.\n\nUSO CORRECTO de tabindex:\n- tabindex='0': Añade al orden natural\n- tabindex='-1': Permite foco programático, NO por TAB\n\nSi tu diseño visual difiere del HTML, considera: ¿tu HTML está semánticamente ordenado?",
      howToMeet: [
        "Ordena los elementos en el HTML en el orden de lectura lógico",
        "No uses tabindex con valores positivos",
        "Usa tabindex=\"0\" para añadir elementos al orden de tabulación natural",
        "Usa tabindex=\"-1\" para elementos que no deben recibir foco por teclado"
      ],
      sufficientTechniques: [
        { id: "G59", description: "Colocar los elementos interactivos en un orden que sigue secuencias y relaciones dentro del contenido" },
        { id: "H4", description: "Crear un orden de tabulación lógico a través de enlaces, controles de formulario y objetos" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F44", description: "Usar tabindex para crear un orden de tabulación que no preserva significado y operabilidad" },
        { id: "F85", description: "Usar dialogs o menús que no son adyacentes a su control de activación en el orden secuencial de navegación" }
      ],
      resources: [
        { title: "Understanding 2.4.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order" }
      ]
    },
    {
      id: "link-purpose-in-context",
      number: "2.4.4",
      name: "Propósito de los enlaces (en contexto)",
      level: "A",
      definition: "El propósito de cada enlace puede determinarse solo con el texto del enlace o con el texto del enlace junto con su contexto del enlace determinado por software, excepto cuando el propósito del enlace resultase ambiguo para los usuarios en general.",
      purpose: "Ayuda a los usuarios a entender el destino de los enlaces sin necesidad de contexto adicional.",
      queSignifica: "Los usuarios de lectores de pantalla pueden navegar escuchando una LISTA de todos los enlaces de la página. Imagina escuchar: 'clic aquí, clic aquí, más información, leer más, clic aquí, más información...'. ¿A dónde va cada enlace? IMPOSIBLE saberlo.\n\nEjemplos MALOS:\n✗ 'Haz clic aquí' (¿para qué?)\n✗ 'Más información' (¿sobre qué?)\n✗ 'Leer más' (¿qué cosa?)\n✗ 'Ver' (¿ver qué?)\n\nEjemplos BUENOS:\n✓ 'Descargar informe anual 2023 (PDF, 2MB)'\n✓ 'Ver política de privacidad'\n✓ 'Más información sobre envíos internacionales'\n\nSi el contexto es necesario, puede venir de:\n- El mismo párrafo que contiene el enlace\n- Un encabezado que precede al enlace\n- Una celda de tabla que contiene el enlace\n- El elemento de lista que contiene el enlace\n\nTRUCO: Si tienes múltiples 'Leer más', usa aria-label: <a href='...' aria-label='Leer más sobre accesibilidad web'>Leer más</a>",
      howToMeet: [
        "Usa texto de enlace descriptivo que tenga sentido fuera de contexto",
        "Evita texto de enlace genérico como 'clic aquí' o 'más información'",
        "Incluye el contexto en el texto del enlace cuando sea posible",
        "Usa aria-label o aria-labelledby para proporcionar contexto adicional"
      ],
      sufficientTechniques: [
        { id: "G91", description: "Proporcionar texto de enlace que describa el propósito del enlace" },
        { id: "H30", description: "Proporcionar texto de enlace que describa el propósito del enlace para elementos anchor" },
        { id: "H24", description: "Proporcionar alternativas textuales para el elemento area de mapas de imagen" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F63", description: "Proporcionar contexto de enlace solo en contenido que no está relacionado con el enlace" },
        { id: "F89", description: "Usar texto de enlace que no es descriptivo en múltiples enlaces" }
      ],
      resources: [
        { title: "Understanding 2.4.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context" }
      ]
    }
  ]
});

// Pauta 2.5 - Modalidades de entrada
wcagData.principles[1].guidelines.push({
  id: "input-modalities",
  number: "2.5",
  name: "Modalidades de entrada",
  description: "Facilita a los usuarios el uso de funcionalidades a través de diferentes entradas más allá del teclado.",
  criteria: [
    {
      id: "pointer-gestures",
      number: "2.5.1",
      name: "Gestos del puntero",
      level: "A",
      definition: "Toda la funcionalidad que usa gestos multipunto o basados en trazado para su operación puede operarse con un solo puntero sin un gesto basado en trazado, a menos que un gesto multipunto o basado en trazado sea esencial.",
      purpose: "Asegura que la funcionalidad es accesible para personas que no pueden realizar gestos complejos.",
      queSignifica: "Si tu aplicación requiere PELLIZCAR para hacer zoom, DESLIZAR con dos dedos, o DIBUJAR formas, DEBES ofrecer una alternativa con UN SOLO TOQUE simple.\\n\\n¿Por qué? Personas con:\\n- Temblores o falta de coordinación motriz fina\\n- Uso de una sola mano\\n- Dispositivos de asistencia (puntero de boca, varilla)\\n- Artritis o movilidad reducida\\n\\n...NO pueden hacer gestos complejos.\\n\\nEjemplos de gestos COMPLEJOS:\\n- Pellizcar para zoom (usa + y - botones)\\n- Deslizar con 2 dedos para scroll horizontal (usa flechas o scrollbar)\\n- Arrastrar para reordenar (usa botones arriba/abajo)\\n- Dibujar forma específica para desbloquear (usa PIN o botón)\\n\\nEXCEPCIÓN: Si el gesto es ESENCIAL (ej: app para enseñar a firmar), está permitido. Pero piénsalo dos veces: ¿realmente es esencial o solo es más 'cool'?\\n\\nREGLA: Por cada gesto complejo, ofrece botones o controles simples que hagan lo mismo.",
      howToMeet: [
        "Proporciona alternativas de un solo toque para gestos multipunto",
        "Proporciona botones o controles para funcionalidad de arrastrar",
        "Evita requerir gestos de trazado complejos",
        "Proporciona alternativas simples para pellizcar, deslizar, etc."
      ],
      sufficientTechniques: [
        { id: "G215", description: "Proporcionar controles para lograr el mismo resultado que gestos basados en trazado o multipunto" },
        { id: "G216", description: "Proporcionar controles de un solo puntero para deslizar" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F105", description: "No proporcionar controles que no requieren gestos complejos" }
      ],
      resources: [
        { title: "Understanding 2.5.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures" }
      ]
    },
    {
      id: "pointer-cancellation",
      number: "2.5.2",
      name: "Cancelación del puntero",
      level: "A",
      definition: "Para funcionalidad que puede operarse usando un solo puntero, se cumple al menos uno de los siguientes: Sin evento Down, Abortar o Deshacer, Reversión Up, Esencial.",
      purpose: "Previene la activación accidental de controles.",
      queSignifica: "Los controles NO deben activarse en el momento que PRESIONAS (mousedown/touchstart), sino cuando SUELTAS (mouseup/touchend). ¿Por qué? Porque permite CANCELAR.\\n\\nEscenario común: Vas a presionar un botón, pero tu dedo/ratón se resbala. Si el botón se activa al presionar, ya es tarde. Si se activa al soltar, puedes MOVER el puntero fuera del botón antes de soltar = cancelado.\\n\\nEsto beneficia a:\\n- Personas con temblores o control motor impreciso\\n- Usuarios de pantallas táctiles (fácil presionar sin querer)\\n- Personas que usan dispositivos de asistencia\\n\\nREGLA: Usa 'click' o 'mouseup', NO 'mousedown'\\n\\n✓ BIEN: button.addEventListener('click', ...);\\n✗ MAL: button.addEventListener('mousedown', ...);\\n\\nEXCEPCIÓN: Funciones donde down es esencial:\\n- Tocar teclas de piano virtual (necesita respuesta inmediata)\\n- Juegos de acción rápida\\n- Emular hardware específico\\n\\nPero incluso en juegos, considera permitir 'deshacer' o confirmar acciones críticas como 'eliminar personaje'.",
      howToMeet: [
        "Usa el evento mouseup o touchend en lugar de mousedown o touchstart",
        "Permite a los usuarios cancelar la acción moviendo el puntero fuera del control",
        "Proporciona confirmación para acciones importantes",
        "Permite deshacer acciones completadas"
      ],
      sufficientTechniques: [
        { id: "G210", description: "Asegurar que las acciones de arrastrar y soltar pueden cancelarse" },
        { id: "G212", description: "Usar controles nativos para asegurar que la funcionalidad se activa en el evento up" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F101", description: "Activar un control en el evento down sin proporcionar un mecanismo para abortar" }
      ],
      resources: [
        { title: "Understanding 2.5.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation" }
      ]
    },
    {
      id: "label-in-name",
      number: "2.5.3",
      name: "Etiqueta en el nombre",
      level: "A",
      definition: "Para componentes de interfaz de usuario con etiquetas que incluyen texto o imágenes de texto, el nombre contiene el texto que se presenta visualmente.",
      purpose: "Asegura que el nombre accesible coincide con la etiqueta visible para usuarios de entrada por voz.",
      queSignifica: "El texto VISIBLE de un botón/enlace debe coincidir con su nombre ACCESIBLE. ¿Por qué? Usuarios de control por voz (Dragon NaturallySpeaking, Voice Control) dicen lo que VEN para activar controles.\n\nEjemplo PROBLEMA:\nVisual: 'Comprar ahora'\naria-label: 'Añadir producto al carrito de compras'\n\nUsuario dice: 'Hacer clic en Comprar ahora' → NO funciona porque el nombre accesible es diferente.\n\nSOLUCIÓN: El nombre accesible debe EMPEZAR con el texto visible:\n✓ Visual: 'Comprar'\n  aria-label: 'Comprar iPhone 15 Pro'\n\n✗ Visual: 'Buscar'\n  aria-label: 'Introduzca término de búsqueda' (no contiene 'Buscar')\n\nREGLA: Si tiene texto visible, ese texto DEBE estar en el nombre accesible. Mejor aún: usa SOLO el texto visible sin aria-label extra.\n\nProblema común: Botones con iconos donde aria-label ignora el texto visible.",
      howToMeet: [
        "Usa el texto visible como parte del nombre accesible",
        "Coloca el texto visible al principio del nombre accesible",
        "Evita usar aria-label que contradiga la etiqueta visible",
        "Asegura que el texto del botón coincide con su nombre accesible"
      ],
      sufficientTechniques: [
        { id: "G208", description: "Incluir el texto de la etiqueta visible como parte del nombre accesible" },
        { id: "G211", description: "Hacer coincidir el nombre accesible con la etiqueta visible" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F96", description: "El nombre accesible no contiene el texto visible de la etiqueta" }
      ],
      resources: [
        { title: "Understanding 2.5.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/label-in-name" }
      ]
    },
    {
      id: "motion-actuation",
      number: "2.5.4",
      name: "Activación por movimiento",
      level: "A",
      definition: "La funcionalidad que puede operarse por movimiento del dispositivo o movimiento del usuario también puede operarse por componentes de interfaz de usuario y responder al movimiento puede deshabilitarse para prevenir activación accidental, excepto cuando: Interfaz soportada, Esencial.",
      purpose: "Permite a personas que no pueden realizar movimientos físicos usar la funcionalidad.",
      queSignifica: "Si tu app se controla AGITANDO el teléfono, INCLINÁNDOLO, o con GESTOS en el aire, DEBES ofrecer botones normales también. Y debe haber opción para DESACTIVAR el control por movimiento.\n\n¿Por qué?\n- Personas en sillas de ruedas (teléfono montado)\n- Temblores involuntarios (activarían funciones sin querer)\n- Teléfonos en soportes fijos\n- Usuarios con movilidad reducida\n\nEjemplos:\n✗ Agitar para deshacer (solo) → Añade botón 'Deshacer'\n✗ Inclinar para avanzar página → Añade botones < >\n✗ Levantar para activar (proximity sensor) → Añade botón alternativo\n\nIMP: Incluye opción en Configuración: [☐] Desactivar control por movimiento\n\nEXCEPCIÓN: Si el movimiento es ESENCIAL (ej: app de nivel/burbuja, podómetro), permitido. Pero casi nunca es realmente esencial.",
      howToMeet: [
        "Proporciona controles de interfaz además de activación por movimiento",
        "Permite a los usuarios desactivar la activación por movimiento",
        "Proporciona configuración para ajustar la sensibilidad del movimiento",
        "Usa confirmación para acciones activadas por movimiento"
      ],
      sufficientTechniques: [
        { id: "G213", description: "Proporcionar controles convencionales y una configuración de aplicación para activación por movimiento" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F106", description: "No proporcionar controles de interfaz de usuario para funcionalidad activada por movimiento" }
      ],
      resources: [
        { title: "Understanding 2.5.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation" }
      ]
    }
  ]
});

// ========== PRINCIPIO 3: COMPRENSIBLE ==========

// Pauta 3.1 - Legible
wcagData.principles[2].guidelines.push({
  id: "readable",
  number: "3.1",
  name: "Legible",
  description: "Haz que el contenido textual resulte legible y comprensible.",
  criteria: [
    {
      id: "language-of-page",
      number: "3.1.1",
      name: "Idioma de la página",
      level: "A",
      definition: "El idioma predeterminado de cada página web puede determinarse por software.",
      purpose: "Permite a los lectores de pantalla y otras tecnologías de asistencia presentar el contenido correctamente.",
      queSignifica: "Declara el IDIOMA de tu página con el atributo 'lang' en el <html>. Parece trivial pero es CRÍTICO.\n\n¿Por qué? Los lectores de pantalla necesitan saber el idioma para:\n- Pronunciar correctamente las palabras\n- Usar el sintetizador de voz correcto\n- Aplicar las reglas fonéticas adecuadas\n\nSin lang: El lector intentará leer español con pronunciación inglesa = INCOMPRENSIBLE.\n\nEjemplo:\n<html lang='es'>  ← español\n<html lang='en'>  ← inglés\n<html lang='fr'>  ← francés\n<html lang='es-MX'>  ← español México (opcional especificar región)\n\nCódigos según ISO 639-1. Dos letras minúsculas.\n\nSi tienes secciones en OTRO idioma dentro de la página, usa lang en ese elemento: <p lang='en'>This paragraph is in English</p>\n\nSIN lang en <html> = FALLA nivel A. Fácil de arreglar.",
      howToMeet: [
        "Usa el atributo lang en el elemento html",
        "Especifica el código de idioma correcto (ej: lang=\"es\" para español)",
        "Usa códigos de idioma válidos según BCP 47",
        "Incluye el código de región si es relevante (ej: lang=\"es-MX\")"
      ],
      sufficientTechniques: [
        { id: "H57", description: "Usar el atributo lang en el elemento html" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F3", description: "No identificar el idioma predeterminado del documento" }
      ],
      resources: [
        { title: "Understanding 3.1.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/language-of-page" }
      ]
    }
  ]
});

// Pauta 3.2 - Predecible
wcagData.principles[2].guidelines.push({
  id: "predictable",
  number: "3.2",
  name: "Predecible",
  description: "Haz que las páginas web aparezcan y operen de manera predecible.",
  criteria: [
    {
      id: "on-focus",
      number: "3.2.1",
      name: "Al recibir el foco",
      level: "A",
      definition: "Cuando cualquier componente de interfaz de usuario recibe el foco, no inicia un cambio de contexto.",
      purpose: "Asegura que recibir el foco no cause cambios inesperados que desorienten a los usuarios.",
      queSignifica: "Cuando un elemento recibe FOCO (con TAB o al hacer clic), NO debe pasar nada RARO. No ventanas emergentes, no cambios de página, no envío de formularios.\n\n¿Qué es 'cambio de contexto'?\n- Abrir nueva ventana/pestaña\n- Cambiar de página\n- Mover el foco a otro lugar\n- Cambiar contenido que altera el significado de la página\n\nEjemplo MAL:\ninput.addEventListener('focus', () => {\n  window.open('ayuda.html'); // ¡NO!\n});\n\nEjemplo BIEN:\nUsa 'click' o 'change', NO 'focus'\n\n¿Por qué importa? Usuarios de teclado/lectores navegan con TAB. Si cada campo que recibe foco hace algo inesperado, es CAOS. Personas con problemas cognitivos o de atención se desorientan completamente.\n\nREGLA: El foco solo debe hacer visible el elemento (outline/borde). Acciones deben requerir activación EXPLÍCITA (click, Enter, cambio de valor).",
      howToMeet: [
        "No abras nuevas ventanas automáticamente al recibir el foco",
        "No envíes formularios automáticamente al recibir el foco",
        "No cambies el foco automáticamente a otro control",
        "Usa eventos onclick o onchange en lugar de onfocus"
      ],
      sufficientTechniques: [
        { id: "G107", description: "Usar activate en lugar de focus como disparador para cambios de contexto" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F55", description: "Usar script para eliminar el foco cuando el foco es recibido" }
      ],
      resources: [
        { title: "Understanding 3.2.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/on-focus" }
      ]
    },
    {
      id: "on-input",
      number: "3.2.2",
      name: "Al recibir entradas",
      level: "A",
      definition: "Cambiar la configuración de cualquier componente de interfaz de usuario no provoca automáticamente un cambio de contexto a menos que el usuario haya sido advertido del comportamiento antes de usar el componente.",
      purpose: "Previene cambios inesperados cuando los usuarios interactúan con controles.",
      queSignifica: "NO envíes formularios o cambies de página AUTOMÁTICAMENTE cuando el usuario selecciona algo. Proporciona un botón de 'Enviar' o 'Aplicar'.\\n\\nEjemplo MAL (muy común):\\n<select onchange='window.location=this.value'>\\n  <option value='/page1'>Página 1</option>\\n  <option value='/page2'>Página 2</option>\\n</select>\\n¡Cambia de página al seleccionar! Usuarios de teclado no pueden explorar opciones sin activarlas.\\n\\nEjemplo BIEN:\\n<select>...</select>\\n<button>Ir</button>\\n\\nOtro ejemplo MAL: Filtros que se aplican automáticamente al cambiar. Usuarios con lectores pueden no darse cuenta de que el contenido cambió.\\n\\nEXCEPCIÓN: Está OK si ADVIERTES antes:\\n'Seleccionar un idioma cambiará la página automáticamente'\\n\\nREGLA: Los controles cambian VALORES. Los BOTONES cambian CONTEXTO. Sepáralos.",
      howToMeet: [
        "No envíes formularios automáticamente al seleccionar una opción",
        "Proporciona un botón de envío explícito",
        "Advierte a los usuarios si un control causará un cambio de contexto",
        "Usa botones para iniciar cambios de contexto, no cambios automáticos"
      ],
      sufficientTechniques: [
        { id: "G80", description: "Proporcionar un botón de envío para iniciar un cambio de contexto" },
        { id: "G13", description: "Describir qué sucederá antes de que un cambio a un control de formulario cause un cambio de contexto" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F36", description: "Lanzar automáticamente una nueva ventana cuando un usuario entra en un campo de texto sin advertencia previa" },
        { id: "F37", description: "Cambiar el contexto cuando el usuario sale de un campo de formulario" }
      ],
      resources: [
        { title: "Understanding 3.2.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/on-input" }
      ]
    }
  ]
});

// Pauta 3.3 - Entrada de datos asistida
wcagData.principles[2].guidelines.push({
  id: "input-assistance",
  number: "3.3",
  name: "Entrada de datos asistida",
  description: "Ayuda a los usuarios a evitar y corregir errores.",
  criteria: [
    {
      id: "error-identification",
      number: "3.3.1",
      name: "Identificación de errores",
      level: "A",
      definition: "Si se detecta automáticamente un error en la entrada de datos, el elemento erróneo se identifica y el error se describe al usuario mediante texto.",
      purpose: "Ayuda a los usuarios a identificar y corregir errores en formularios.",
      queSignifica: "Cuando un formulario tiene ERRORES, debes decir EXACTAMENTE qué está mal y DÓNDE. No basta con poner campos en rojo.\n\nMAL:\n[Campo rojo] (solo color, sin texto)\n'Hay errores en el formulario' (no dice cuáles)\n\nBIEN:\n'El campo Email es inválido: debe contener @'\n'El campo Teléfono está vacío'\n'La contraseña debe tener al menos 8 caracteres'\n\nRequisitos:\n1. Identifica el CAMPO con error (por nombre)\n2. Describe el PROBLEMA específico\n3. Usa TEXTO (no solo color/iconos)\n4. Coloca el mensaje CERCA del campo\n5. Usa aria-invalid='true' y aria-describedby\n\nEjemplo código:\n<label>Email: <input aria-invalid='true' aria-describedby='email-error'></label>\n<span id='email-error'>Formato inválido. Ejemplo: usuario@ejemplo.com</span>\n\nBonus: Muestra un RESUMEN de errores al inicio del formulario con enlaces a cada campo erróneo.",
      howToMeet: [
        "Proporciona mensajes de error claros y específicos",
        "Identifica el campo con error mediante texto",
        "Usa aria-invalid y aria-describedby para errores",
        "Coloca mensajes de error cerca del campo relevante",
        "Usa iconos además de color para indicar errores"
      ],
      sufficientTechniques: [
        { id: "G83", description: "Proporcionar descripciones textuales para identificar campos requeridos que no se completaron" },
        { id: "G84", description: "Proporcionar una descripción textual cuando el usuario proporciona información que no está en la lista de valores permitidos" },
        { id: "G85", description: "Proporcionar una descripción textual cuando la entrada del usuario cae fuera del formato o valores requeridos" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F81", description: "Identificar errores usando solo diferencias de color sin texto" },
        { id: "F82", description: "Identificar un campo de formulario requerido solo con color o presentación visual" }
      ],
      resources: [
        { title: "Understanding 3.3.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-identification" }
      ]
    },
    {
      id: "labels-or-instructions",
      number: "3.3.2",
      name: "Etiquetas o instrucciones",
      level: "A",
      definition: "Se proporcionan etiquetas o instrucciones cuando el contenido requiere entrada de datos por parte del usuario.",
      purpose: "Ayuda a los usuarios a entender qué información se requiere y en qué formato.",
      queSignifica: "CADA campo de formulario debe tener una ETIQUETA clara. Y si el formato es específico, explica cómo.\n\nMAL:\n[ ] (checkbox sin etiqueta)\n[_____] (campo sin indicar qué es)\nplaceholder='Nombre' (placeholder NO es etiqueta)\n\nBIEN:\n<label>Nombre completo: <input type='text'></label>\n<label>Fecha de nacimiento (DD/MM/AAAA): <input></label>\n<label>* Teléfono: <input type='tel'></label> (* = requerido)\n\nRequisitos:\n1. <label> asociado con <input> (usa 'for' o anida)\n2. Indica campos REQUERIDOS claramente (no solo con *)\n3. Explica FORMATOS esperados (fechas, teléfonos, etc.)\n4. Proporciona EJEMPLOS si es útil\n5. Agrupa campos relacionados con <fieldset> y <legend>\n\nPlaceholder NO cuenta como etiqueta porque:\n- Desaparece al escribir\n- Bajo contraste\n- No accesible a lectores en algunos casos\n\nUsa placeholder solo como hint ADICIONAL, nunca como única etiqueta.",
      howToMeet: [
        "Proporciona etiquetas claras para todos los campos de formulario",
        "Usa el elemento label asociado con inputs",
        "Proporciona instrucciones para formatos específicos",
        "Indica campos requeridos claramente",
        "Proporciona ejemplos de entrada válida"
      ],
      sufficientTechniques: [
        { id: "G131", description: "Proporcionar etiquetas descriptivas" },
        { id: "G89", description: "Proporcionar formato de datos esperado y ejemplo" },
        { id: "G184", description: "Proporcionar instrucciones textuales al principio de un formulario o conjunto de campos" },
        { id: "H44", description: "Usar elementos label para asociar etiquetas de texto con controles de formulario" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F82", description: "No proporcionar etiquetas de texto para controles de formulario" }
      ],
      resources: [
        { title: "Understanding 3.3.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions" }
      ]
    }
  ]
});

// ========== PRINCIPIO 4: ROBUSTO ==========

// Pauta 4.1 - Compatible
wcagData.principles[3].guidelines.push({
  id: "compatible",
  number: "4.1",
  name: "Compatible",
  description: "Maximiza la compatibilidad con las aplicaciones de usuario actuales y futuras, incluyendo las ayudas técnicas.",
  criteria: [
    {
      id: "parsing",
      number: "4.1.1",
      name: "Procesamiento",
      level: "A",
      definition: "En contenido implementado usando lenguajes de marcado, los elementos tienen etiquetas de apertura y cierre completas, los elementos están anidados de acuerdo a sus especificaciones, los elementos no contienen atributos duplicados, y cualquier ID es único, excepto cuando las especificaciones permiten estas características.",
      purpose: "Asegura que el contenido puede ser procesado correctamente por navegadores y tecnologías de asistencia.",
      queSignifica: "Tu HTML debe ser VÁLIDO. No etiquetas sin cerrar, no IDs duplicados, no atributos duplicados. Parece obvio pero muchos sitios fallan.\n\nProblemas comunes:\n✗ <div id='main'>...<div id='main'> (ID duplicado)\n✗ <input type='text' type='email'> (atributo duplicado)\n✗ <p><div></div></p> (anidación inválida)\n✗ <li>item (sin cerrar)\n✗ <br></br> (br es self-closing)\n\n¿Por qué importa? Navegadores son tolerantes y 'arreglan' HTML roto, pero tecnologías de asistencia pueden interpretarlo de forma DIFERENTE. Resultado: comportamiento impredecible.\n\nSolución: VALIDA tu HTML:\n- https://validator.w3.org/\n- Usa linter en tu editor\n- Revisa en DevTools\n\nNOTA: WCAG 2.2 relajó este criterio. Ya no es obligatorio para cumplir AA, pero sigue siendo BUENA PRÁCTICA. HTML válido = menos bugs de accesibilidad.",
      howToMeet: [
        "Valida el HTML con el validador del W3C",
        "Asegura que todas las etiquetas están correctamente cerradas",
        "No uses IDs duplicados en la misma página",
        "Anida elementos correctamente según las especificaciones HTML",
        "No uses atributos duplicados en el mismo elemento"
      ],
      sufficientTechniques: [
        { id: "G134", description: "Validar páginas web" },
        { id: "G192", description: "Cumplir completamente una especificación de DOCTYPE" },
        { id: "H88", description: "Usar HTML de acuerdo a la especificación" },
        { id: "H74", description: "Asegurar que las etiquetas de apertura y cierre se usan de acuerdo a la especificación" },
        { id: "H93", description: "Asegurar que los valores de id son únicos en una página web" },
        { id: "H94", description: "Asegurar que los elementos no contienen atributos duplicados" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F70", description: "No proporcionar alternativas textuales para controles de formulario que no tienen etiquetas visibles" },
        { id: "F77", description: "Duplicar valores de id en la misma página" }
      ],
      resources: [
        { title: "Understanding 4.1.1", url: "https://www.w3.org/WAI/WCAG22/Understanding/parsing" }
      ]
    },
    {
      id: "name-role-value",
      number: "4.1.2",
      name: "Nombre, función, valor",
      level: "A",
      definition: "Para todos los componentes de interfaz de usuario, el nombre y la función pueden ser determinados por software; los estados, propiedades y valores que pueden ser establecidos por el usuario pueden ser establecidos por software; y la notificación de cambios a estos elementos está disponible para las aplicaciones de usuario, incluyendo las ayudas técnicas.",
      purpose: "Asegura que las tecnologías de asistencia pueden identificar y operar controles de interfaz.",
      queSignifica: "CADA elemento interactivo debe tener: NOMBRE (qué es), ROL (tipo de control), VALOR/ESTADO (qué hace ahora). Lectores de pantalla necesitan esta info.\n\nHTML nativo lo hace automáticamente:\n<button>Guardar</button>\n- NOMBRE: 'Guardar'\n- ROL: 'botón'\n- ESTADO: presionable\n\nProblema: Controles PERSONALIZADOS con div/span:\n<div onclick='save()'>Guardar</div> ← El lector NO sabe que es un botón\n\nSolución con ARIA:\n<div role='button' tabindex='0' aria-label='Guardar' onclick='save()'>Guardar</div>\n\nEstados dinámicos necesitan actualizarse:\n<button aria-pressed='true'>Activado</button> (toggle button)\n<div role='tab' aria-selected='true'>Inicio</div>\n<button aria-expanded='false'>Menú</button> (cambia a true al abrir)\n\nREGLA DE ORO: Usa HTML NATIVO siempre que puedas (<button>, <input>, <select>). Si DEBES usar div/span, añade role, estados ARIA, y maneja teclado.\n\nCheckea con lector de pantalla: ¿Anuncia correctamente cada control?",
      howToMeet: [
        "Usa controles HTML nativos cuando sea posible",
        "Proporciona nombres accesibles con label, aria-label o aria-labelledby",
        "Usa roles ARIA apropiados para componentes personalizados",
        "Actualiza estados ARIA cuando cambian (aria-expanded, aria-checked, etc.)",
        "Asegura que los valores de controles son accesibles"
      ],
      sufficientTechniques: [
        { id: "G108", description: "Usar características de marcado para exponer el nombre y función de los controles de interfaz de usuario" },
        { id: "H91", description: "Usar controles de formulario HTML y enlaces" },
        { id: "H44", description: "Usar elementos label para asociar etiquetas de texto con controles de formulario" },
        { id: "ARIA14", description: "Usar aria-label para proporcionar una etiqueta invisible donde una etiqueta visible no puede usarse" },
        { id: "ARIA16", description: "Usar aria-labelledby para proporcionar un nombre para componentes de interfaz de usuario" }
      ],
      advisoryTechniques: [],
      failures: [
        { id: "F15", description: "Implementar componentes personalizados que no usan accesibilidad API para exponer nombre y función" },
        { id: "F20", description: "No actualizar texto alternativo cuando cambia la imagen" },
        { id: "F68", description: "Asociación incorrecta de controles de formulario con etiquetas" },
        { id: "F79", description: "Crear componentes de interfaz de usuario personalizados que no proporcionan notificación de cambios de estado" },
        { id: "F86", description: "No proporcionar nombres para cada parte de un control de formulario de varias partes" },
        { id: "F89", description: "Usar null alt en una imagen donde la imagen es el único contenido en un enlace" }
      ],
      resources: [
        { title: "Understanding 4.1.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/name-role-value" }
      ]
    }
  ]
});

// Añadir criterios AA a Pauta 1.3 - Adaptable
wcagData.principles[0].guidelines[2].criteria.push(
  {
    id: "orientation",
    number: "1.3.4",
    name: "Orientación",
    level: "AA",
    definition: "El contenido no restringe su vista y operación a una única orientación de pantalla, como vertical u horizontal, a menos que una orientación de pantalla específica sea esencial.",
    purpose: "Permite a los usuarios ver contenido en la orientación que prefieran o necesiten.",
    queSignifica: "NO bloquees la rotación del móvil/tablet. Tu sitio debe funcionar TANTO en vertical (portrait) como en horizontal (landscape).\n\n¿Por qué? Personas con:\n- Dispositivos montados en sillas de ruedas (orientación fija)\n- Tablets en soportes\n- Preferencia personal\n- Necesidad de magnificación (usan landscape para más ancho)\n\n...dependen de orientaciones específicas.\n\nMAL (JavaScript):\nscreen.orientation.lock('portrait'); // ¡NO!\n\nMAL (CSS):\n@media (orientation: landscape) {\n  body { display: none; } // ¡NO!\n}\n\nBIEN: Diseña con flexbox/grid que se adapte a AMBAS orientaciones.\n\nEXCEPCIÓN: Está OK bloquear si es ESENCIAL:\n- App de piano (necesita horizontal para teclas)\n- App de vista de cheque bancario\n- Juego que requiere orientación específica\n\nPero pregúntate: ¿realmente es esencial o solo más cómodo diseñarlo así?",
    howToMeet: [
      "No bloquees la orientación de pantalla con CSS o JavaScript",
      "Diseña contenido que funcione en ambas orientaciones",
      "Usa media queries para adaptar el diseño a diferentes orientaciones",
      "Solo restringe orientación cuando sea esencial (ej: aplicación de piano)"
    ],
    sufficientTechniques: [
      { id: "G214", description: "Usar controles nativos para asegurar que la funcionalidad está disponible en todas las orientaciones" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F97", description: "Bloquear la orientación de pantalla usando CSS o JavaScript" },
      { id: "F100", description: "Restringir la vista y operación a una única orientación sin que sea esencial" }
    ],
    resources: [
      { title: "Understanding 1.3.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/orientation" }
    ]
  },
  {
    id: "identify-input-purpose",
    number: "1.3.5",
    name: "Identificar el propósito de la entrada",
    level: "AA",
    definition: "El propósito de cada campo de entrada que recopila información sobre el usuario puede determinarse por software cuando: el campo de entrada sirve a un propósito identificado en la sección Propósitos de entrada para componentes de interfaz de usuario; y el contenido se implementa usando tecnologías con soporte para identificar el significado esperado de los datos de entrada del formulario.",
    purpose: "Permite a los navegadores y tecnologías de asistencia autocompletar campos de formulario.",
    queSignifica: "Usa el atributo 'autocomplete' en campos de formulario para que navegadores puedan AUTOCOMPLETAR datos del usuario. Facilita ENORMEMENTE la vida de personas con discapacidades cognitivas o motoras.\n\nEjemplo:\n<input type='text' autocomplete='name'>  ← Nombre completo\n<input type='email' autocomplete='email'>  ← Email\n<input type='tel' autocomplete='tel'>  ← Teléfono\n<input type='text' autocomplete='street-address'>  ← Dirección\n<input type='text' autocomplete='postal-code'>  ← Código postal\n\nBeneficios:\n- Personas con dislexia no tienen que reescribir\n- Personas con temblores no tienen que teclear mucho\n- Todos ahorran tiempo\n- Reduce errores de escritura\n\nLista completa de valores: https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill\n\n¡NO uses autocomplete='off' sin razón! Solo desactívalo para campos sensibles (contraseñas de un solo uso, códigos de seguridad).",
    howToMeet: [
      "Usa el atributo autocomplete en campos de formulario",
      "Usa valores apropiados de autocomplete (name, email, tel, etc.)",
      "Identifica el propósito de campos comunes de usuario",
      "Permite que los navegadores autocompleten información personal"
    ],
    sufficientTechniques: [
      { id: "H98", description: "Usar el atributo autocomplete de HTML5" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.3.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose" }
    ]
  }
);

// Añadir criterios AA a Pauta 1.4 - Distinguible
wcagData.principles[0].guidelines[3].criteria.push(
  {
    id: "contrast-minimum",
    number: "1.4.3",
    name: "Contraste (mínimo)",
    level: "AA",
    definition: "La presentación visual de texto e imágenes de texto tiene una relación de contraste de al menos 4.5:1, excepto para: Texto grande, Incidental, Logotipos.",
    purpose: "Asegura que el texto sea legible para personas con baja visión o deficiencias de visión del color.",
    queSignifica: "El texto debe tener SUFICIENTE CONTRASTE con su fondo. Es el criterio que MÁS sitios fallan.\n\nRequisitos:\n- Texto normal: mínimo 4.5:1\n- Texto grande (18pt o 14pt bold): mínimo 3:1\n\n¿Qué significa 4.5:1? Es un ratio matemático. Negro sobre blanco = 21:1 (perfecto). Gris claro sobre blanco = 2:1 (falla).\n\nEjemplos COMUNES que fallan:\n✗ #999 gris sobre #FFF blanco = 2.8:1 (muy común, FALLA)\n✗ #777 sobre #FFF = 4.5:1 (justo pasa)\n✓ #767676 sobre #FFF = 4.54:1 (pasa)\n✓ #595959 sobre #FFF = 7:1 (excelente)\n\nHerramientas IMPRESCINDIBLES:\n- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/\n- Chrome DevTools (inspeccionar elemento, ver ratio de contraste)\n\nProblema #1: Texto gris sobre blanco 'porque se ve más elegante'\nProblema #2: Botones con poco contraste\nProblema #3: Placeholders con contraste insuficiente\n\nRECUERDA: Esto NO aplica a logotipos ni texto decorativo. Solo a texto que comunica información.",
    howToMeet: [
      "Usa una relación de contraste de al menos 4.5:1 para texto normal",
      "Usa una relación de contraste de al menos 3:1 para texto grande (18pt o 14pt negrita)",
      "Verifica el contraste con herramientas como el Contrast Checker",
      "Prueba el diseño en escala de grises",
      "Considera usar colores más oscuros o más claros para mejorar el contraste"
    ],
    sufficientTechniques: [
      { id: "G18", description: "Asegurar que existe una relación de contraste de al menos 4.5:1 entre texto y fondo" },
      { id: "G145", description: "Asegurar que existe una relación de contraste de al menos 3:1 entre texto y fondo para texto grande" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F24", description: "Especificar colores de primer plano sin especificar colores de fondo o viceversa" },
      { id: "F83", description: "Usar imágenes de fondo que no proporcionan suficiente contraste con el texto de primer plano" }
    ],
    resources: [
      { title: "Understanding 1.4.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum" }
    ]
  },
  {
    id: "resize-text",
    number: "1.4.4",
    name: "Cambio de tamaño del texto",
    level: "AA",
    definition: "Excepto para subtítulos e imágenes de texto, el texto puede cambiarse de tamaño sin ayudas técnicas hasta un 200 por ciento sin pérdida de contenido o funcionalidad.",
    purpose: "Permite a personas con baja visión aumentar el tamaño del texto para leerlo.",
    queSignifica: "El usuario debe poder hacer ZOOM al 200% (Ctrl/Cmd +) sin que tu sitio se rompa. El contenido NO debe cortarse, superponerse, o requerir scroll horizontal.\n\nMAL:\n- Texto en tamaño fijo (font-size: 16px) que no escala\n- Contenedores con width fijo que causan overflow\n- Texto que se corta porque el contenedor no crece\n\nBIEN:\n- Usa unidades relativas: em, rem, %\n- Usa max-width en lugar de width fijo\n- Diseño responsive que se adapta\n\nPrueba práctica: Presiona Ctrl/Cmd y + varias veces hasta llegar al 200%. ¿Puedes leer TODO el contenido? ¿Hay scroll horizontal? ¿Se superponen elementos?\n\nNOTA: Este criterio se refiere a hacer zoom de TEXTO (aumentar tamaño de fuente en configuración del navegador). Es diferente de 1.4.10 Reflow que se refiere a zoom de página completa.\n\nEXCEPCIÓN: Imágenes de texto y subtítulos de video no necesitan escalar (por eso usa texto real, no imágenes).",
    howToMeet: [
      "Usa unidades relativas (em, rem, %) en lugar de píxeles fijos",
      "No uses tamaños de fuente absolutos",
      "Prueba el diseño con zoom del navegador al 200%",
      "Asegura que el contenido no se corta o superpone al hacer zoom",
      "Evita contenedores con ancho fijo que causen scroll horizontal"
    ],
    sufficientTechniques: [
      { id: "G142", description: "Usar una tecnología que tiene unidades de medida relativas comúnmente disponibles" },
      { id: "C28", description: "Especificar el tamaño de los contenedores de texto usando unidades em" },
      { id: "C12", description: "Usar porcentajes para tamaños de fuente" },
      { id: "C13", description: "Usar tamaños de fuente nombrados" },
      { id: "C14", description: "Usar unidades em para tamaños de fuente" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F69", description: "No permitir que el texto se redimensione hasta 200% sin pérdida de contenido o funcionalidad" },
      { id: "F80", description: "Usar unidades absolutas en CSS" }
    ],
    resources: [
      { title: "Understanding 1.4.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/resize-text" }
    ]
  },
  {
    id: "images-of-text",
    number: "1.4.5",
    name: "Imágenes de texto",
    level: "AA",
    definition: "Si las tecnologías que se están usando pueden proporcionar la presentación visual, se usa texto para transmitir información en lugar de imágenes de texto excepto para: Personalizable, Esencial.",
    purpose: "Permite a los usuarios personalizar la presentación del texto según sus necesidades.",
    queSignifica: "NO uses IMÁGENES que contienen texto. Usa TEXTO REAL estilizado con CSS.\n\n¿Por qué es problema?\n- No se puede cambiar tamaño sin perder calidad\n- No se puede cambiar color/contraste\n- No se puede seleccionar/copiar\n- Lectores de pantalla dependen del alt text\n- Se ve pixelado en pantallas de alta resolución\n- No se puede traducir automáticamente\n\nMAL:\n<img src='titulo-con-fuente-fancy.png' alt='Bienvenidos'>\n\nBIEN:\n<h1 style='font-family: FancyFont, serif;'>Bienvenidos</h1>\n(+ usar @font-face o Google Fonts)\n\nEXCEPCIONES permitidas:\n- Logotipos (son esenciales)\n- Capturas de pantalla de texto\n- Imágenes de documentos históricos\n- Marcas registradas\n\nTecnología moderna: CSS puede hacer casi TODO (sombras, gradientes, efectos) que antes requerían imágenes. Usa text-shadow, gradients, custom fonts, etc.",
    howToMeet: [
      "Usa texto real en lugar de imágenes de texto siempre que sea posible",
      "Usa CSS para estilizar texto en lugar de crear imágenes",
      "Usa fuentes web para tipografías especiales",
      "Solo usa imágenes de texto cuando sea esencial (logotipos, marcas)"
    ],
    sufficientTechniques: [
      { id: "C22", description: "Usar CSS para controlar la presentación visual del texto" },
      { id: "C30", description: "Usar CSS para reemplazar texto con imágenes de texto y proporcionar controles de interfaz de usuario para cambiar" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.4.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/images-of-text" }
    ]
  },
  {
    id: "reflow",
    number: "1.4.10",
    name: "Reajuste",
    level: "AA",
    definition: "El contenido puede presentarse sin pérdida de información o funcionalidad, y sin requerir desplazamiento en dos dimensiones para: Contenido de desplazamiento vertical a un ancho equivalente a 320 píxeles CSS; Contenido de desplazamiento horizontal a una altura equivalente a 256 píxeles CSS.",
    purpose: "Permite a personas con baja visión ver contenido sin necesidad de desplazamiento horizontal.",
    queSignifica: "Tu sitio debe funcionar en 320px de ancho SIN scroll horizontal. Esto simula zoom al 400% en 1280px de pantalla.\n\n¿Por qué 320px? Es el ancho de un iPhone SE. Personas con baja visión usan zoom extremo y terminan viendo el sitio en ese ancho.\n\nMAL:\n- Diseño con width mínimo de 600px → scroll horizontal\n- Tablas anchas que no se adaptan\n- Imágenes de ancho fijo que sobresalen\n- Contenido que requiere scroll en 2 direcciones (horizontal Y vertical)\n\nBIEN:\n- Diseño responsive que 'fluye' verticalmente\n- Tablas que se convierten en listas en móvil\n- Imágenes con max-width: 100%\n- Contenido que solo requiere scroll VERTICAL\n\nPrueba: Abre DevTools, ponlo en 320x568 (iPhone SE). ¿Hay scroll horizontal? FALLA.\n\nEXCEPCIÓN: Contenido que REQUIERE 2D por naturaleza (mapas, diagramas, tablas de datos complejas, hojas de cálculo, juegos).",
    howToMeet: [
      "Usa diseño responsive que se adapta a anchos pequeños",
      "Evita anchos fijos en píxeles",
      "Usa media queries para adaptar el diseño",
      "Prueba el diseño a 320px de ancho con zoom al 400%",
      "Permite que el contenido fluya verticalmente"
    ],
    sufficientTechniques: [
      { id: "C32", description: "Usar media queries y grid CSS para reajustar columnas" },
      { id: "C31", description: "Usar CSS Flexbox para reajustar contenido" },
      { id: "C33", description: "Permitir que el contenido se reajuste" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F102", description: "Requerir desplazamiento en dos dimensiones" }
    ],
    resources: [
      { title: "Understanding 1.4.10", url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow" }
    ]
  },
  {
    id: "non-text-contrast",
    number: "1.4.11",
    name: "Contraste no textual",
    level: "AA",
    definition: "La presentación visual de lo siguiente tiene una relación de contraste de al menos 3:1 contra el/los color(es) adyacente(s): Componentes de interfaz de usuario, Objetos gráficos.",
    purpose: "Asegura que los controles y gráficos importantes sean visibles para personas con baja visión.",
    queSignifica: "No solo el TEXTO necesita contraste. CONTROLES (botones, inputs) e ICONOS importantes también necesitan 3:1 de contraste contra su fondo.\\n\\nProblemas comunes:\\n✗ Botón con borde gris claro sobre blanco (no se ve el borde)\\n✗ Input con borde #DDD sobre #FFF = 1.2:1 (FALLA)\\n✗ Iconos grises que no contrastan\\n✗ Gráficos/infografías con colores similares\\n\\nBIEN:\\n✓ Borde de input con contraste 3:1 mínimo\\n✓ Botones con borde visible o fondo con contraste\\n✓ Iconos con suficiente contraste\\n✓ Gráficos con colores distinguibles\\n\\nEjemplo: Botón blanco con borde gris #999 sobre fondo blanco\\n- #999 vs #FFF = 2.8:1 → FALLA\\n- Usa #767676 (4.54:1) o más oscuro\\n\\nNOTA: Esto NO aplica a:\\n- Componentes inactivos/deshabilitados\\n- Logos\\n- Elementos que el navegador renderiza (no puedes controlar)\\n\\nUsa herramientas de contraste para verificar TODOS los elementos interactivos, no solo texto.",
    howToMeet: [
      "Usa una relación de contraste de al menos 3:1 para bordes de controles",
      "Asegura que los iconos tienen suficiente contraste",
      "Verifica el contraste de estados de foco",
      "Asegura que los gráficos informativos tienen suficiente contraste"
    ],
    sufficientTechniques: [
      { id: "G195", description: "Usar un indicador de foco visible con una relación de contraste de al menos 3:1" },
      { id: "G207", description: "Asegurar que un contraste de 3:1 se proporciona para iconos" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F78", description: "Estilizar controles de formulario de forma que no tienen suficiente contraste" }
    ],
    resources: [
      { title: "Understanding 1.4.11", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast" }
    ]
  },
  {
    id: "text-spacing",
    number: "1.4.12",
    name: "Espaciado del texto",
    level: "AA",
    definition: "En contenido implementado usando lenguajes de marcado que soportan las siguientes propiedades de estilo de texto, no se pierde contenido o funcionalidad estableciendo todo lo siguiente y sin cambiar ninguna otra propiedad de estilo: Altura de línea (interlineado) al menos 1.5 veces el tamaño de fuente; Espaciado siguiente a párrafos al menos 2 veces el tamaño de fuente; Espaciado entre letras (tracking) al menos 0.12 veces el tamaño de fuente; Espaciado entre palabras al menos 0.16 veces el tamaño de fuente.",
    purpose: "Permite a personas con dislexia y baja visión ajustar el espaciado del texto para mejorar la legibilidad.",
    queSignifica: "Los usuarios deben poder AUMENTAR el espaciado del texto (line-height, letter-spacing, word-spacing) sin que se rompa tu diseño.\n\nPrueba aplicando este CSS:\n* {\n  line-height: 1.5 !important;\n  letter-spacing: 0.12em !important;\n  word-spacing: 0.16em !important;\n}\np { margin-bottom: 2em !important; }\n\n¿El contenido se corta? ¿Los botones pierden texto? ¿Los menús se rompen? FALLA.\n\nProblema común:\n- height fija en botones que corta texto con más espaciado\n- Contenedores con overflow: hidden que ocultan texto expandido\n- Menús que se superponen con más espacio\n\nSolución:\n- Usa min-height en lugar de height\n- Usa padding en lugar de height fija\n- Permite que elementos crezcan\n\nBookmarklet para probar: Text Spacing Bookmarklet (buscar en Google)\n\n¿Por qué importa? Personas con dislexia leen MUCHO mejor con espaciado aumentado.",
    howToMeet: [
      "No uses alturas de contenedor fijas que corten texto",
      "Permite que el texto se expanda sin pérdida de contenido",
      "Prueba con espaciado de texto aumentado",
      "Usa unidades relativas para espaciado"
    ],
    sufficientTechniques: [
      { id: "C36", description: "Permitir que el espaciado del texto se anule" },
      { id: "C35", description: "Permitir que el espaciado entre palabras y letras en texto se ajuste sin pérdida de contenido o funcionalidad" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F104", description: "Usar alturas fijas que causan que el texto se corte cuando se aumenta el espaciado" }
    ],
    resources: [
      { title: "Understanding 1.4.12", url: "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing" }
    ]
  },
  {
    id: "content-on-hover-or-focus",
    number: "1.4.13",
    name: "Contenido en hover o focus",
    level: "AA",
    definition: "Cuando recibir y luego quitar el hover del puntero o el foco del teclado dispara contenido adicional para volverse visible y luego oculto, se cumple lo siguiente: Descartable, Hoverable, Persistente.",
    purpose: "Asegura que el contenido emergente no interfiere con la visualización de otro contenido.",
    queSignifica: "Si muestras contenido emergente (tooltips, submenús, popovers) al hacer hover o dar foco, debe cumplir 3 reglas:\n\n1. DESCARTABLE: Se puede cerrar con ESC sin mover el foco\n2. HOVERABLE: Puedes mover el ratón SOBRE el contenido emergente sin que desaparezca\n3. PERSISTENTE: No desaparece automáticamente hasta que quites hover/foco o lo cierres\n\nProblemas comunes:\n✗ Tooltip que desaparece al mover ratón hacia él (no hoverable)\n✗ Submenú que no se puede cerrar con ESC\n✗ Popover con timeout de 3 segundos (no persistente)\n✗ Tooltip que tapa otro contenido y no se puede quitar\n\nBIEN:\n✓ Tooltip permanece al mover ratón sobre él\n✓ ESC cierra el contenido emergente\n✓ Permanece visible mientras hover/foco esté activo\n✓ Al quitar hover/foco, desaparece\n\nEXCEPCIÓN: Si la desaparición automática es controlada por el usuario (ej: notificación que el usuario configuró para auto-ocultar).",
    howToMeet: [
      "Permite cerrar contenido emergente con Escape",
      "Permite mover el puntero sobre el contenido emergente sin que desaparezca",
      "Mantén el contenido visible hasta que el usuario lo descarte o ya no sea relevante",
      "No uses timeouts automáticos para ocultar contenido importante"
    ],
    sufficientTechniques: [
      { id: "SCR39", description: "Hacer que el contenido en hover o focus sea descartable, hoverable y persistente" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F95", description: "Contenido adicional en hover que no puede ser descartado" }
    ],
    resources: [
      { title: "Understanding 1.4.13", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus" }
    ]
  }
);

// Añadir criterios AA a Pauta 2.4 - Navegable
wcagData.principles[1].guidelines[3].criteria.push(
  {
    id: "multiple-ways",
    number: "2.4.5",
    name: "Múltiples vías",
    level: "AA",
    definition: "Se proporciona más de una vía para localizar una página web dentro de un conjunto de páginas web excepto cuando la página web es el resultado, o un paso, de un proceso.",
    purpose: "Permite a los usuarios encontrar contenido de la manera que mejor se adapte a sus necesidades.",
    queSignifica: "Proporciona MÚLTIPLES formas de encontrar páginas en tu sitio. No solo el menú principal.\n\nMínimo 2 de estas opciones:\n1. Menú de navegación\n2. Buscador del sitio\n3. Mapa del sitio (sitemap.html)\n4. Índice/tabla de contenidos\n5. Enlaces relacionados en cada página\n6. Breadcrumbs (migas de pan)\n\n¿Por qué? Diferentes usuarios buscan de diferentes formas:\n- Algunos navegan visualmente por menús\n- Otros buscan con palabras clave\n- Otros prefieren ver estructura completa (mapa)\n- Personas con problemas cognitivos pueden necesitar múltiples estrategias\n\nEXCEPCIÓN: Pasos de un proceso (checkout, registro multi-paso) NO necesitan múltiples vías. Pero páginas de contenido normal SÍ.\n\nRecomendación: Incluye buscador + menú de navegación como mínimo. Bonus: breadcrumbs + mapa del sitio en footer.",
    howToMeet: [
      "Proporciona un menú de navegación",
      "Proporciona un mapa del sitio",
      "Proporciona una función de búsqueda",
      "Proporciona una lista de páginas relacionadas",
      "Proporciona una tabla de contenidos"
    ],
    sufficientTechniques: [
      { id: "G125", description: "Proporcionar enlaces para navegar a páginas web relacionadas" },
      { id: "G64", description: "Proporcionar una tabla de contenidos" },
      { id: "G63", description: "Proporcionar un mapa del sitio" },
      { id: "G161", description: "Proporcionar una función de búsqueda" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways" }
    ]
  },
  {
    id: "headings-and-labels",
    number: "2.4.6",
    name: "Encabezados y etiquetas",
    level: "AA",
    definition: "Los encabezados y las etiquetas describen el tema o propósito.",
    purpose: "Ayuda a los usuarios a entender qué información contiene cada sección y formulario.",
    queSignifica: "Los encabezados (<h1>-<h6>) y etiquetas (<label>) deben ser DESCRIPTIVOS, no genéricos.\n\nEncabezados MALOS:\n✗ 'Introducción' (en 5 páginas diferentes)\n✗ 'Más información'\n✗ 'Detalles'\n✗ 'Contenido'\n\nEncabezados BUENOS:\n✓ 'Cómo configurar autenticación de dos factores'\n✓ 'Beneficios del plan Premium'\n✓ 'Política de devoluciones en 30 días'\n\nEtiquetas MALAS:\n✗ 'Entrada 1', 'Entrada 2'\n✗ 'Campo requerido'\n✗ [campo sin etiqueta]\n\nEtiquetas BUENAS:\n✓ 'Nombre completo'\n✓ 'Correo electrónico de contacto'\n✓ 'Contraseña (mínimo 8 caracteres)'\n\nUsuarios de lectores navegan por ENCABEZADOS. Si todos dicen 'Introducción', imposible saber cuál es cuál.\n\nNOTA: Este criterio no exige que TENGAS encabezados/etiquetas (eso es nivel A), sino que si los TIENES, sean descriptivos.",
    howToMeet: [
      "Usa encabezados descriptivos que resumen el contenido de la sección",
      "Usa etiquetas de formulario claras y descriptivas",
      "Evita encabezados genéricos como 'Más información'",
      "Asegura que los encabezados son únicos cuando sea posible"
    ],
    sufficientTechniques: [
      { id: "G130", description: "Proporcionar encabezados descriptivos" },
      { id: "G131", description: "Proporcionar etiquetas descriptivas" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels" }
    ]
  },
  {
    id: "focus-visible",
    number: "2.4.7",
    name: "Foco visible",
    level: "AA",
    definition: "Cualquier interfaz de usuario operable por teclado tiene un modo de operación donde el indicador de foco del teclado es visible.",
    purpose: "Permite a usuarios de teclado ver qué elemento tiene el foco.",
    queSignifica: "NUNCA NUNCA NUNCA hagas esto:\n\n* { outline: none; }\n\nEl outline (borde que aparece al presionar TAB) es ESENCIAL para usuarios de teclado. Es como apagar las luces y decir 'adivina dónde estás'.\n\nSi el outline por defecto no encaja con tu diseño, reemplázalo con uno MEJOR, no lo elimines:\n\nMAL:\nbutton:focus { outline: none; } // ¡NO!\n\nBIEN:\nbutton:focus {\n  outline: 3px solid #4A90E2;\n  outline-offset: 2px;\n}\n\nO usa la nueva propiedad :focus-visible (solo muestra outline en navegación por teclado, no por clic):\n\nbutton:focus-visible {\n  outline: 3px solid #4A90E2;\n}\n\nRequisitos del indicador de foco:\n- Debe ser VISIBLE (no invisible, no mismo color que fondo)\n- Debe tener contraste suficiente (ver 1.4.11)\n- Debe rodear o estar cerca del elemento enfocado\n\nPrueba: Navega tu sitio SOLO con TAB. ¿Siempre sabes dónde estás?",
    howToMeet: [
      "No elimines el outline predeterminado del navegador sin proporcionar un reemplazo",
      "Proporciona un indicador de foco personalizado visible",
      "Asegura que el indicador de foco tiene suficiente contraste",
      "Prueba la navegación por teclado para verificar visibilidad del foco"
    ],
    sufficientTechniques: [
      { id: "G149", description: "Usar indicadores de foco del agente de usuario" },
      { id: "G165", description: "Usar el indicador de foco predeterminado de la plataforma" },
      { id: "G195", description: "Usar un indicador de foco visible proporcionado por el autor" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F55", description: "Usar CSS para eliminar el indicador de foco visible" },
      { id: "F78", description: "Estilizar el indicador de foco de forma que no es visible" }
    ],
    resources: [
      { title: "Understanding 2.4.7", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible" }
    ]
  },
  {
    id: "focus-not-obscured-minimum",
    number: "2.4.11",
    name: "Foco no oscurecido (mínimo)",
    level: "AA",
    definition: "Cuando un componente de interfaz de usuario recibe el foco del teclado, el componente no está completamente oculto debido a contenido creado por el autor.",
    purpose: "Asegura que los usuarios de teclado pueden ver el elemento que tiene el foco.",
    queSignifica: "Cuando navegas con TAB, el elemento con foco NO puede quedar tapado por headers sticky, footers, modales, o cualquier contenido que hayas creado.\n\nProblema común: Header sticky que tapa el elemento enfocado cuando haces scroll. Usuario presiona TAB, el foco se mueve... pero ¡no ve dónde! Está debajo del header.\n\nSolución:\n- Usa scroll-padding-top para compensar headers sticky\n- Ajusta scroll automáticamente cuando elemento recibe foco\n- Asegúrate que modales no tapan elementos con foco\n\nCódigo:\nhtml {\n  scroll-padding-top: 80px; /* altura del header sticky */\n}\n\nNivel AA: Puede estar PARCIALMENTE oculto (mínimo una parte visible)\nNivel AAA (2.4.12): Debe estar COMPLETAMENTE visible\n\nPrueba: Navega con TAB por toda tu página. ¿Siempre ves el elemento enfocado? ¿O a veces desaparece bajo el header?",
    howToMeet: [
      "Asegura que elementos con foco no quedan ocultos por contenido sticky",
      "Ajusta el scroll para que elementos con foco sean visibles",
      "Evita que modales u overlays oculten elementos con foco",
      "Usa z-index apropiadamente para gestionar capas"
    ],
    sufficientTechniques: [
      { id: "C43", description: "Usar CSS scroll-padding para desplazar contenido fuera de áreas sticky" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.11", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum" }
    ]
  }
);

// Añadir criterios AA a Pauta 2.5 - Modalidades de entrada
wcagData.principles[1].guidelines[4].criteria.push(
  {
    id: "target-size-minimum",
    number: "2.5.8",
    name: "Tamaño del objetivo (mínimo)",
    level: "AA",
    definition: "El tamaño del objetivo para entradas de puntero es de al menos 24 por 24 píxeles CSS, excepto cuando: Espaciado, Equivalente, En línea, Control del agente de usuario, Esencial.",
    purpose: "Facilita la activación de controles para personas con destreza limitada.",
    queSignifica: "Botones, enlaces, y áreas clicables deben tener MÍNIMO 24x24px. Personas con temblores, artritis, o poca precisión necesitan objetivos grandes.\n\nNuevo en WCAG 2.2 (nivel AA): 24x24px mínimo\nRecomendación general: 44x44px (nivel AAA anterior)\n\nProblemas comunes:\n✗ Iconos de 16x16px sin padding\n✗ Enlaces 'X' para cerrar modal (12x12px)\n✗ Botones de redes sociales pequeños\n✗ Checkboxes/radios de 16x16px\n\nSoluciones:\n✓ Añade padding para aumentar área clicable\n✓ Usa min-width y min-height\n✓ Aumenta tamaño de iconos\n\nCódigo:\nbutton {\n  min-width: 24px;\n  min-height: 24px;\n  padding: 8px; /* añade más área */\n}\n\nEXCEPCIONES:\n- Texto inline (enlaces en párrafos)\n- Espacio suficiente alrededor (24px de separación)\n- Controles del navegador (no modificas)\n- Esencial (firma digital)",
    howToMeet: [
      "Asegura que los objetivos táctiles tienen al menos 24x24 píxeles CSS",
      "Proporciona suficiente espacio entre objetivos táctiles",
      "Usa padding para aumentar el área de toque de elementos pequeños",
      "Considera usar 44x44 píxeles para mejor usabilidad"
    ],
    sufficientTechniques: [
      { id: "C42", description: "Usar min-height y min-width para asegurar tamaños de objetivo suficientes" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.5.8", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum" }
    ]
  },
  {
    id: "dragging-movements",
    number: "2.5.7",
    name: "Movimientos de arrastre",
    level: "AA",
    definition: "Toda funcionalidad que usa un movimiento de arrastre para su operación puede lograrse con un solo puntero sin arrastrar, a menos que arrastrar sea esencial o la funcionalidad esté determinada por el agente de usuario y no modificada por el autor.",
    purpose: "Permite a personas que no pueden realizar movimientos de arrastre usar la funcionalidad.",
    queSignifica: "Si tienes funcionalidad de ARRASTRAR (drag & drop), DEBES ofrecer alternativa sin arrastrar. Personas con temblores, una sola mano, o dispositivos de asistencia NO pueden arrastrar.\n\nFuncionalidades que necesitan alternativa:\n✗ Reordenar lista arrastrando → Añade botones ↑ ↓\n✗ Slider solo arrastrando → Añade +/- o campo numérico\n✗ Mover tarjetas entre columnas → Añade botón 'Mover a...'\n✗ Dibujar en canvas arrastrando → Añade alternativa con clicks\n\nBIEN:\n✓ Slider con botones +/- además de arrastre\n✓ Lista con botones para reordenar\n✓ Menú contextual 'Mover a otra columna'\n\nEXCEPCIÓN: Si arrastrar es ESENCIAL (app de dibujo, juego donde el movimiento es el objetivo). Pero piénsalo: ¿realmente es esencial?\n\nNuevo en WCAG 2.2. Muchos sitios con drag & drop fallan.",
    howToMeet: [
      "Proporciona botones o controles alternativos para funcionalidad de arrastrar",
      "Permite reordenar elementos con botones arriba/abajo",
      "Proporciona campos de entrada para establecer valores en lugar de sliders",
      "Usa controles de teclado además de arrastrar"
    ],
    sufficientTechniques: [
      { id: "G219", description: "Asegurar que una alternativa está disponible para funcionalidad de arrastrar y soltar" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.5.7", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements" }
    ]
  }
);

// Añadir criterios AA a Pauta 3.1 - Legible
wcagData.principles[2].guidelines[0].criteria.push(
  {
    id: "language-of-parts",
    number: "3.1.2",
    name: "Idioma de las partes",
    level: "AA",
    definition: "El idioma de cada pasaje o frase en el contenido puede determinarse por software excepto para nombres propios, términos técnicos, palabras de idioma indeterminado y palabras o frases que se han convertido en parte del lenguaje vernáculo del texto inmediatamente circundante.",
    purpose: "Permite a los lectores de pantalla pronunciar correctamente palabras en diferentes idiomas.",
    queSignifica: "Si tienes texto en OTRO IDIOMA dentro de tu página, marca ese fragmento con el atributo lang correspondiente. Así el lector de pantalla cambiará la pronunciación.\\n\\nEjemplo:\\n<p>El concepto de <span lang='fr'>déjà vu</span> es fascinante.</p>\\n<blockquote lang='en'>\\n  To be or not to be, that is the question.\\n</blockquote>\\n\\nSin lang: El lector intentará pronunciar francés con fonología española = incomprensible.\\n\\nNO necesitas marcar:\\n- Nombres propios (\"Paris\", \"London\")\\n- Términos técnicos (\"software\", \"hardware\")\\n- Préstamos lingüísticos ya adoptados (\"café\", \"déjà vu\" si es común)\\n\\nSÍ necesitas marcar:\\n- Citas en otro idioma\\n- Párrafos completos en otro idioma\\n- Frases extranjeras no adoptadas\\n\\nSitios multilingües: cada página tiene lang en <html>, pero secciones en otros idiomas llevan lang específico.",
    howToMeet: [
      "Usa el atributo lang en elementos que contienen texto en un idioma diferente",
      "Marca frases o párrafos en idiomas extranjeros",
      "Especifica el código de idioma correcto para cada sección",
      "No es necesario marcar nombres propios o términos técnicos"
    ],
    sufficientTechniques: [
      { id: "H58", description: "Usar atributos de idioma para identificar cambios en el idioma humano" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.1.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts" }
    ]
  }
);

// Añadir criterios AA a Pauta 3.2 - Predecible
wcagData.principles[2].guidelines[1].criteria.push(
  {
    id: "consistent-navigation",
    number: "3.2.3",
    name: "Navegación coherente",
    level: "AA",
    definition: "Los mecanismos de navegación que se repiten en múltiples páginas web dentro de un conjunto de páginas web ocurren en el mismo orden relativo cada vez que se repiten, a menos que el usuario inicie un cambio.",
    purpose: "Ayuda a los usuarios a localizar funcionalidad de navegación repetida más fácilmente.",
    queSignifica: "El ORDEN de tu menú de navegación debe ser CONSISTENTE en todas las páginas. No reordenes los items.\n\nMAL:\nPágina 1: [Inicio] [Productos] [Servicios] [Contacto]\nPágina 2: [Inicio] [Servicios] [Productos] [Contacto] ← ¡Orden cambiado!\n\nBIEN:\nTodas las páginas: [Inicio] [Productos] [Servicios] [Contacto]\n\nEsto aplica a:\n- Menú principal\n- Menú lateral\n- Enlaces en footer\n- Breadcrumbs\n- Cualquier navegación repetida\n\nLa POSICIÓN también debe ser consistente (siempre arriba, siempre a la izquierda, etc.).\n\n¿Por qué? Personas con problemas cognitivos dependen de la MEMORIA MUSCULAR. Si 'Contacto' está siempre en 4ta posición, aprenden eso. Si cambia, se confunden.\n\nEXCEPCIÓN: Usuario cambia el orden (ej: configuración de accesibilidad personalizada).",
    howToMeet: [
      "Mantén el menú de navegación en la misma posición en todas las páginas",
      "Mantén el orden de los elementos del menú consistente",
      "Usa el mismo diseño de navegación en todo el sitio",
      "Solo cambia el orden si el usuario lo solicita"
    ],
    sufficientTechniques: [
      { id: "G61", description: "Presentar componentes repetidos en el mismo orden relativo cada vez que aparecen" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F66", description: "Presentar mecanismos de navegación en un orden diferente en diferentes páginas" }
    ],
    resources: [
      { title: "Understanding 3.2.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation" }
    ]
  },
  {
    id: "consistent-identification",
    number: "3.2.4",
    name: "Identificación coherente",
    level: "AA",
    definition: "Los componentes que tienen la misma funcionalidad dentro de un conjunto de páginas web se identifican de manera coherente.",
    purpose: "Ayuda a los usuarios a reconocer funcionalidad consistente en diferentes páginas.",
    queSignifica: "Si un icono/botón hace LO MISMO en diferentes páginas, usa la MISMA etiqueta/icono/texto alt.\n\nMAL:\nPágina 1: Botón 'Buscar' con icono de lupa\nPágina 2: Botón 'Encontrar' con icono de lupa ← Mismo icono, diferente texto\nPágina 3: Icono de lupa con alt='Buscar productos' ← Texto alt diferente\n\nBIEN:\nTodas las páginas: Icono de lupa, aria-label='Buscar', tooltip='Buscar'\n\nEsto aplica a:\n- Iconos con misma función (lupa siempre = buscar)\n- Botones repetidos (guardar, cancelar, etc.)\n- Enlaces similares (inicio, ayuda)\n\nNO significa que TODO 'Buscar' sea idéntico. Buscar productos ≠ Buscar en foro. Pero SI buscan productos, usa mismo texto.\n\nImportancia: Usuarios aprenden que '🔍 = Buscar'. Si cambias a '🔍 = Encontrar', confundes.",
    howToMeet: [
      "Usa el mismo texto de etiqueta para controles con la misma función",
      "Usa los mismos iconos para funciones similares",
      "Usa el mismo texto alternativo para iconos con la misma función",
      "Mantén consistencia en nombres de botones y enlaces"
    ],
    sufficientTechniques: [
      { id: "G197", description: "Usar etiquetas, nombres y alternativas textuales consistentemente para contenido que tiene la misma funcionalidad" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F31", description: "Usar dos etiquetas diferentes para la misma función en diferentes páginas web" }
    ],
    resources: [
      { title: "Understanding 3.2.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification" }
    ]
  },
  {
    id: "consistent-help",
    number: "3.2.6",
    name: "Ayuda coherente",
    level: "AA",
    definition: "Si una página web contiene cualquiera de los siguientes mecanismos de ayuda, y esos mecanismos se repiten en múltiples páginas web dentro de un conjunto de páginas web, ocurren en el mismo orden relativo a otro contenido de página, a menos que el usuario inicie un cambio: Datos de contacto humano, Mecanismo de autoayuda.",
    purpose: "Ayuda a los usuarios a encontrar ayuda de manera consistente en todo el sitio.",
    queSignifica: "Si ofreces AYUDA (chat, email, teléfono, FAQ), coloca el enlace/botón en la MISMA ubicación en todas las páginas.\n\nEjemplo:\nTodas las páginas: Botón 'Ayuda' en esquina inferior derecha + enlace 'Contacto' en footer\n\nMAL: A veces ayuda arriba a la derecha, a veces abajo a la izquierda.\n\nNuevo en WCAG 2.2. Muy importante para personas con problemas cognitivos que necesitan encontrar ayuda rápido cuando se pierden.\n\nAplica a:\n- Datos de contacto humano (email, teléfono, chat en vivo)\n- Autoayuda (FAQ, chatbot, tutoriales)\n\nNO aplica a: Ayuda contextual específica de cada página (eso puede variar).\n\nBuenas prácticas:\n- Botón de chat flotante siempre en mismo lugar\n- Enlace 'Contacto' siempre en footer\n- Icono '❓ Ayuda' siempre en header",
    howToMeet: [
      "Coloca enlaces de ayuda en la misma ubicación en todas las páginas",
      "Mantén el orden de opciones de ayuda consistente",
      "Usa la misma terminología para opciones de ayuda",
      "Proporciona acceso consistente a información de contacto"
    ],
    sufficientTechniques: [
      { id: "G220", description: "Proporcionar un mecanismo de ayuda en una ubicación consistente" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.2.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-help" }
    ]
  }
);

// Añadir criterios AA a Pauta 3.3 - Entrada de datos asistida
wcagData.principles[2].guidelines[2].criteria.push(
  {
    id: "error-suggestion",
    number: "3.3.3",
    name: "Sugerencias ante errores",
    level: "AA",
    definition: "Si se detecta automáticamente un error de entrada y se conocen sugerencias para la corrección, entonces las sugerencias se proporcionan al usuario, a menos que ponga en riesgo la seguridad o el propósito del contenido.",
    purpose: "Ayuda a los usuarios a corregir errores proporcionando orientación específica.",
    queSignifica: "No solo digas QUÉ está mal, di CÓMO arreglarlo. Proporciona SUGERENCIAS específicas.\n\nMAL:\n'Email inválido' ← Qué está mal, pero no cómo arreglarlo\n\nBIEN:\n'Email inválido: debe contener @. Ejemplo: usuario@ejemplo.com'\n\nMás ejemplos:\n✗ 'Formato incorrecto' → ✓ 'Fecha debe ser DD/MM/AAAA. Ejemplo: 15/03/2024'\n✗ 'Contraseña débil' → ✓ 'Contraseña debe tener: 8+ caracteres, 1 mayúscula, 1 número'\n✗ 'Valor no permitido' → ✓ 'Selecciona uno de: opción1, opción2, opción3'\n\nEXCEPCIÓN SEGURIDAD:\nNO digas 'Usuario no existe' vs 'Contraseña incorrecta' → riesgo de seguridad\nDi solo: 'Usuario o contraseña incorrectos'\n\nFormatos complejos: Muestra EJEMPLO de entrada correcta.\n\nEsto va MÁS ALLÁ de 3.3.1 (identificar error). Este requiere ayudar a CORREGIRLO.",
    howToMeet: [
      "Proporciona sugerencias específicas para corregir errores",
      "Indica el formato correcto cuando la entrada no es válida",
      "Proporciona ejemplos de entrada correcta",
      "Ofrece opciones válidas cuando sea posible",
      "No proporciones sugerencias que comprometan la seguridad"
    ],
    sufficientTechniques: [
      { id: "G83", description: "Proporcionar descripciones textuales para identificar campos requeridos que no se completaron" },
      { id: "G84", description: "Proporcionar una descripción textual cuando el usuario proporciona información que no está en la lista de valores permitidos" },
      { id: "G85", description: "Proporcionar una descripción textual cuando la entrada del usuario cae fuera del formato o valores requeridos" },
      { id: "G177", description: "Proporcionar texto sugerido de corrección" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.3.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion" }
    ]
  },
  {
    id: "error-prevention-legal-financial-data",
    number: "3.3.4",
    name: "Prevención de errores (legales, financieros, datos)",
    level: "AA",
    definition: "Para páginas web que causan que ocurran compromisos legales o transacciones financieras para el usuario, que modifican o eliminan datos controlables por el usuario en sistemas de almacenamiento de datos, o que envían respuestas de prueba del usuario, se cumple al menos uno de los siguientes: Reversible, Verificado, Confirmado.",
    purpose: "Previene errores costosos en transacciones importantes.",
    queSignifica: "Para acciones IMPORTANTES (compras, borrar datos, contratos), DEBES proporcionar UNA de estas 3 opciones:\n\n1. REVERSIBLE: Permitir deshacer (ej: 'Cancelar pedido en 1 hora')\n2. VERIFICADO: Página de revisión antes de confirmar ('Revisa tu pedido')\n3. CONFIRMADO: Checkbox + confirmación ('[✓] He leído los términos' + '¿Confirmas compra?')\n\nEjemplos:\n✓ Checkout: Página 'Revisa pedido' antes de pagar\n✓ Borrar cuenta: Diálogo '¿Seguro que quieres borrar tu cuenta? Escribe BORRAR para confirmar'\n✓ Exámenes: 'Revisa respuestas' antes de enviar\n✓ Transferencia: 'Confirma: enviar $500 a Juan Pérez'\n\nNO aplica a:\n- Ediciones reversibles (guardar borrador)\n- Acciones triviales (cambiar color de tema)\n\nProblema común: Botón 'Eliminar' sin confirmación. Un clic accidental = datos perdidos.",
    howToMeet: [
      "Permite a los usuarios revertir envíos",
      "Proporciona una página de revisión antes de enviar",
      "Requiere confirmación explícita para acciones importantes",
      "Permite a los usuarios verificar y corregir información antes de enviar",
      "Proporciona un mecanismo para deshacer transacciones"
    ],
    sufficientTechniques: [
      { id: "G164", description: "Proporcionar un período de tiempo después del envío cuando el usuario puede actualizar o cancelar" },
      { id: "G98", description: "Proporcionar la capacidad de revisar y corregir respuestas antes del envío final" },
      { id: "G155", description: "Proporcionar una casilla de verificación además del botón de envío" },
      { id: "G168", description: "Solicitar confirmación para continuar con la acción seleccionada" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.3.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data" }
    ]
  },
  {
    id: "redundant-entry",
    number: "3.3.7",
    name: "Entrada redundante",
    level: "AA",
    definition: "La información previamente ingresada por o proporcionada al usuario que se requiere ingresar nuevamente en el mismo proceso se auto-completa o está disponible para que el usuario la seleccione, excepto cuando: Es esencial volver a ingresar la información, La información es requerida para asegurar la seguridad del contenido, La información previamente ingresada ya no es válida.",
    purpose: "Reduce la carga cognitiva al evitar que los usuarios ingresen la misma información múltiples veces.",
    queSignifica: "NO pidas la MISMA información DOS VECES en el mismo proceso. Autocómpleta o permite seleccionar.\n\nMAL (proceso de compra multi-paso):\nPaso 1: Pide dirección de envío\nPaso 3: Pide dirección de facturación (vuelve a pedir dirección) ← MAL\n\nBIEN:\nPaso 3: [✓] 'Usar misma dirección que envío' (prechecked)\nO: Dropdown con direcciones ya ingresadas\n\nOtro ejemplo:\nFormulario de registro: Pide email\nDespues: Pide 'Confirmar email' ← Permitir copiar/pegar (no bloquees paste!)\n\nNuevo en WCAG 2.2. Beneficia a personas con:\n- Problemas de memoria\n- Dislexia (reescribir = más errores)\n- Problemas motores (teclear cansa)\n\nEXCEPCIONES:\n- Reescribir contraseña (seguridad)\n- Datos que cambiaron desde el paso anterior\n- Esencial verificar que recuerdas (ej: preguntas de seguridad)",
    howToMeet: [
      "Usa autocompletado para campos previamente ingresados",
      "Proporciona opciones para seleccionar información previamente ingresada",
      "Mantén datos de sesión para evitar re-entrada",
      "Permite copiar información entre pasos de un proceso"
    ],
    sufficientTechniques: [
      { id: "G221", description: "Proporcionar datos de un paso anterior en un proceso" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.3.7", url: "https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry" }
    ]
  },
  {
    id: "accessible-authentication-minimum",
    number: "3.3.8",
    name: "Autenticación accesible (mínimo)",
    level: "AA",
    definition: "No se usa una prueba de función cognitiva (como recordar una contraseña o resolver un rompecabezas) para ningún paso en un proceso de autenticación a menos que ese paso proporcione al menos uno de los siguientes: Alternativa, Mecanismo, Reconocimiento de objeto, Contenido personal.",
    purpose: "Permite a personas con discapacidades cognitivas autenticarse sin barreras innecesarias.",
    queSignifica: "NO fuerces a usuarios a RECORDAR cosas para autenticarse. Permite copiar/pegar, gestores de contraseñas, biometría.\n\nProblemas comunes:\n✗ Bloquear copiar/pegar en campos de contraseña ← ¡NO!\n✗ CAPTCHAs imposibles sin alternativa accesible\n✗ 'Escribe el 3er carácter de tu contraseña' (test de memoria)\n✗ Preguntas de seguridad que requieren recordar respuestas exactas\n\nBIEN:\n✓ Permitir gestores de contraseñas (autofill)\n✓ Autenticación biométrica (huella, Face ID)\n✓ Enlaces mágicos por email\n✓ Permitir copiar/pegar\n✓ CAPTCHA con alternativa de audio\n✓ Autenticación de dos factores con múltiples opciones\n\nNuevo en WCAG 2.2. Nivel AA es 'MÍNIMO' (permite copiar/pegar). Nivel AAA (3.3.9) es más estricto (sin tests cognitivos).\n\nLa autenticación es BARRERA #1 de accesibilidad en muchos sitios.",
    howToMeet: [
      "Proporciona alternativas a pruebas cognitivas (ej: autenticación biométrica)",
      "Permite copiar y pegar contraseñas",
      "Soporta gestores de contraseñas",
      "Usa autenticación de dos factores con opciones accesibles",
      "Proporciona mecanismos de reconocimiento en lugar de recuerdo"
    ],
    sufficientTechniques: [
      { id: "G218", description: "Proporcionar un mecanismo de autenticación que no depende de una prueba de función cognitiva" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F109", description: "Requerir que los usuarios resuelvan un CAPTCHA sin proporcionar una alternativa accesible" }
    ],
    resources: [
      { title: "Understanding 3.3.8", url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum" }
    ]
  }
);

// Añadir criterios AA a Pauta 4.1 - Compatible
wcagData.principles[3].guidelines[0].criteria.push(
  {
    id: "status-messages",
    number: "4.1.3",
    name: "Mensajes de estado",
    level: "AA",
    definition: "En contenido implementado usando lenguajes de marcado, los mensajes de estado pueden determinarse por software a través de función o propiedades de tal manera que pueden presentarse al usuario por tecnologías de asistencia sin recibir el foco.",
    purpose: "Asegura que los usuarios de tecnologías de asistencia son informados de cambios importantes sin interrumpir su flujo de trabajo.",
    queSignifica: "Cuando muestres mensajes dinámicos ('Añadido al carrito', 'Guardado', 'Error'), usa ARIA live regions para que lectores de pantalla los anuncien SIN mover el foco.\n\nProblema: Mensaje aparece en pantalla pero lector NO lo anuncia porque el foco está en otro lugar.\n\nSolución - Usa roles ARIA:\n\n<div role='status' aria-live='polite'>\n  Producto añadido al carrito\n</div>\n\n<div role='alert' aria-live='assertive'>\n  Error: Formulario inválido\n</div>\n\nTipos:\n- role='status' / aria-live='polite': No urgente, espera pausa\n- role='alert' / aria-live='assertive': Urgente, interrumpe\n- aria-live='off': No anuncia\n\nCuándo usar:\n- Confirmaciones ('Guardado correctamente')\n- Errores de validación\n- Notificaciones ('Nuevo mensaje')\n- Progreso ('Cargando...')\n- Resultados de búsqueda ('5 resultados encontrados')\n\nIMPORTANTE: El contenedor debe existir ANTES y luego actualizar su contenido. No crear dinámicamente.",
    howToMeet: [
      "Usa role=\"status\" para mensajes de estado",
      "Usa role=\"alert\" para mensajes urgentes",
      "Usa aria-live=\"polite\" para actualizaciones no urgentes",
      "Usa aria-live=\"assertive\" para actualizaciones urgentes",
      "Asegura que los mensajes no requieren que el usuario mueva el foco"
    ],
    sufficientTechniques: [
      { id: "G83", description: "Proporcionar descripciones textuales para identificar campos requeridos" },
      { id: "G84", description: "Proporcionar una descripción textual cuando el usuario proporciona información no válida" },
      { id: "G85", description: "Proporcionar una descripción textual cuando la entrada cae fuera del formato requerido" },
      { id: "G193", description: "Proporcionar ayuda por un asistente en la página web" },
      { id: "G194", description: "Proporcionar corrección ortográfica y sugerencias para entrada de texto" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 4.1.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages" }
    ]
  }
);

// Añadir criterios AAA a Pauta 1.2 - Medios tempodependientes
wcagData.principles[0].guidelines[1].criteria.push(
  {
    id: "sign-language-prerecorded",
    number: "1.2.6",
    name: "Lengua de señas (grabado)",
    level: "AAA",
    definition: "Se proporciona interpretación en lengua de señas para todo el contenido de audio grabado dentro de contenido multimedia sincronizado.",
    queSignifica: "Este criterio es MÁS ALLÁ de subtítulos (criterio 1.2.2). Muchas personas sordas tienen la **lengua de señas como primer idioma** (no el español escrito).\n\nSubtítulos en texto pueden ser difíciles de leer para quienes piensan en lengua de señas. Este criterio AAA exige INTÉRPRETE DE LENGUA DE SEÑAS visible en el vídeo.\n\n**Diferencia con subtítulos**: Subtítulos = texto. Lengua de señas = vídeo del intérprete.\n\n**Beneficia a**: Personas sordas cuyo primer idioma es lengua de señas.",
    purpose: "Proporciona acceso a personas sordas cuyo primer idioma es la lengua de señas.",
    howToMeet: [
      "Proporciona un intérprete de lengua de señas en el vídeo",
      "Proporciona una versión alternativa del vídeo con lengua de señas",
      "Asegura que el intérprete es claramente visible"
    ],
    ejemplos: [
      {
        tipo: "correcto",
        titulo: "Vídeo con intérprete en recuadro",
        codigo: '<video src="conferencia.mp4"></video>\n<!-- Vídeo incluye recuadro con intérprete de lengua de señas -->',
        explicacion: "Intérprete visible simultáneamente con el contenido"
      },
      {
        tipo: "correcto",
        titulo: "Versión alternativa con intérprete",
        codigo: '<video src="video.mp4"></video>\n<a href="video-lengua-senas.mp4">Ver versión con lengua de señas</a>',
        explicacion: "Versión separada para usuarios que prefieren lengua de señas"
      }
    ],
    sufficientTechniques: [
      { id: "G54", description: "Incluir un intérprete de lengua de señas en el flujo de vídeo" },
      { id: "G81", description: "Proporcionar una versión sincronizada del vídeo del intérprete de lengua de señas" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.2.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/sign-language-prerecorded" }
    ]
  },
  {
    id: "extended-audio-description-prerecorded",
    number: "1.2.7",
    name: "Audiodescripción extendida (grabado)",
    level: "AAA",
    definition: "Cuando las pausas en el audio de primer plano son insuficientes para permitir que las audiodescripciones transmitan el sentido del vídeo, se proporciona audiodescripción extendida para todo el contenido de vídeo grabado en contenido multimedia sincronizado.",
    queSignifica: "Eleva el criterio 1.2.3/1.2.5 (Audiodescripción nivel A/AA).\n\nEn AA: Audiodescripción solo en pausas naturales del diálogo.\nEn AAA: Si no hay pausas suficientes, **PAUSA EL VÍDEO** para añadir descripción más larga.\n\n**Ejemplo**: Escena de acción continua sin pausas → Vídeo se pausa automáticamente, narrador describe, luego continúa.\n\n**Diferencia con AA**: AA acepta descripciones rápidas. AAA permite pausar para descripciones completas.",
    purpose: "Proporciona descripciones más completas cuando las pausas naturales son insuficientes.",
    howToMeet: [
      "Pausa el vídeo para insertar descripciones más largas",
      "Proporciona una versión extendida del vídeo con pausas para descripciones",
      "Asegura que las descripciones cubren toda la información visual importante"
    ],
    ejemplos: [
      {
        tipo: "correcto",
        titulo: "Vídeo con pausas para audiodescripción",
        codigo: '<video controls>\n  <source src="video-audiodescripcion-extendida.mp4">\n  <!-- Vídeo se pausa automáticamente para descripción -->\n</video>',
        explicacion: "Vídeo incluye pausas automáticas para describir acción visual"
      }
    ],
    sufficientTechniques: [
      { id: "G8", description: "Proporcionar un vídeo con audiodescripción extendida" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.2.7", url: "https://www.w3.org/WAI/WCAG22/Understanding/extended-audio-description-prerecorded" }
    ]
  },
  {
    id: "media-alternative-prerecorded",
    number: "1.2.8",
    name: "Medio alternativo (grabado)",
    level: "AAA",
    definition: "Se proporciona una alternativa para los medios tempodependientes para todo el contenido multimedia sincronizado grabado y para todo el contenido de solo vídeo grabado.",
    queSignifica: "**Transcripción descriptiva completa** de TODO el vídeo (audio + visual).\n\n**Diferencia con subtítulos**: Subtítulos = solo diálogo. Transcripción descriptiva = diálogo + acciones visuales + contexto.\n\nEjemplo: \"[María entra a la sala, mira el reloj nerviosamente] MARÍA: ¿Llego tarde? [Pedro se ríe] PEDRO: No, justo a tiempo.\"\n\n**Beneficia a**: Personas sordociegas (leen Braille), quienes prefieren leer vs ver vídeo.",
    purpose: "Proporciona acceso completo a información en formatos alternativos.",
    howToMeet: [
      "Proporciona una transcripción completa del contenido multimedia",
      "Incluye descripciones de audio y visual en la transcripción",
      "Proporciona la transcripción cerca del contenido multimedia"
    ],
    ejemplos: [
      {
        tipo: "correcto",
        titulo: "Transcripción descriptiva completa",
        codigo: '<video src="tutorial.mp4"></video>\n<details><summary>Transcripción descriptiva</summary>\n<p>[Pantalla muestra editor de código] INSTRUCTOR: Hoy vamos a aprender... [Hace clic en botón Ejecutar]</p>\n</details>',
        explicacion: "Transcripción incluye diálogo y acciones visuales"
      }
    ],
    sufficientTechniques: [
      { id: "G69", description: "Proporcionar una alternativa para medios tempodependientes" },
      { id: "G58", description: "Colocar un enlace a la alternativa para medios tempodependientes inmediatamente después del contenido no textual" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.2.8", url: "https://www.w3.org/WAI/WCAG22/Understanding/media-alternative-prerecorded" }
    ]
  },
  {
    id: "audio-only-live",
    number: "1.2.9",
    name: "Solo audio (en directo)",
    level: "AAA",
    definition: "Se proporciona una alternativa para los medios tempodependientes que presenta información equivalente para contenido de solo audio en directo.",
    queSignifica: "Para transmisiones de **solo audio en directo** (podcasts live, radio por internet, audioconferencias), debes proporcionar **subtitulado/transcripción en tiempo real**.\n\nEs el equivalente en directo del criterio 1.2.1 (contenido grabado).\n\nEjemplo: Podcast en vivo → Transcripción en tiempo real (CART: Communication Access Realtime Translation).\n\n**Beneficia a**: Personas sordas que siguen eventos en directo.",
    purpose: "Proporciona acceso a contenido de audio en directo para personas sordas.",
    howToMeet: [
      "Proporciona subtítulos en tiempo real para audio en directo",
      "Proporciona una transcripción en tiempo real",
      "Usa servicios de subtitulado en vivo"
    ],
    ejemplos: [
      {
        tipo: "correcto",
        titulo: "Podcast en vivo con transcripción tiempo real",
        codigo: '<audio src="stream-live.mp3" controls></audio>\n<div role="region" aria-live="polite" aria-label="Transcripción en tiempo real">\n  <p>[Texto transcrito automáticamente...]</p>\n</div>',
        explicacion: "Transcripción sincronizada con audio en directo"
      }
    ],
    sufficientTechniques: [
      { id: "G151", description: "Proporcionar un enlace a una transcripción de texto de un archivo de audio preparado" },
      { id: "G150", description: "Proporcionar texto basado en lengua de señas por medio de streaming de vídeo" },
      { id: "G157", description: "Incorporar una alternativa de audio en directo en una página web" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.2.9", url: "https://www.w3.org/WAI/WCAG22/Understanding/audio-only-live" }
    ]
  }
);

// Añadir criterios AAA a Pauta 1.3 - Adaptable
wcagData.principles[0].guidelines[2].criteria.push(
  {
    id: "identify-purpose",
    number: "1.3.6",
    name: "Identificar el propósito",
    level: "AAA",
    definition: "En contenido implementado usando lenguajes de marcado, el propósito de los componentes de interfaz de usuario, iconos y regiones puede determinarse por software.",
    purpose: "Permite a las tecnologías de asistencia personalizar la presentación del contenido.",
    queSignifica: "Criterio AAA avanzado: Marca semánticamente el PROPÓSITO de elementos para que tecnologías de asistencia puedan personalizarlos.\n\nEjemplo: Una persona con discapacidad cognitiva puede tener software que reemplaza iconos estándar con iconos familiares para ella.\n\nSi usas autocomplete, ARIA roles, landmarks correctamente, cumples parcialmente. Pero AAA exige identificar propósito de TODO (iconos, regiones, controles).\n\nEn la práctica: Usa semantic HTML + ARIA correctamente. <button> con aria-label descriptivo, <main>, <nav>, etc.\n\nBeneficia a: Personas con discapacidades cognitivas que usan software de personalización.",
    howToMeet: [
      "Usa atributos autocomplete apropiados",
      "Usa roles ARIA para identificar regiones",
      "Usa iconos con significado semántico",
      "Proporciona metadatos sobre el propósito de los componentes"
    ],
    sufficientTechniques: [
      { id: "ARIA11", description: "Usar roles ARIA para identificar regiones de una página" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.3.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/identify-purpose" }
    ]
  }
);

// Añadir criterios AAA a Pauta 1.4 - Distinguible
wcagData.principles[0].guidelines[3].criteria.push(
  {
    id: "contrast-enhanced",
    number: "1.4.6",
    name: "Contraste (mejorado)",
    level: "AAA",
    definition: "La presentación visual de texto e imágenes de texto tiene una relación de contraste de al menos 7:1, excepto para: Texto grande, Incidental, Logotipos.",
    purpose: "Proporciona contraste mejorado para personas con pérdida de visión más severa.",
    queSignifica: "Versión MEJORADA del criterio 1.4.3 (AA).\n\nAA exige: 4.5:1 texto normal, 3:1 texto grande\nAAA exige: 7:1 texto normal, 4.5:1 texto grande\n\n7:1 es contraste MUY alto. Ejemplo: #595959 sobre blanco = 7:1 justo. Negro sobre blanco = 21:1 (máximo).\n\nEn práctica: Usa texto muy oscuro sobre fondos claros (o viceversa). Evita grises medios.\n\nPocos sitios cumplen AAA en todo. Es aspiracional. Pero áreas críticas (formularios, navegación) deberían alcanzarlo.\n\nHerramienta: WebAIM Contrast Checker muestra ratios AA y AAA.",
    howToMeet: [
      "Usa una relación de contraste de al menos 7:1 para texto normal",
      "Usa una relación de contraste de al menos 4.5:1 para texto grande",
      "Verifica el contraste con herramientas especializadas",
      "Usa colores con mayor diferencia de luminosidad"
    ],
    sufficientTechniques: [
      { id: "G17", description: "Asegurar que una relación de contraste de al menos 7:1 existe entre texto y fondo" },
      { id: "G18", description: "Asegurar que una relación de contraste de al menos 4.5:1 existe entre texto y fondo para texto grande" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.4.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced" }
    ]
  },
  {
    id: "low-or-no-background-audio",
    number: "1.4.7",
    name: "Sonido de fondo bajo o ausente",
    level: "AAA",
    definition: "Para contenido de solo audio grabado que (1) contiene principalmente habla en primer plano, (2) no es un CAPTCHA de audio o logo de audio, y (3) no es vocalización destinada principalmente a ser una expresión musical como cantar o rapear, se cumple al menos uno de los siguientes: Sin fondo, Apagar, 20 dB.",
    purpose: "Permite a personas con dificultades auditivas escuchar el habla sin interferencia de sonidos de fondo.",
    queSignifica: "Podcasts, audiolibros, tutoriales de voz: NO pongas música de fondo fuerte que dificulte escuchar el habla.\n\nOpciones AAA:\n1. SIN audio de fondo (ideal)\n2. Botón para APAGAR música de fondo\n3. Música de fondo 20dB MÁS BAJA que voz (muy bajita)\n\nProblema común: Podcasts con intro musical fuerte que continúa bajo la voz. Personas con pérdida auditiva no distinguen voz de música.\n\nSolución: Graba voz limpia, o añade música muy suave (apenas audible), o permite desactivarla.\n\nNO aplica a: Música, canciones, expresiones musicales.",
    howToMeet: [
      "Elimina o minimiza el audio de fondo",
      "Proporciona un mecanismo para apagar el audio de fondo",
      "Asegura que el audio de fondo es al menos 20 dB más bajo que el habla",
      "Usa audio limpio sin ruido de fondo"
    ],
    sufficientTechniques: [
      { id: "G56", description: "Mezclar archivos de audio de forma que los sonidos no de habla sean al menos 20 dB más bajos que el contenido de habla" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.4.7", url: "https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio" }
    ]
  },
  {
    id: "visual-presentation",
    number: "1.4.8",
    name: "Presentación visual",
    level: "AAA",
    definition: "Para la presentación visual de bloques de texto, está disponible un mecanismo para lograr lo siguiente: Colores de primer plano y fondo seleccionables por el usuario, Ancho no más de 80 caracteres, Texto no justificado, Espaciado de línea al menos 1.5 en párrafos, Espaciado de párrafo al menos 1.5 veces mayor que el espaciado de línea, Texto redimensionable sin tecnología de asistencia hasta 200%.",
    purpose: "Permite a personas con discapacidades de lectura personalizar la presentación del texto.",
    queSignifica: "Criterio complejo AAA para legibilidad óptima de bloques de texto largos:\n\n1. Usuario puede cambiar colores (modo oscuro/claro)\n2. Líneas MAX 80 caracteres (más = difícil seguir)\n3. NO texto justificado (crea espacios irregulares)\n4. Interlineado 1.5x mínimo\n5. Espacio entre párrafos 1.5x del interlineado\n6. Zoom 200% sin scroll horizontal\n\nPara personas con dislexia: líneas cortas + buen espaciado = MUCHO más legible.\n\nEn práctica: max-width: 80ch, line-height: 1.5, text-align: left, margin-bottom en párrafos.\n\nPocos sitios cumplen TODO esto en nivel AAA. Pero implementar aunque sea parcialmente mejora mucho la experiencia.",
    howToMeet: [
      "Permite a los usuarios cambiar colores de texto y fondo",
      "Limita el ancho de línea a 80 caracteres o menos",
      "No uses texto justificado",
      "Usa espaciado de línea de al menos 1.5",
      "Usa espaciado entre párrafos de al menos 1.5 veces el espaciado de línea"
    ],
    sufficientTechniques: [
      { id: "C23", description: "Especificar colores de texto y fondo de contenido secundario como CSS" },
      { id: "C25", description: "Especificar bordes y diseño en CSS para delinear áreas de una página web" },
      { id: "G156", description: "Usar una tecnología que tiene unidades de medida relativas comúnmente disponibles" },
      { id: "G148", description: "No especificar color de fondo, color de texto, o justificación de texto" },
      { id: "G175", description: "Proporcionar una herramienta de selección de color de múltiples colores en la página" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.4.8", url: "https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation" }
    ]
  },
  {
    id: "images-of-text-no-exception",
    number: "1.4.9",
    name: "Imágenes de texto (sin excepciones)",
    level: "AAA",
    definition: "Las imágenes de texto solo se usan para decoración pura o cuando una presentación particular de texto es esencial para la información que se transmite.",
    purpose: "Maximiza la flexibilidad de presentación del texto.",
    queSignifica: "Versión ESTRICTA del 1.4.5 (AA). En AAA, NUNCA uses imágenes de texto excepto:\n\n- Logotipos/marcas registradas\n- Decoración pura (no transmite info)\n- Casos donde presentación específica es ESENCIAL\n\nNO válido en AAA: 'Necesito esta fuente especial' → Usa @font-face o Google Fonts.\n\nCSS moderno hace casi TODO: gradientes, sombras, efectos. No hay excusa para imágenes de texto.\n\n¿Por qué tan estricto? Imágenes de texto:\n- No escalan bien\n- No se pueden personalizar colores\n- No funcionan con magnificadores\n- No se traducen\n\nUsa texto REAL siempre que sea posible.",
    howToMeet: [
      "Usa texto real en lugar de imágenes de texto en todos los casos excepto logotipos",
      "Usa CSS y fuentes web para lograr efectos visuales",
      "Solo usa imágenes de texto cuando sea absolutamente esencial"
    ],
    sufficientTechniques: [
      { id: "C22", description: "Usar CSS para controlar la presentación visual del texto" },
      { id: "C30", description: "Usar CSS para reemplazar texto con imágenes de texto" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 1.4.9", url: "https://www.w3.org/WAI/WCAG22/Understanding/images-of-text-no-exception" }
    ]
  }
);

// Añadir criterios AAA a Pauta 2.1 - Accesible por teclado
wcagData.principles[1].guidelines[0].criteria.push(
  {
    id: "keyboard-no-exception",
    number: "2.1.3",
    name: "Teclado (sin excepciones)",
    level: "AAA",
    definition: "Toda la funcionalidad del contenido es operable a través de una interfaz de teclado sin requerir cadencias específicas para pulsaciones individuales.",
    purpose: "Asegura acceso completo por teclado sin excepciones.",
    queSignifica: "Versión ESTRICTA del 2.1.1 (A). En A, se permiten excepciones si la función 'depende del trazado de la ruta del movimiento del usuario' (ej: dibujo libre)\n\nEn AAA, NO HAY EXCEPCIONES. TODA la funcionalidad debe ser operable por teclado.\n\nImplicaciones prácticas:\n- NO puedes decir 'esta función de dibujo requiere ratón'\n- Canvas de dibujo → Debes ofrecer controles de teclado (flechas para dibujar, teclas para cambiar color)\n- Firmas digitales → Alternativa: subir imagen escaneada, escribir nombre con checkbox 'Acepto'\n- Mapas interactivos → Navegables por teclado con controles para zoom/paneo\n- Juegos de acción → Versión jugable totalmente con teclado\n\nÚnica excepción real: Si la tarea requiere 'cadencia específica' (presionar teclas con timing preciso) NO es necesario eliminarla. Pero si es operable con mouse, debe serlo con teclado.\n\nEjemplo extremo AAA: App de pintura profesional con paleta de colores, pinceles, capas, zoom... TODO operable con teclado, atajos, menús.",
    howToMeet: [
      "Proporciona acceso por teclado a toda la funcionalidad sin excepciones",
      "No requieras trazado de movimientos para ninguna funcionalidad",
      "Proporciona alternativas de teclado para todas las interacciones"
    ],
    sufficientTechniques: [
      { id: "G202", description: "Asegurar control por teclado para toda la funcionalidad" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.1.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception" }
    ]
  }
);

// Añadir criterios AAA a Pauta 2.2 - Tiempo suficiente
wcagData.principles[1].guidelines[1].criteria.push(
  {
    id: "no-timing",
    number: "2.2.3",
    name: "Sin tiempo",
    level: "AAA",
    definition: "El tiempo no es una parte esencial del evento o actividad presentada por el contenido, excepto para multimedia sincronizado no interactivo y eventos en tiempo real.",
    purpose: "Elimina barreras de tiempo para personas que necesitan más tiempo.",
    queSignifica: "Criterio AAA radical: Elimina TODOS los límites de tiempo, excepto casos realmente esenciales.\n\n❌ NO permitido en AAA:\n- Sesiones que expiran después de 20 min de inactividad\n- Exámenes con tiempo límite (a menos que sea requisito legal del examen)\n- Ofertas que caducan en X minutos\n- Juegos con cuenta regresiva (a menos que el tiempo SEA el juego)\n\n✅ Excepciones AAA (SÍ permitido):\n- Video/audio sincronizado (no puedes pausar el tiempo del video)\n- Eventos en tiempo real: Subasta en vivo, partido deportivo en directo\n- Actividades donde el tiempo ES esencial: Quiz 'Responde antes que el oponente'\n\nPráctico AAA:\n- E-commerce: NO pongas 'Oferta termina en 5:00' a menos que sea subasta real\n- LMS: Exámenes SIN límite de tiempo (o con pausas ilimitadas)\n- Banking: Sesión NUNCA expira por inactividad (o expira después de 20 horas)\n- Forms: Usuario puede guardar borrador y volver días después\n\nDiferencia con 2.2.1 (A): En A puedes tener timeouts si son ajustables/desactivables. En AAA, directamente NO los pongas.",
    howToMeet: [
      "Elimina todos los límites de tiempo no esenciales",
      "No uses timeouts de sesión a menos que sean esenciales para seguridad",
      "Permite a los usuarios completar tareas a su propio ritmo"
    ],
    sufficientTechniques: [
      { id: "G5", description: "Permitir a los usuarios completar una actividad sin ningún límite de tiempo" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.2.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/no-timing" }
    ]
  },
  {
    id: "interruptions",
    number: "2.2.4",
    name: "Interrupciones",
    level: "AAA",
    definition: "Las interrupciones pueden posponerse o suprimirse por el usuario, excepto las interrupciones que involucran una emergencia.",
    purpose: "Permite a los usuarios controlar interrupciones que pueden distraerlos.",
    queSignifica: "Control total del usuario sobre notificaciones y actualizaciones automáticas.\n\nPersonas con TDAH, autismo o dificultades cognitivas: Una notificación inesperada puede hacerles perder el hilo de pensamiento completamente.\n\nRequisito AAA:\n✅ Usuario puede DESACTIVAR todas las interrupciones no urgentes\n✅ Usuario puede POSPONER notificaciones ('Recordar en 1 hora')\n✅ Configuración global: 'No molestar' / 'Modo enfoque'\n\n❌ NO permitido interrumpir automáticamente con:\n- 'Nuevo mensaje de chat' → debe aparecer en bandeja, NO modal bloqueante\n- Notificaciones push de marketing\n- Auto-refresh de contenido que roba foco\n- Popups automáticos de ayuda\n\n✅ ÚNICA excepción - Emergencias reales:\n- Sistema de alerta de emergencia (terremoto, incendio)\n- Notificación médica crítica ('Nivel de glucosa peligroso')\n- Alerta de seguridad del sistema\n\nImplementación:\n<button onclick='notifyLater()'>Posponer</button>\n<button onclick='disableNotifications()'>No mostrar más</button>\n<input type='checkbox' id='dnd'> Modo No Molestar\n\nDiferencia con nivel A/AA: Aquí se exige control TOTAL. No basta con que no sean molestas, deben ser OPCIONALES.",
    howToMeet: [
      "Permite a los usuarios posponer notificaciones no urgentes",
      "Proporciona configuración para desactivar interrupciones",
      "Solo interrumpe automáticamente para emergencias",
      "Permite a los usuarios controlar cuándo reciben actualizaciones"
    ],
    sufficientTechniques: [
      { id: "G75", description: "Proporcionar un mecanismo para posponer cualquier actualización de contenido" },
      { id: "G76", description: "Proporcionar un mecanismo para solicitar una actualización del contenido en lugar de actualizarlo automáticamente" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.2.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/interruptions" }
    ]
  },
  {
    id: "re-authenticating",
    number: "2.2.5",
    name: "Re-autenticación",
    level: "AAA",
    definition: "Cuando expira una sesión autenticada, el usuario puede continuar la actividad sin pérdida de datos después de re-autenticarse.",
    purpose: "Previene pérdida de datos cuando expiran sesiones.",
    queSignifica: "Escenario real: Estás rellenando un formulario bancario largo. Te levantas por un café (15 min). Vuelves, sesión expirada. Click en 'Continuar' → Vuelves a login → Y TODOS tus datos están ahí, justo donde los dejaste.\n\n❌ Experiencia frustrante (NO AAA):\nUsuario rellena formulario 30 min → Sesión expira → Re-login → 'Error: Sesión expirada. Vuelve a empezar' → Pierde TODO.\n\n✅ Experiencia AAA:\n1. App guarda datos en LocalStorage/SessionStorage automáticamente\n2. Al expirar sesión, muestra: 'Sesión expirada. Inicia sesión para continuar'\n3. Usuario re-autentica\n4. Sistema RECUPERA datos guardados y usuario continúa exactamente donde estaba\n\nImplementación técnica:\n// Auto-guardar cada 30 segundos\nsetInterval(() => {\n  localStorage.setItem('draft', JSON.stringify(formData));\n}, 30000);\n\n// Al re-autenticarse\nif (localStorage.getItem('draft')) {\n  restoreFormData(JSON.parse(localStorage.getItem('draft')));\n  alert('Hemos recuperado tu trabajo');\n}\n\nEspecialmente crítico en:\n- Formularios largos (solicitudes, encuestas)\n- Editores de texto\n- Aplicaciones médicas\n- E-commerce (carrito + checkout)\n\nNOTA: Si NO tienes timeouts de sesión (2.2.3 AAA), este criterio no aplica. Pero si los tienes, DEBES preservar datos.",
    howToMeet: [
      "Guarda datos del usuario antes de que expire la sesión",
      "Permite al usuario continuar donde lo dejó después de re-autenticarse",
      "Proporciona advertencia antes de que expire la sesión",
      "Usa almacenamiento local para preservar datos"
    ],
    sufficientTechniques: [
      { id: "G105", description: "Guardar datos para que estén disponibles después de que el usuario se re-autentique" },
      { id: "G181", description: "Codificar datos del usuario como datos ocultos o encriptados en una página de re-autenticación" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.2.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/re-authenticating" }
    ]
  },
  {
    id: "timeouts",
    number: "2.2.6",
    name: "Tiempos de espera",
    level: "AAA",
    definition: "Se advierte a los usuarios de la duración de cualquier inactividad del usuario que podría causar pérdida de datos, a menos que los datos se preserven por más de 20 horas cuando el usuario no realiza ninguna acción.",
    purpose: "Permite a los usuarios saber cuánto tiempo tienen antes de perder su trabajo.",
    queSignifica: "Si tienes timeouts que pueden causar pérdida de datos, DEBES informar al usuario ANTES de que empiece a trabajar.\n\nEjemplo AAA compliant:\nAl entrar a formulario largo:\n'ℹ️ Tu sesión expirará después de 15 minutos de inactividad. Guarda frecuentemente.'\n\nO mejor aún (opción 1): Preservar datos 20+ horas\nLocalStorage/SessionStorage mantiene datos aunque cierres navegador → Usuario vuelve al día siguiente y recupera trabajo.\n\nO opción 2: Advertencia clara upfront\n<div class='timeout-warning'>\n  ⏱️ Tienes 30 minutos para completar esta solicitud.\n  Después de 10 minutos de inactividad, tu sesión expirará.\n</div>\n\nDiferencia con 2.2.1 (A):\n- 2.2.1: Debes PERMITIR extender tiempo o avisar antes de expirar\n- 2.2.6: Debes INFORMAR la política de timeout desde el INICIO\n\nCasos de uso:\n- Examen online: 'Tienes 60 minutos. El tiempo comienza al hacer click en Empezar'\n- Form de reserva: 'Esta reserva se mantendrá 10 minutos'\n- Editor de texto: 'Auto-guardado cada 2 min. Datos preservados 24h'\n\nSi preservas datos 20+ horas sin expirar → NO necesitas advertencia (criterio cumplido automáticamente).\n\nImplementación simple:\n<p>Política de sesión: Tus datos se guardan automáticamente y se preservan durante 30 días.</p>",
    howToMeet: [
      "Informa a los usuarios sobre límites de tiempo de inactividad",
      "Proporciona advertencias antes de que expire el tiempo",
      "Preserva datos por al menos 20 horas de inactividad",
      "Documenta políticas de timeout claramente"
    ],
    sufficientTechniques: [
      { id: "G198", description: "Proporcionar una forma para que el usuario solicite más tiempo" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.2.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/timeouts" }
    ]
  }
);

// Añadir criterios AAA a Pauta 2.3 - Convulsiones y reacciones físicas
wcagData.principles[1].guidelines[2].criteria.push(
  {
    id: "three-flashes",
    number: "2.3.2",
    name: "Tres destellos",
    level: "AAA",
    definition: "Las páginas web no contienen nada que destelle más de tres veces en un segundo.",
    purpose: "Previene ataques epilépticos eliminando todo contenido que destella.",
    queSignifica: "Criterio AAA ESTRICTO: CERO contenido que destelle más de 3 veces por segundo.\n\nDiferencia con 2.3.1 (A):\n- Nivel A: Permite destellos si son pequeños o bajo contraste (umbral general de destello)\n- Nivel AAA: NADA puede destellar >3 veces/segundo, sin excepciones de tamaño\n\n❌ Ejemplos NO permitidos en AAA:\n- GIF animado de luces de discoteca (aunque sea pequeño)\n- Indicador de carga que parpadea rápido\n- Efecto de notificación que destella 5 veces\n- Video con efectos de luces estroboscópicas\n\n✅ Alternativas AAA:\n- Animación de carga: Spinner rotatorio suave (NO parpadeo)\n- Notificaciones: Fade in/out suave, o sólido sin parpadeo\n- Videos: Editar/difuminar escenas con destellos rápidos\n\nRegla simple: Si algo parpadea/destella/flashes rápidamente, cuenta cuántas veces por segundo. Si >3, quítalo o hazlo más lento.\n\nImplementación práctica:\n// MAL - Parpadea 10 veces/segundo\nsetInterval(() => { el.classList.toggle('visible'); }, 100);\n\n// BIEN - Fade suave, sin parpadeo\nel.style.animation = 'fadeInOut 2s ease-in-out infinite';\n\nHerramientas de validación: PEAT (Photosensitive Epilepsy Analysis Tool) analiza videos/GIFs buscando destellos peligrosos.",
    howToMeet: [
      "Elimina todo contenido que destelle más de tres veces por segundo",
      "No uses animaciones que destellen rápidamente",
      "Verifica todo contenido animado con herramientas de análisis"
    ],
    sufficientTechniques: [
      { id: "G19", description: "Asegurar que ningún componente del contenido destella más de tres veces en un segundo" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.3.2", url: "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes" }
    ]
  },
  {
    id: "animation-from-interactions",
    number: "2.3.3",
    name: "Animación de interacciones",
    level: "AAA",
    definition: "La animación de movimiento activada por interacción puede deshabilitarse, a menos que la animación sea esencial para la funcionalidad o la información que se transmite.",
    purpose: "Permite a personas con trastornos vestibulares desactivar animaciones que pueden causar mareos.",
    queSignifica: "Trastornos vestibulares: Problema del oído interno que causa mareos/náuseas con movimiento. Animaciones de parallax, scroll suave, zoom rápido pueden triggerearlo.\n\nRequisito AAA: Usuario DEBE poder desactivar animaciones de movimiento.\n\nImplementación con prefers-reduced-motion:\n@media (prefers-reduced-motion: reduce) {\n  * {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n\nEjemplos de animaciones que causan problemas:\n❌ Parallax scrolling (fondo se mueve a diferente velocidad)\n❌ Zoom/pan automático en mapas\n❌ Rotación 3D de tarjetas\n❌ Efectos de cámara en juegos (screen shake)\n\n✅ Excepciones (animaciones ESENCIALES):\n- Video que muestra cómo hacer algo (el movimiento ES la información)\n- Visualización de datos en movimiento (gráfico que anima crecimiento)\n\nDiferencia con 2.2.2 (A - pausar animaciones): Aquí hablamos de animaciones ACTIVADAS por usuario (click, scroll). Usuario debe poder decir 'NO quiero animaciones' y que desaparezcan TODAS las no esenciales.\n\nTesteo: Activa 'Reduce motion' en tu OS (Windows: Configuración → Accesibilidad → Efectos visuales) y verifica que tu web elimina animaciones.",
    howToMeet: [
      "Proporciona una configuración para desactivar animaciones",
      "Respeta la preferencia prefers-reduced-motion del sistema",
      "Permite a los usuarios controlar animaciones",
      "Solo usa animaciones esenciales"
    ],
    sufficientTechniques: [
      { id: "C39", description: "Usar la media query prefers-reduced-motion para detectar configuración del sistema" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.3.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions" }
    ]
  }
);

// Añadir criterios AAA a Pauta 2.4 - Navegable
wcagData.principles[1].guidelines[3].criteria.push(
  {
    id: "location",
    number: "2.4.8",
    name: "Ubicación",
    level: "AAA",
    definition: "Se proporciona información sobre la ubicación del usuario dentro de un conjunto de páginas web.",
    purpose: "Ayuda a los usuarios a entender dónde están en un sitio web.",
    queSignifica: "Usuario debe SIEMPRE saber 'dónde estoy en este sitio'.\n\nEjemplos AAA compliant:\n\n1. Breadcrumbs (migas de pan):\n<nav aria-label='Breadcrumb'>\n  <ol>\n    <li><a href='/'>Inicio</a></li>\n    <li><a href='/productos'>Productos</a></li>\n    <li><a href='/productos/laptops'>Laptops</a></li>\n    <li aria-current='page'>Dell XPS 13</li>\n  </ol>\n</nav>\n\n2. Menú de navegación con estado actual:\n<nav>\n  <a href='/inicio'>Inicio</a>\n  <a href='/servicios' aria-current='page' class='active'>Servicios</a>\n  <a href='/contacto'>Contacto</a>\n</nav>\n\n3. Título de página descriptivo:\n<title>Configuración de Privacidad - Mi Cuenta - Amazon</title>\n\n4. Mapa del sitio con ubicación marcada:\n'Estás aquí: Home > Recursos > Tutoriales > JavaScript'\n\nBeneficios:\n- Personas con discapacidad cognitiva: No se pierden navegando\n- Usuarios de lectores de pantalla: Contexto claro de dónde están\n- Todos: Fácil volver atrás o entender jerarquía\n\nDiferencia con 2.4.5 (AA - múltiples formas de navegar): Aquí se enfoca en INDICAR ubicación actual, no solo ofrecer vías de navegación.",
    howToMeet: [
      "Proporciona breadcrumbs (migas de pan)",
      "Indica la página actual en el menú de navegación",
      "Proporciona un mapa del sitio con la ubicación actual marcada",
      "Usa títulos de página que indican la ubicación"
    ],
    sufficientTechniques: [
      { id: "G65", description: "Proporcionar un breadcrumb trail" },
      { id: "G127", description: "Identificar la ubicación de una página web en un conjunto de páginas web" },
      { id: "G128", description: "Indicar la ubicación actual dentro de barras de navegación" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.8", url: "https://www.w3.org/WAI/WCAG22/Understanding/location" }
    ]
  },
  {
    id: "link-purpose-link-only",
    number: "2.4.9",
    name: "Propósito de los enlaces (solo enlaces)",
    level: "AAA",
    definition: "Está disponible un mecanismo para permitir que el propósito de cada enlace se identifique solo con el texto del enlace, excepto cuando el propósito del enlace resultase ambiguo para los usuarios en general.",
    purpose: "Permite a los usuarios entender el destino de los enlaces sin contexto adicional.",
    queSignifica: "Criterio AAA ESTRICTO: El texto del enlace SOLO (sin contexto circundante) debe explicar a dónde va.\n\nDiferencia con 2.4.4 (A):\n- Nivel A: Texto + contexto (párrafo, lista, tabla) deben identificar propósito\n- Nivel AAA: SOLO el texto del enlace debe bastar\n\n❌ MAL (NO pasa AAA):\n<p>Para más información sobre accesibilidad, <a href='...'>haz click aquí</a></p>\n'haz click aquí' solo NO dice nada. Necesitas leer párrafo.\n\n<h3>Curso de Python</h3>\n<p>Aprende desde cero. <a href='...'>Más info</a></p>\n'Más info' solo es ambiguo.\n\n✅ BIEN (pasa AAA):\n<a href='...'>Información sobre accesibilidad web</a>\n<a href='...'>Más información sobre el Curso de Python</a>\n<a href='...'>Descargar guía PDF de WCAG 2.2</a>\n\nTécnica: Si tienes múltiples 'Leer más', haz cada uno único:\n// MAL - Tres enlaces idénticos a destinos diferentes\n<a href='/python'>Leer más</a>\n<a href='/java'>Leer más</a>\n<a href='/javascript'>Leer más</a>\n\n// BIEN\n<a href='/python'>Leer más sobre Python</a>\n<a href='/java'>Leer más sobre Java</a>\n<a href='/javascript'>Leer más sobre JavaScript</a>\n\nUsuarios de lectores de pantalla: Pueden listar TODOS los enlaces de la página. Si todos dicen 'clic aquí', es inservible.",
    howToMeet: [
      "Usa texto de enlace descriptivo que tenga sentido por sí solo",
      "Evita enlaces con el mismo texto que van a diferentes destinos",
      "Incluye toda la información necesaria en el texto del enlace",
      "No dependas del contexto circundante para entender el enlace"
    ],
    sufficientTechniques: [
      { id: "G91", description: "Proporcionar texto de enlace que describa el propósito del enlace" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.9", url: "https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only" }
    ]
  },
  {
    id: "section-headings",
    number: "2.4.10",
    name: "Encabezados de sección",
    level: "AAA",
    definition: "Los encabezados de sección se usan para organizar el contenido.",
    purpose: "Facilita la navegación y comprensión del contenido.",
    queSignifica: "Criterio simple AAA: Si divides contenido en secciones, USA encabezados (h1-h6) para marcarlas.\n\nBeneficios:\n- Lectores de pantalla: Usuario puede saltar entre encabezados (tecla H)\n- Todos: Escaneo visual rápido de contenido\n- SEO: Buscadores entienden estructura\n\n❌ MAL (NO usa encabezados):\n<div class='seccion'>\n  <div class='titulo'>Introducción</div>\n  <p>Contenido...</p>\n</div>\n<div class='seccion'>\n  <div class='titulo'>Métodos</div>\n  <p>Contenido...</p>\n</div>\n\n✅ BIEN (usa h2/h3):\n<section>\n  <h2>Introducción</h2>\n  <p>Contenido...</p>\n</section>\n<section>\n  <h2>Métodos</h2>\n  <h3>Participantes</h3>\n  <p>Contenido...</p>\n  <h3>Procedimiento</h3>\n  <p>Contenido...</p>\n</section>\n\nReglas AAA:\n1. TODO contenido debe estar bajo un encabezado apropiado\n2. Jerarquía lógica (h2 bajo h1, h3 bajo h2, etc.)\n3. Encabezados descriptivos ('Configuración de privacidad' > 'Configuración')\n\nExcepción: Contenido MUY corto sin divisiones naturales (ej: error 404 con un solo párrafo) no requiere forzar encabezados artificiales.\n\nTesteo: Usa extensión HeadingsMap para ver estructura de encabezados. Debe formar outline lógico del contenido.",
    howToMeet: [
      "Usa encabezados para dividir el contenido en secciones lógicas",
      "Proporciona encabezados para todas las secciones de contenido",
      "Usa una jerarquía de encabezados apropiada",
      "Asegura que los encabezados describen el contenido de la sección"
    ],
    sufficientTechniques: [
      { id: "G141", description: "Organizar una página usando encabezados" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.10", url: "https://www.w3.org/WAI/WCAG22/Understanding/section-headings" }
    ]
  },
  {
    id: "focus-appearance",
    number: "2.4.13",
    name: "Apariencia del foco",
    level: "AAA",
    definition: "Cuando el indicador de foco del teclado es visible, el área del indicador de foco es al menos tan grande como: el área de un perímetro de 2 píxeles CSS de grosor del componente sin foco, o el área de un contorno de 4 píxeles CSS de grosor a lo largo del borde más corto de la caja delimitadora mínima del componente sin foco, y el contraste del indicador de foco entre los colores en el estado con foco y sin foco es de al menos 3:1.",
    purpose: "Asegura que el indicador de foco es claramente visible.",
    queSignifica: "Criterio AAA técnico: El indicador de foco debe ser GRANDE y tener CONTRASTE suficiente.\n\nRequisitos AAA (elige UNO):\n\nOpción 1: Perímetro grueso\nOutline de 2px alrededor de TODO el componente\nbutton:focus { outline: 2px solid blue; }\n\nOpción 2: Contorno mínimo\n4px a lo largo del borde MÁS CORTO\nEj: Botón 100x30px → Lado corto = 30px → Outline de 4px a lo largo de ese lado\n\nADEMÁS: Contraste 3:1 entre estados\nSin foco: botón azul (#0066CC)\nCon foco: outline amarillo (#FFCC00)\nContraste entre azul y amarillo ≥ 3:1\n\nEjemplo AAA compliant:\nbutton {\n  border: 2px solid #0066CC;\n  background: white;\n}\nbutton:focus {\n  outline: 2px solid #FF6600; /* Naranja: 3.5:1 contraste vs azul */\n  outline-offset: 2px;\n}\n\n❌ MAL (NO pasa AAA):\nbutton:focus {\n  outline: 1px dotted gray; /* Muy delgado, poco contraste */\n}\n\n✅ Truco para AAA fácil - Doble outline:\nbutton:focus {\n  outline: 2px solid white;\n  box-shadow: 0 0 0 4px black; /* Doble borde, contraste garantizado */\n}\n\nDiferencia con 2.4.7 (AA): AA sólo exige que foco sea 'visible'. AAA especifica TAMAÑO mínimo y CONTRASTE mínimo numérico.",
    howToMeet: [
      "Proporciona un indicador de foco con al menos 2 píxeles de grosor",
      "Asegura un contraste de al menos 3:1 para el indicador de foco",
      "Usa un outline o border visible para el foco",
      "Prueba la visibilidad del foco en diferentes fondos"
    ],
    sufficientTechniques: [
      { id: "C40", description: "Crear un indicador de foco de dos colores para asegurar contraste suficiente" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.13", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance" }
    ]
  },
  {
    id: "focus-not-obscured-enhanced",
    number: "2.4.12",
    name: "Foco no oscurecido (mejorado)",
    level: "AAA",
    definition: "Cuando un componente de interfaz de usuario recibe el foco del teclado, ninguna parte del componente está oculta por contenido creado por el autor.",
    purpose: "Asegura que los elementos con foco son completamente visibles.",
    queSignifica: "Criterio AAA MEJORADO vs 2.4.11 (AA):\n\nNivel AA (2.4.11): El elemento con foco NO puede estar TOTALMENTE oculto (al menos algo visible)\nNivel AAA (2.4.12): El elemento con foco debe estar COMPLETAMENTE visible, NADA oculto\n\nEjemplo problema:\nHeader fijo que cubre 80px del top. Usuario navega por teclado a botón que queda parcialmente bajo header:\n❌ AA: Botón 50% visible bajo header → Falla (totalmente oculto NO, pero parcialmente SÍ)\n❌ AAA: Botón 1% bajo header → Falla (cualquier parte oculta falla AAA)\n\n✅ Solución CSS scroll-padding:\nhtml {\n  scroll-padding-top: 80px; /* Altura del header fijo */\n}\n\nCuando navegas por teclado, navegador automáticamente ajusta scroll para dejar ese espacio.\n\nOtros casos AAA:\n- Modal con close button que tapa esquina de formulario debajo → Debe reposicionarse\n- Tooltip que aparece y cubre elemento siguiente con foco → Debe aparecer en otro lado\n- Footer sticky que cubre botón 'Enviar' al final de form → Debe tener padding/margin\n\nImplementación con JavaScript (si CSS no basta):\nelement.addEventListener('focus', (e) => {\n  e.target.scrollIntoView({ block: 'center', behavior: 'smooth' });\n});\n\nDiferencia clave: AAA exige CERO píxeles ocultos. AA permite parcialmente oculto.",
    howToMeet: [
      "Asegura que elementos con foco nunca quedan parcialmente ocultos",
      "Ajusta el scroll para mostrar completamente elementos con foco",
      "Evita overlays que oculten cualquier parte de elementos con foco",
      "Gestiona z-index para mantener elementos con foco visibles"
    ],
    sufficientTechniques: [
      { id: "C43", description: "Usar CSS scroll-padding para desplazar contenido" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.4.12", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-enhanced" }
    ]
  }
);

// Añadir criterios AAA a Pauta 2.5 - Modalidades de entrada
wcagData.principles[1].guidelines[4].criteria.push(
  {
    id: "target-size-enhanced",
    number: "2.5.5",
    name: "Tamaño del objetivo (mejorado)",
    level: "AAA",
    definition: "El tamaño del objetivo para entradas de puntero es de al menos 44 por 44 píxeles CSS excepto cuando: Equivalente, En línea, Control del agente de usuario, Esencial.",
    purpose: "Facilita la activación de controles para personas con destreza limitada.",
    queSignifica: "Criterio AAA clásico: Botones y objetivos táctiles MÍNIMO 44x44 píxeles CSS.\n\nDiferencia con 2.5.8 (AA):\n- AA: 24x24px mínimo (más permisivo)\n- AAA: 44x44px mínimo (casi el doble)\n\n44x44px = Tamaño de yema del dedo promedio. Personas con temblores, artritis, Parkinson necesitan objetivos GRANDES.\n\n❌ MAL (NO AAA):\n<button style='padding: 5px 10px'>OK</button> <!-- Resultado: 30x20px -->\n<a href='...' style='font-size: 14px'>Link</a> <!-- Sólo texto, área pequeña -->\n\n✅ BIEN AAA:\nbutton {\n  min-width: 44px;\n  min-height: 44px;\n  padding: 10px 20px;\n}\n\na {\n  display: inline-block;\n  min-height: 44px;\n  padding: 12px 16px;\n}\n\nExcepciones AAA:\n1. Equivalente: Hay otro botón del mismo tamaño que hace lo mismo\n2. En línea: Link dentro de párrafo de texto (no se puede hacer 44px sin romper layout)\n3. Control del usuario: Navegador/OS controla tamaño (ej: checkbox nativo)\n4. Esencial: Firma digital manuscrita (precisión necesaria)\n\nEjemplo práctico - Iconos pequeños:\n<!-- Icono visual 20x20, pero área clickable 44x44 -->\n<button style='width: 44px; height: 44px; padding: 12px'>\n  <svg width='20' height='20'>...</svg>\n</button>\n\nTesteo: Usa regla del navegador (DevTools) y mide cada elemento interactivo. Ninguno <44px.",
    howToMeet: [
      "Asegura que los objetivos táctiles tienen al menos 44x44 píxeles CSS",
      "Proporciona suficiente espacio entre objetivos táctiles",
      "Usa padding generoso en elementos interactivos",
      "Considera las necesidades de usuarios con temblores o precisión limitada"
    ],
    sufficientTechniques: [
      { id: "C42", description: "Usar min-height y min-width para asegurar tamaños de objetivo suficientes" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.5.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced" }
    ]
  },
  {
    id: "concurrent-input-mechanisms",
    number: "2.5.6",
    name: "Mecanismos de entrada concurrentes",
    level: "AAA",
    definition: "El contenido web no restringe el uso de modalidades de entrada disponibles en una plataforma excepto cuando la restricción sea esencial, requerida para asegurar la seguridad del contenido, o requerida para respetar la configuración del usuario.",
    purpose: "Permite a los usuarios cambiar entre diferentes métodos de entrada.",
    queSignifica: "Criterio AAA moderno: NO bloquees métodos de entrada. Usuario debe poder mezclar teclado, ratón, táctil libremente.\n\nEscenarios reales:\n- Laptop con pantalla táctil: Usuario alterna entre trackpad y touch\n- Tablet con teclado externo: Usuario escribe con teclado físico y toca pantalla\n- Desktop con stylus: Usuario usa ratón Y lápiz digital\n\n❌ MAL (NO AAA):\n// Detecta touch y DESACTIVA mouse\nif ('ontouchstart' in window) {\n  document.removeEventListener('click', handleClick);\n}\n\n// Bloquea teclado en modo táctil\nif (touchDevice) {\n  input.disabled = true;\n}\n\n✅ BIEN AAA:\n// Soporta AMBOS simultáneamente\nelement.addEventListener('click', handleInteraction);\nelement.addEventListener('touchend', handleInteraction);\nelement.addEventListener('keydown', (e) => {\n  if (e.key === 'Enter') handleInteraction();\n});\n\nExcepciones AAA permitidas:\n1. Esencial: App de firma digital que REQUIERE stylus para autenticidad\n2. Seguridad: Banking app desactiva touch durante ingreso de PIN (anti-hombro-surfing)\n3. Configuración usuario: Usuario ELIGE 'Desactivar touch' en ajustes\n\nEvita asumir método de entrada:\n// MAL - Asume móvil = sólo touch\nif (window.innerWidth < 768) { enableTouchOnly(); }\n\n// BIEN - Soporta todos los métodos siempre\nenableAllInputMethods();",
    howToMeet: [
      "Soporta múltiples métodos de entrada simultáneamente",
      "No bloquees teclado cuando se usa ratón o táctil",
      "Permite cambiar entre entrada táctil y ratón libremente",
      "No asumas un único método de entrada"
    ],
    sufficientTechniques: [
      { id: "G226", description: "Proporcionar entrada de datos usando ambos teclado y otros dispositivos de entrada" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 2.5.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/concurrent-input-mechanisms" }
    ]
  }
);

// Añadir criterios AAA a Pauta 3.1 - Legible
wcagData.principles[2].guidelines[0].criteria.push(
  {
    id: "unusual-words",
    number: "3.1.3",
    name: "Palabras inusuales",
    level: "AAA",
    definition: "Está disponible un mecanismo para identificar definiciones específicas de palabras o frases usadas de manera inusual o restringida, incluyendo modismos y jerga.",
    purpose: "Ayuda a los usuarios a entender palabras usadas de manera no estándar.",
    queSignifica: "Palabras inusuales: Técnicas, jerga, modismos, palabras usadas de forma no estándar.\n\nEjemplos que necesitan definición AAA:\n- Jerga técnica: 'El API usa webhooks para notificar eventos'\n  → 'webhooks' es jerga, definir\n- Modismo: 'Este proyecto es pan comido'\n  → 'pan comido' no es literal, explicar\n- Uso inusual: 'El ratón se murió' (en contexto de computadora, no animal)\n\nMecanismos AAA compliant:\n\n1. Glosario de términos:\n<p>El sistema usa <a href='#glosario-webhook'>webhooks</a> para...</p>\n<dl id='glosario'>\n  <dt id='glosario-webhook'>Webhook</dt>\n  <dd>Método para que una app envíe datos automáticamente a otra app cuando ocurre un evento.</dd>\n</dl>\n\n2. Elemento <dfn> para definiciones inline:\n<p>Usamos <dfn>pair programming</dfn> (dos programadores en una computadora)...</p>\n\n3. Tooltip/Popover con definición:\n<span data-tooltip='Persona nueva en programación'>novato</span>\n\n4. Link a diccionario externo:\n<a href='https://rae.es/...'>paradigma</a>\n\nCuándo NO es necesario:\n- Palabras comunes del idioma\n- Términos ampliamente conocidos en el contexto (ej: 'login' en web de tecnología)\n- Nombres propios\n\nDiferencia con 3.1.4 (AAA - abreviaturas): Aquí son palabras COMPLETAS usadas de forma inusual, no abreviaturas.",
    howToMeet: [
      "Proporciona un glosario de términos",
      "Usa el elemento dfn para definiciones",
      "Proporciona definiciones inline para términos inusuales",
      "Enlaza a definiciones cuando se usan términos especializados"
    ],
    sufficientTechniques: [
      { id: "G101", description: "Proporcionar la definición de una palabra o frase usada de manera inusual o restringida" },
      { id: "G55", description: "Enlazar a definiciones" },
      { id: "G62", description: "Proporcionar un glosario" },
      { id: "G70", description: "Proporcionar una función para buscar un diccionario en línea" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.1.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/unusual-words" }
    ]
  },
  {
    id: "abbreviations",
    number: "3.1.4",
    name: "Abreviaturas",
    level: "AAA",
    definition: "Está disponible un mecanismo para identificar la forma expandida o significado de las abreviaturas.",
    purpose: "Ayuda a los usuarios a entender abreviaturas y acrónimos.",
    queSignifica: "Criterio AAA: Define TODAS las abreviaturas/acrónimos la primera vez que aparecen.\n\nEjemplos de abreviaturas que necesitan expansión:\n- Acrónimos: HTML, CSS, WCAG, OMS, OTAN\n- Abreviaturas: Dr., Sr., pág., ej.\n- Iniciales de organización: IBM, NASA, FIFA\n\nMétodos AAA compliant:\n\n1. Expandir primera aparición:\n<p>La Organización Mundial de la Salud (OMS) reportó que... más adelante la OMS confirmó...</p>\n\n2. Elemento <abbr> con title:\n<p>El <abbr title='HyperText Markup Language'>HTML</abbr> es el lenguaje...</p>\n\n3. Glosario de abreviaturas:\n<p>Ver <a href='#glosario'>WCAG</a> para más info</p>\n<dl id='glosario'>\n  <dt>WCAG</dt>\n  <dd>Web Content Accessibility Guidelines (Pautas de Accesibilidad para Contenido Web)</dd>\n</dl>\n\n4. Definición inline después de primera mención:\n<p>Usamos CSS (Cascading Style Sheets) para el diseño. CSS permite...</p>\n\nCuándo NO es necesario:\n- Abreviaturas MUY comunes: Sr., Dr., etc. (contexto claro)\n- Cuando la abreviatura ES más conocida que la forma completa: 'radar', 'láser' (ya son palabras estándar)\n- Nombres de marcas: IBM (si contexto empresarial es claro)\n\nImplementación técnica CSS para <abbr>:\nabbr {\n  text-decoration: underline dotted;\n  cursor: help;\n}\n\nLectores de pantalla: Algunos leen <abbr title='...'> expandiendo el título.",
    howToMeet: [
      "Expande la abreviatura la primera vez que se usa",
      "Proporciona un glosario de abreviaturas",
      "Usa el elemento abbr con el atributo title",
      "Enlaza abreviaturas a sus definiciones"
    ],
    sufficientTechniques: [
      { id: "G102", description: "Proporcionar la expansión o explicación de una abreviatura" },
      { id: "G55", description: "Enlazar a definiciones" },
      { id: "G62", description: "Proporcionar un glosario" },
      { id: "H28", description: "Proporcionar definiciones para abreviaturas usando el elemento abbr" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.1.4", url: "https://www.w3.org/WAI/WCAG22/Understanding/abbreviations" }
    ]
  },
  {
    id: "reading-level",
    number: "3.1.5",
    name: "Nivel de lectura",
    level: "AAA",
    definition: "Cuando el texto requiere habilidad de lectura más avanzada que el nivel de educación secundaria inferior después de eliminar nombres propios y títulos, se proporciona contenido suplementario, o una versión que no requiere habilidad de lectura más avanzada que el nivel de educación secundaria inferior.",
    purpose: "Hace el contenido accesible para personas con dificultades de lectura.",
    queSignifica: "Criterio AAA desafiante: Si tu texto es muy complejo (nivel universitario), debes ofrecer versión simplificada.\n\nNivel secundaria inferior = ~12-15 años de edad, educación básica completada.\n\nCuándo aplica AAA:\n- Documentos legales complejos → Ofrecer 'Resumen en lenguaje sencillo'\n- Artículos científicos → Abstract/resumen accesible\n- Manuales técnicos → Guía rápida con lenguaje simple\n\nEstrategias AAA compliant:\n\n1. Resumen simplificado:\n<details>\n  <summary>Leer versión simplificada</summary>\n  <p>Este documento explica cómo usar el sistema de forma simple...</p>\n</details>\n\n2. Contenido suplementario (imágenes, videos):\n[Texto complejo sobre fotosíntesis]\n+ Diagrama ilustrado\n+ Video explicativo de 2 minutos\n\n3. Glosario de términos técnicos (combinado con 3.1.3)\n\n4. Versión alternativa completa:\n<a href='documento-version-simple.html'>Versión en lenguaje sencillo</a>\n\nPrincipios de lenguaje sencillo:\n- Frases cortas (15-20 palabras máximo)\n- Voz activa ('El usuario hace click' vs 'Click es realizado por usuario')\n- Palabras comunes ('usar' vs 'utilizar')\n- Evitar jerga\n- Listas con viñetas en vez de párrafos largos\n\nExcepciones: Nombres propios, títulos técnicos NO cuentan para complejidad.\n\nHerramientas: Flesch Reading Ease Score, Hemingway Editor miden nivel de lectura.",
    howToMeet: [
      "Proporciona un resumen o versión simplificada del contenido",
      "Usa lenguaje claro y simple",
      "Proporciona ilustraciones para complementar el texto",
      "Ofrece versiones en lenguaje sencillo para contenido complejo"
    ],
    sufficientTechniques: [
      { id: "G86", description: "Proporcionar un resumen de texto que requiere habilidad de lectura menos avanzada" },
      { id: "G103", description: "Proporcionar ilustraciones visuales, imágenes y símbolos para ayudar a explicar ideas, eventos y procesos" },
      { id: "G79", description: "Proporcionar una versión hablada del texto" },
      { id: "G153", description: "Hacer el texto más fácil de leer" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.1.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/reading-level" }
    ]
  },
  {
    id: "pronunciation",
    number: "3.1.6",
    name: "Pronunciación",
    level: "AAA",
    definition: "Está disponible un mecanismo para identificar la pronunciación específica de palabras donde el significado de las palabras, en contexto, es ambiguo sin conocer su pronunciación.",
    purpose: "Ayuda a los usuarios a pronunciar correctamente palabras ambiguas.",
    queSignifica: "Criterio AAA especializado: Cuando pronunciación es clave para entender significado, debes indicarla.\n\nEjemplos de ambigüedad por pronunciación:\n\nEspañol:\n- 'El Papa vino' vs 'El papá vino' (¿Pontífice o padre?)\n- 'Él depositó el déposito' (diferente acento cambia significado)\n\nInglés (más común):\n- 'read' (presente /riːd/ o pasado /rɛd/?)\n- 'live' (vivir /lɪv/ o en vivo /laɪv/)\n- 'bass' (pez /bæs/ o bajo musical /beɪs/)\n\nMétodos AAA compliant:\n\n1. Notación fonética inline:\n<p>La palabra 'resume' se pronuncia /rɪˈzuːmeɪ/ (resumé) en este contexto.</p>\n\n2. Elemento ruby (usado en japonés/chino):\n<ruby>\n  漢字 <rp>(</rp><rt>かんじ</rt><rp>)</rp>\n</ruby>\n\n3. Audio de pronunciación:\n<p>La ciudad <a href='audio/beijing.mp3'>Beijing</a> se pronuncia...</p>\n\n4. Guía de pronunciación después de palabra:\n<p>El instrumento 'lute' (pronunciado 'liut') es...</p>\n\n5. Glosario con pronunciación:\n<dl>\n  <dt>Quixotic</dt>\n  <dd>Pronunciación: /kwɪkˈsɒtɪk/. Significado: Idealista poco práctico.</dd>\n</dl>\n\nCuándo NO es necesario:\n- Palabras con pronunciación única y clara\n- Cuando contexto elimina ambigüedad\n- Nombres propios estándar\n\nCaso de uso real: Cursos de idiomas, contenido médico con términos latinos, literatura con palabras arcaicas.",
    howToMeet: [
      "Proporciona guías de pronunciación para palabras ambiguas",
      "Usa notación fonética cuando sea necesario",
      "Proporciona archivos de audio con la pronunciación correcta",
      "Enlaza a diccionarios con pronunciación"
    ],
    sufficientTechniques: [
      { id: "G120", description: "Proporcionar la pronunciación inmediatamente después de la palabra" },
      { id: "G121", description: "Enlazar a pronunciaciones" },
      { id: "G62", description: "Proporcionar un glosario que incluye pronunciación" },
      { id: "G163", description: "Usar puntuación estándar de diacríticos que pueden desactivarse" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.1.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/pronunciation" }
    ]
  }
);

// Añadir criterios AAA a Pauta 3.2 - Predecible
wcagData.principles[2].guidelines[1].criteria.push(
  {
    id: "change-on-request",
    number: "3.2.5",
    name: "Cambio a petición",
    level: "AAA",
    definition: "Los cambios de contexto son iniciados solo por petición del usuario o está disponible un mecanismo para desactivar tales cambios.",
    purpose: "Previene cambios inesperados que pueden desorientar a los usuarios.",
    queSignifica: "Criterio AAA: NADA cambia sin que usuario lo pida explícitamente.\n\nCambio de contexto: Abrir nueva ventana, recargar página, mover foco, cambiar contenido significativo.\n\n❌ MAL (cambios automáticos NO AAA):\n// Al enfocar campo, abre nueva ventana\n<input onfocus='window.open(...)'>\n\n// Al seleccionar dropdown, recarga página\n<select onchange='window.location.href=this.value'>\n  <option value='page1.html'>Página 1</option>\n</select>\n\n// Redirige automáticamente en 5 segundos\n<meta http-equiv='refresh' content='5;url=otra-pagina.html'>\n\n✅ BIEN AAA (cambio sólo con acción explícita):\n// Dropdown + botón 'Ir'\n<select id='paginas'>\n  <option value='page1.html'>Página 1</option>\n</select>\n<button onclick='navigateTo()'>Ir</button>\n\n// Link que advierte que abre nueva ventana\n<a href='...' target='_blank'>\n  Abrir PDF (se abre en nueva pestaña) \u2197️\n</a>\n\nExcepciones AAA:\nSI ofreces mecanismo para DESACTIVAR cambios automáticos:\n<label>\n  <input type='checkbox' id='autoRedirect'>\n  Redirigir automáticamente\n</label>\n\nDiferencia con 3.2.1 y 3.2.2 (A):\n- A: NO cambios al enfocar o cambiar valores\n- AAA: NINGÚN cambio automático, TODOS requieren acción explícita (click en botón, submit form, etc.)\n\nCasos de uso:\n- Filtros de búsqueda: Botón 'Aplicar filtros' en vez de auto-filtrar\n- Idioma: Selector + 'Cambiar idioma' button, NO auto-switch\n- Navegación: Links/botones explícitos, NO auto-redirect por timeout",
    howToMeet: [
      "Solo inicia cambios de contexto cuando el usuario lo solicita explícitamente",
      "Usa botones para iniciar cambios en lugar de cambios automáticos",
      "Proporciona configuración para desactivar cambios automáticos",
      "Advierte a los usuarios antes de cambios de contexto"
    ],
    sufficientTechniques: [
      { id: "G80", description: "Proporcionar un botón de envío para iniciar un cambio de contexto" },
      { id: "G200", description: "Abrir nuevas ventanas y pestañas solo cuando sea necesario" },
      { id: "G201", description: "Dar a los usuarios advertencia avanzada cuando se abre una nueva ventana" }
    ],
    advisoryTechniques: [],
    failures: [
      { id: "F60", description: "Lanzar una nueva ventana cuando un usuario entra en un campo de texto sin advertencia previa" },
      { id: "F61", description: "Lanzar una nueva ventana sin advertencia previa cuando se elimina el foco de un campo" }
    ],
    resources: [
      { title: "Understanding 3.2.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/change-on-request" }
    ]
  }
);

// Añadir criterios AAA a Pauta 3.3 - Entrada de datos asistida
wcagData.principles[2].guidelines[2].criteria.push(
  {
    id: "help",
    number: "3.3.5",
    name: "Ayuda",
    level: "AAA",
    definition: "Está disponible ayuda sensible al contexto.",
    purpose: "Proporciona asistencia a los usuarios cuando la necesitan.",
    queSignifica: "Criterio AAA: Ofrece ayuda contextual donde usuario puede necesitarla.\n\nAyuda sensible al contexto = Ayuda específica para la tarea/página actual, NO sólo una sección genérica de 'Ayuda'.\n\nEjemplos AAA compliant:\n\n1. Ayuda inline junto a campos complejos:\n<label for='nif'>NIF\n  <button type='button' aria-label='Ayuda sobre NIF' onclick='showHelp()'>?</button>\n</label>\n<input id='nif' aria-describedby='nif-help'>\n<p id='nif-help' hidden>El NIF tiene 8 dígitos y 1 letra. Ejemplo: 12345678Z</p>\n\n2. Tooltip informativo:\n<input type='password' aria-describedby='pwd-help'>\n<small id='pwd-help'>Mínimo 8 caracteres, 1 mayúscula, 1 número</small>\n\n3. Link a ayuda específica en cada sección:\n<form>\n  <h2>Datos de facturación \n    <a href='#ayuda-facturacion'>¿Cómo rellenar esto?</a>\n  </h2>\n  ...\n</form>\n\n4. Chatbot o asistente virtual en la página\n\n5. Video tutorial específico para proceso actual\n\nDiferencia con niveles A/AA:\n- A/AA: Labels claros, mensajes de error, instrucciones\n- AAA: Además, ayuda contextual ADICIONAL disponible\n\nNo basta con:\n❌ Link genérico 'Ayuda' en footer (no es contextual)\n❌ Manual PDF de 100 páginas (usuario debe buscar)\n\n✅ SÍ cumple AAA:\n✅ Ayuda específica accesible desde donde usuario la necesita\n✅ Ejemplos de entrada correcta\n✅ Instrucciones detalladas para procesos complejos\n\nImplementación con <details>:\n<details>\n  <summary>¿Necesitas ayuda con este campo?</summary>\n  <p>Ingresa tu email en formato nombre@dominio.com</p>\n</details>",
    howToMeet: [
      "Proporciona ayuda contextual para formularios complejos",
      "Ofrece ejemplos de entrada correcta",
      "Proporciona instrucciones detalladas cuando sea necesario",
      "Incluye enlaces a ayuda relevante cerca de controles complejos"
    ],
    sufficientTechniques: [
      { id: "G71", description: "Proporcionar un enlace de ayuda en cada página web" },
      { id: "G193", description: "Proporcionar ayuda por un asistente en la página web" },
      { id: "G194", description: "Proporcionar corrección ortográfica y sugerencias para entrada de texto" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.3.5", url: "https://www.w3.org/WAI/WCAG22/Understanding/help" }
    ]
  },
  {
    id: "error-prevention-all",
    number: "3.3.6",
    name: "Prevención de errores (todos)",
    level: "AAA",
    definition: "Para páginas web que requieren que el usuario envíe información, se cumple al menos uno de los siguientes: Reversible, Verificado, Confirmado.",
    purpose: "Previene errores en todo tipo de envíos de información.",
    queSignifica: "Criterio AAA AMPLIADO del 3.3.4 (AA).\n\nDiferencia con 3.3.4 (AA):\n- AA: Sólo para transacciones legales/financieras, modificar/borrar datos del usuario\n- AAA: Para TODA información enviada por usuario (formularios, comentarios, posts, uploads, etc.)\n\nRequisitos AAA (cumplir AL MENOS UNO):\n\n1. REVERSIBLE: Usuario puede deshacer envío\n<p>Comentario publicado. <button>Deshacer</button> (30 segundos)</p>\n// Email enviado con 'Undo' por 10 segundos (como Gmail)\n\n2. VERIFICADO: Sistema verifica errores y permite corrección\n// Al enviar formulario\nif (email.indexOf('@') === -1) {\n  alert('Email inválido. Por favor corrige.');\n  return false; // No envía hasta corregir\n}\n\n3. CONFIRMADO: Página de revisión antes de enviar\n<h2>Revisa tu comentario antes de publicar</h2>\n<div class='preview'>\n  [Vista previa del comentario]\n</div>\n<button>Editar</button>\n<button>Confirmar y publicar</button>\n\nEjemplos prácticos AAA:\n\n- Blog comments: Vista previa + 'Confirmar publicación'\n- File upload: Lista archivos + 'Confirmas subir estos 3 archivos?'\n- Newsletter signup: Email de confirmación doble opt-in\n- Form complejo: Página 'Resumen' con todos los datos antes de submit\n\nImplementación típica - Wizard multi-paso:\nPaso 1: Ingresa datos\nPaso 2: Revisa datos\nPaso 3: Confirma envío\n\nBeneficio: Reduce errores costosos (envíos equivocados, datos incorrectos, acciones no deseadas).",
    howToMeet: [
      "Permite a los usuarios revertir envíos",
      "Proporciona una página de revisión antes de enviar",
      "Requiere confirmación explícita para todos los envíos",
      "Permite a los usuarios verificar y corregir información"
    ],
    sufficientTechniques: [
      { id: "G164", description: "Proporcionar un período de tiempo después del envío cuando el usuario puede actualizar o cancelar" },
      { id: "G98", description: "Proporcionar la capacidad de revisar y corregir respuestas antes del envío final" },
      { id: "G155", description: "Proporcionar una casilla de verificación además del botón de envío" },
      { id: "G168", description: "Solicitar confirmación para continuar con la acción seleccionada" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.3.6", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all" }
    ]
  },
  {
    id: "accessible-authentication-enhanced",
    number: "3.3.9",
    name: "Autenticación accesible (mejorado)",
    level: "AAA",
    definition: "No se usa una prueba de función cognitiva (como recordar una contraseña o resolver un rompecabezas) para ningún paso en un proceso de autenticación a menos que ese paso proporcione al menos uno de los siguientes: Alternativa, Mecanismo.",
    purpose: "Elimina barreras cognitivas en la autenticación.",
    queSignifica: "Criterio AAA ESTRICTO vs 3.3.8 (AA): Elimina TODA carga cognitiva en autenticación.\n\nDiferencia con 3.3.8 (AA):\n- AA: Permite tests cognitivos si hay alternativa (ej: CAPTCHA con audio)\n- AAA: NINGUNA prueba cognitiva en NINGÚN paso, sin excepciones\n\n❌ Pruebas cognitivas NO permitidas en AAA (ni siquiera con alternativa):\n- Recordar contraseña sin gestor → AAA NO lo acepta\n- CAPTCHA (incluso con audio) → AAA NO lo acepta\n- Preguntas de seguridad ('Ciudad donde naciste?') → AAA NO lo acepta\n- 2FA con código que debes recordar/copiar → AAA NO lo acepta\n\n✅ Autenticación AAA compliant:\n\n1. Biometría (NO requiere memoria):\n- Huella digital\n- Face ID\n- Reconocimiento de voz\n\n2. Gestor de contraseñas integrado:\n<input type='password' autocomplete='current-password'>\nNavegador/gestor rellena automáticamente, usuario NO necesita recordar.\n\n3. Magic links (link de login por email):\nUsuario ingresa email → Recibe link → Click = logged in\n\n4. Hardware tokens (USB security key):\nUsuario inserta llave física, NO necesita recordar nada.\n\n5. OAuth con proveedores externos:\n'Login con Google' (si Google usa biometría, pasa AAA)\n\nRegla AAA simple: Si usuario necesita RECORDAR o RESOLVER algo → NO cumple AAA.\n\nImplementación ideal AAA:\n<button onclick='loginWithBiometric()'>Login con huella</button>\n<button onclick='loginWithMagicLink()'>Enviar link de login</button>\n<!-- Sin campos de contraseña manual -->",
    howToMeet: [
      "Proporciona alternativas a todas las pruebas cognitivas",
      "Usa autenticación biométrica",
      "Soporta gestores de contraseñas sin restricciones",
      "Permite autenticación sin memoria o resolución de problemas"
    ],
    sufficientTechniques: [
      { id: "G218", description: "Proporcionar un mecanismo de autenticación que no depende de una prueba de función cognitiva" }
    ],
    advisoryTechniques: [],
    failures: [],
    resources: [
      { title: "Understanding 3.3.9", url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-enhanced" }
    ]
  }
);

// Exportar datos para uso en la aplicación
// Total: 86 criterios (31 nivel A, 24 nivel AA, 31 nivel AAA)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = wcagData;
}

// Hacer disponible globalmente para el navegador
if (typeof window !== 'undefined') {
  window.wcagData = wcagData;
}

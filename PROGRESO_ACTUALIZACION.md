# Progreso de Actualización de Criterios WCAG 2.2

## Estado Actual

**Fecha:** 15 de noviembre de 2025  
**Tarea:** Añadir campos `nuevoEn22`, `queSignifica` y `ejemplos` a todos los criterios

### Criterios Completados (3/87)

✅ **1.1.1** - Contenido no textual (Nivel A)
- nuevoEn22: ✓
- queSignifica: ✓ (explicación pedagógica completa)
- ejemplos: ✓ (10 ejemplos: incorrecto/correcto para imágenes, iconos, decorativas)

✅ **1.2.1** - Solo audio y solo vídeo grabado (Nivel A)
- nuevoEn22: ✓
- queSignifica: ✓
- ejemplos: ✓ (3 ejemplos: podcast sin/con transcripción)

✅ **1.2.2** - Subtítulos grabado (Nivel A)
- nuevoEn22: ✓
- queSignifica: ✓
- ejemplos: ✓ (3 ejemplos: vídeo HTML5, nota sobre YouTube)

### Criterios Pendientes (84/87)

#### Prioridad ALTA - Criterios Nuevos WCAG 2.2 (6 pendientes)
Estos deben marcarse con `nuevoEn22: true`:
- [ ] 2.4.11 - Foco no oculto (Mínimo) - AA
- [ ] 2.4.12 - Foco no oculto (Mejorado) - AAA
- [ ] 2.4.13 - Apariencia del foco - AAA
- [ ] 2.5.7 - Movimientos de arrastre - AA
- [ ] 2.5.8 - Tamaño del objetivo (Mínimo) - AA
- [ ] 3.2.6 - Ayuda coherente - A
- [ ] 3.3.7 - Entradas redundantes - A
- [ ] 3.3.8 - Autenticación accesible (Mínimo) - AA
- [ ] 3.3.9 - Autenticación accesible (Mejorado) - AAA

#### Prioridad MEDIA - Nivel A (28 criterios)
Los criterios de Nivel A son los más fundamentales:
- [ ] 1.2.3 a 1.2.9 (Pauta 1.2 - Medios tempodependientes)
- [ ] 1.3.1 a 1.3.3 (Pauta 1.3 - Adaptable)
- [ ] 1.4.1, 1.4.2 (Pauta 1.4 - Distinguible)
- [ ] 2.1.1, 2.1.2, 2.1.4 (Pauta 2.1 - Teclado)
- [ ] 2.2.1, 2.2.2 (Pauta 2.2 - Tiempo suficiente)
- [ ] 2.3.1 (Pauta 2.3 - Convulsiones)
- [ ] 2.4.1 a 2.4.4 (Pauta 2.4 - Navegable)
- [ ] 2.5.1 a 2.5.4 (Pauta 2.5 - Modalidades)
- [ ] 3.1.1 (Pauta 3.1 - Legible)
- [ ] 3.2.1, 3.2.2 (Pauta 3.2 - Predecible)
- [ ] 3.3.1, 3.3.2 (Pauta 3.3 - Entrada de datos)
- [ ] 4.1.1, 4.1.2 (Pauta 4.1 - Compatible)

#### Prioridad BAJA - Niveles AA y AAA (restantes)

## Estrategia de Completado

### Opción A: Por Pauta (Recomendado)
Completar todos los criterios de una pauta antes de pasar a la siguiente:
1. ✅ Pauta 1.1 (1 criterio - COMPLETADO)
2. 🔄 Pauta 1.2 (9 criterios - 2/9 completados)
3. ⏳ Pauta 1.3 (6 criterios)
4. ⏳ Pauta 1.4 (13 criterios)
... etc.

**Ventajas:**
- Contexto coherente
- Ejemplos relacionados
- Más fácil mantener el tono

### Opción B: Por Nivel
1. Todos los Nivel A (30 criterios)
2. Todos los Nivel AA (24 criterios)
3. Todos los Nivel AAA (33 criterios)

**Ventajas:**
- Prioriza los más importantes
- Permite lanzar valor incremental

### Opción C: Híbrida (Elegida)
1. ✅ Criterios nuevos WCAG 2.2 con `nuevoEn22: true` (9 criterios)
2. Completar Nivel A por pautas (30 criterios)
3. Completar Nivel AA por pautas (24 criterios)
4. Completar Nivel AAA por pautas (33 criterios)

## Plantillas y Recursos

### Archivos de Referencia
- ✅ `PLANTILLA_CRITERIOS.js` - Estructura completa con guías
- ✅ `CRITERIOS_NUEVOS_WCAG22.md` - Lista de criterios nuevos
- 📄 Contenido krawid: https://krawid.github.io/herramienta-wcag/criterios.html
- 📚 Libro Olga Carreras: `Documentos que componen las Pautas.txt`

### Próximos Pasos Inmediatos

1. **Completar Pauta 1.2** (7 criterios restantes)
   - 1.2.3 a 1.2.9
   - Tema: Medios tempodependientes (audio/vídeo)

2. **Marcar criterios nuevos WCAG 2.2**
   - Buscar y actualizar `nuevoEn22: false` → `true` en 9 criterios

3. **Desarrollar herramienta de generación asistida**
   - Script para facilitar la creación de contenido
   - Aprovechar contenido de krawid como base

## Métricas

- **Progreso general:** 3/87 (3.4%)
- **Ejemplos de código creados:** 16 ejemplos
- **Tiempo estimado por criterio:** 15-20 minutos
- **Tiempo total estimado restante:** 21-28 horas
- **Criterios por sesión (objetivo):** 5-10 criterios

## Notas Importantes

### Calidad sobre Cantidad
- Cada ejemplo debe ser funcional y probado
- Las explicaciones deben ser claras sin sacrificar precisión
- Mantener consistencia en el tono pedagógico

### Fuentes de Contenido
1. **Texto normativo:** Libro de Olga Carreras (mantener intacto)
2. **Explicaciones:** Inspiradas en krawid, adaptadas al español
3. **Ejemplos:** Combinación de:
   - Ejemplos de krawid (traducidos/adaptados)
   - Mejores prácticas de MDN
   - Casos reales del ecosistema español

### Control de Calidad
- [ ] Validar que el código de ejemplo es sintácticamente correcto
- [ ] Verificar que las explicaciones coinciden con WCAG oficial
- [ ] Comprobar que `nuevoEn22: true` solo en los 9 criterios correctos
- [ ] Revisar que no hay duplicados o contradicciones

---

**Última actualización:** 15 nov 2025, 3 criterios completados

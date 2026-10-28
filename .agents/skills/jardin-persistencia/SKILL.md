---
name: jardin-persistencia
description: Revisar o modificar guardado, notas, copias JSON, migraciones y renovación diaria de El jardín de Isis conservando partidas existentes. Usar para contratos de datos y regresiones de persistencia, no para cambios puramente visuales.
---

# Persistencia del jardín

## Alcance y reglas

Leer `AGENTS.md`, `MEMORIA.md` y [PERSISTENCIA.md](../../../docs/PERSISTENCIA.md) desde la raíz del repositorio. Esta skill no autoriza nuevas mecánicas, migraciones fuera de la tarea, instalaciones ni publicaciones. En una auditoría producir diagnóstico sin editar.

Preservar `isis-game-v2`, lectura de `isis-game-v1` y copias `isis-garden` versión 1. No cambiar IDs/límites por conveniencia. El día nuevo solo renueva parterres/hallazgos diarios, no notas, decoración, flores especiales o recuerdos. Las nubes son temporales y no deben entrar en una copia.

## Procedimiento

1. Identificar campo, clave, normalizador y todos sus escritores/lectores reales. Consultar `daily-core.js`, `phase-two-core.js`, `journal-core.js`, `extras.js` o controlador según el caso; no asumir un almacén central único.
2. Definir el caso observable y reproducirlo con datos inventados. No exportar ni inspeccionar notas personales; usar fixtures u origen local aislado.
3. Si hay autorización de cambios, preparar corrección mínima y regresión pertinente. Mantener campos compatibles y suspensión `beforeRestore` antes de importar. No añadir una migración si no es necesaria.
4. Comprobar persistencia al cerrar/ocultar/recargar y antes de actualizar cuando la tarea toque borradores. Recuperar una nota no puede pisar un borrador actual. Distinguir estado en memoria de guardado exitoso.
5. Para importación, considerar fallos de cada escritura y datos incompletos; el flujo actual no es atómico. No declarar rollback como existente ni usar una copia real para ensayar.

## Validación y entrega

Ejecutar las suites pertinentes de [PRUEBAS.md](../../../docs/PRUEBAS.md), luego `npm test`, `npm run build`, sintaxis afectada y diff. Verificar partida antigua/nueva, copia ida/vuelta y cambio de día según el campo. Si falla almacenamiento, comprobar mensaje y conservación de datos.

Entregar campo/contrato afectado, reproducción, cambio, pruebas, límites y estado local. Actualizar documento temático y memoria cuando corresponda, sin datos de jugadores. No hacer push ni activar despliegues con esta skill.

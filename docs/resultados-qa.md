# Resultados de QA

## Resultado vigente

La matriz registra **46 criterios verificados, 31 parciales y 13 pendientes** entre las 30 HU core. Las pruebas automatizadas cubren los comportamientos reproducibles en navegador. [Matriz por criterio](hu-trazabilidad.md)

## Antecedente de auditoría del 1 de diciembre de 2026

Se revisaron las 30 historias y sus tres criterios del Product Backlog. Resultado individual: **34 verificados, 38 parciales y 18 pendientes**. Las pruebas de software aprobadas incluyen casos de rechazo, modos de prueba y confirmaciones locales. [Matriz individual](hu-trazabilidad.md)

| Ejecución local | Resultado |
|---|---|
| Estado | 24 pruebas aprobadas. |
| Navegador amplio | 31 pruebas aprobadas. Incluye censo, despeje, solicitudes, impresión PDF y revisión de desbordamiento. [Resultados](evidencias/auditoria-navegador.json) |
| Producto y comprobaciones puntuales | 7 pruebas de producto y 3 puntuales aprobadas. |
| Inventario | 71 vistas en 390, 768 y 1440 px. |
| Recorridos desde portada | Siete accesos y seis flujos ejercitados en 1440 × 900 y 390 × 844. |
| Grafo, QR, grabación, ETA, arrastre, Excel y manual offline | Decodificación real de QR con vídeo generado en el ensayo. MediaRecorder generó **3.523 bytes de WebM/Opus** en aproximadamente 2 s; el elemento de audio avanzó durante la reproducción. Micrófono sintético. [Medición local](evidencias/auditoria-core.json) |

La prueba de impresión usa el motor de Chromium. La del libro Excel valida SpreadsheetML. Cámara física, percepción háptica, calidad de audio con ruido, lectores de pantalla físicos y recepción entre equipos quedan pendientes.

### Comprobación en GitHub Pages

Tras el [despliegue del código 1d0a27c](https://github.com/nahurramos-spec/landing-page-evacuacces/actions/runs/46596773705), se repitieron los siete accesos y los seis recorridos de aceptación con Chromium en 1440 × 900 y 390 × 844 sobre la URL pública. Pasaron en ambos tamaños. Los 50 recursos publicados coincidieron con los del repositorio. El ensayo público de voz produjo 3.398 bytes de WebM/Opus y verificó que la reproducción avanzaba. También se comprobó que la misión aceptada conserva su brigadista después de 30 s y que la pérdida de señal de prueba activa prioridad después de 120 s. [Evidencia del ensayo público](evidencias/auditoria-pages.json)

## Ejecución histórica de noviembre

Ejecución local: 2026-11-23T01:00:14.736Z. Navegador: Chrome 157.0.8103.79, modo headless en Windows.

- Estado: **24 aprobadas, 0 fallidas**, evidencia TAP.
- Navegador: **31 aprobadas, 0 fallidas**.
- Capturas y auditorías axe: 34 vistas/resoluciones. 0 vistas con infracciones detectadas de las reglas WCAG 2 A/AA y 2.1 AA evaluadas. No es una certificación completa WCAG.
- 0 errores JavaScript; 0 respuestas HTTP de error entre los recursos ejercitados.
- 390, 768, 1024 y 1440 px: landing y dashboard sin desbordamiento de página.
- Texto 200 %: 17 interfaces a 390 y 1440 px sin desbordamiento horizontal de la página ni del área principal. No sustituye la validación humana de legibilidad.
- CSV descargado y PDF generado con el motor de impresión de Chrome. El botón de impresión se verificó por invocación; no se probó el diálogo nativo del sistema operativo en headless.

[Casos completos](escenarios-prueba.md), [JSON de navegador](evidencias/qa-browser.json), [TAP del estado](evidencias/qa-state.tap), [CSV real](evidencias/reporte-prueba.csv), [PDF de impresión](evidencias/reporte-impresion.pdf).

## Incidencias corregidas

| Incidencia observada | Corrección | Verificación |
|---|---|---|
| Botón de alerta móvil por debajo del 40 % de área | Se aumentó el área y se eliminó la reserva de scrollbar que reducía su ancho | Aserción de geometría Desktop/Mobile aprobada |
| Verde sobre azul pálido insuficiente para texto pequeño | Etiquetas de aforo en tinta sobre el fondo original | Auditorías axe posteriores sin esa infracción |
| Tabla del censo desbordaba el contenedor móvil | Reorganización como filas apiladas, etiquetas y ancho fijo | Capturas móviles, overflow y axe aprobados |
| Pruebas leían contenido antes del evento hashchange | Espera del título y del contenido con aserciones reintentables de Playwright | Recorridos de tarjeta y protocolo aprobados |
| Captión del censo adoptaba un ancho mínimo de tabla al apilar filas | Caption con ancho de bloque en Mobile | Comparación visual posterior |
| Comparación de píxeles se ejecutaba en origen vacío | El comparador abre primero el origen local | Métricas generadas desde el mismo origen |

## Alcance de la prueba visual

Se exportaron referencias originales y se tomaron capturas de la implementación. Las láminas comparativas y el error RGB medido están en evidencias. Las diferencias de contenido funcional, estados o controles también alteran esos valores; **no se expresa un porcentaje de fidelidad**. Véase [revisión visual](revision-visual.md).

El inspector estético genérico se ejecutó. Sus exigencias de varias fotografías y movimiento se exceptúan frente al pedido de mantener el sistema de Figma y evitar animaciones innecesarias. No se usa ese inspector para afirmar fidelidad al prototipo.

## Paquete estático y subdirectorios

5 comprobaciones aprobadas: sintaxis/importaciones, recursos CSS, matriz exacta, recorrido bajo dist/ y foco del menú. [Evidencia del paquete](evidencias/qa-static.json).

## Comprobaciones puntuales finales

3 casos adicionales aprobados: PPE/salto al contenido en Desktop y Mobile, y acceso a la aplicación desde landing móvil con texto ampliado. [Evidencia](evidencias/qa-targeted.json).

## Corrección de interfaz de producto

Ejecución: 2026-11-23T01:00:09.371Z. 7 casos aprobados y 0 fallidos. 24 capturas de seis pantallas prioritarias a 390, 768, 1024 y 1440 px. Se comprobó aviso global visible, geometría del icono SOS de 56 × 56, botón de registro completamente visible, ausencia de desbordamiento y auditoría axe sin infracciones en esas capturas. Se verificaron cancelación y confirmación de SOS, aviso previo de emisión, selección de R-015 y presentación del historial anterior sin borrar datos.

[Evidencia JSON](evidencias/revision-producto/qa-producto.json) · [Informe de cambios](revision-producto.md). Los fallos, bloqueos y sensores se operan desde «Controles de prueba»; su disponibilidad sigue cubierta por las pruebas de navegador.

## Reorganización y entrega

Las pruebas anteriores se ejecutaron tras el traslado a js/main.js y assets/images/. Los 25 estilos y recursos visuales conservan su SHA-256. Se añadió una prueba de compatibilidad con las sesiones guardadas anteriormente. Véase [organización del repositorio](organizacion-repositorio.md) y [estado de publicación](antecedentes/despliegue-2026-11.json).

## Verificación de GitHub Pages

Comprobación pública: 2026-11-23T01:08:12.990Z. [Sitio](https://nahurramos-spec.github.io/landing-page-evacuacces/) · [Actions](https://github.com/nahurramos-spec/landing-page-evacuacces/actions/runs/45092436191) · commit comprobado 994dd33c1acc10a7e8119de677d5af073abc6af7.

- Navegador público: **31 aprobadas, 0 fallidas**. [Evidencia](evidencias/publicado/navegador/qa-browser.json).
- Producto público: **7 aprobadas, 0 fallidas**. [Evidencia](evidencias/publicado/producto/qa-producto.json).
- Recursos HTTP y contenido de los fuentes: **35 aprobadas, 0 fallidas**. [Evidencia](evidencias/publicado/recursos-http.json).

Se repitieron los siete puntos de entrada, las interacciones locales, 34 capturas con axe y seis pantallas prioritarias a 390, 768, 1024 y 1440 px. Los recursos públicos coinciden con los fuentes; no se detectaron errores de JavaScript ni recursos ausentes en las rutas ejercitadas. La comprobación no convierte servicios externos, sensores ni protocolos pendientes en funcionalidades reales.

## Incidencia de CI conservada

La [ejecución](https://github.com/nahurramos-spec/landing-page-evacuacces/actions/runs/45092931666) del commit 9288f0fe61a876f3d2d31dadcb65ace2b43e4dfa tuvo 30 casos de navegador aprobados y 1 fallido: «Sensor IoT manual resalta sector y abre emisión de alerta». La URL ya había cambiado a #/evento y el sensor estaba guardado, pero el recuento inmediato de .room.hazard devolvió 0 antes del renderizado de hashchange. Corrección: Usar expect(locator).toHaveCount(1), que espera el mismo resultado requerido sin modificar la aplicación ni rebajar la aserción. No se publicó esta ejecución; la versión anterior continuó disponible. Ver Actions para la ejecución posterior de corrección.

[Registro](evidencias/incidencia-ci.json) · [Artefacto de la ejecución fallida](https://github.com/nahurramos-spec/landing-page-evacuacces/actions/runs/45092931666/artifacts/14781509892). Este fallo no se cuenta como aprobado ni se elimina del historial.

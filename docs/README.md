# EvacuAccess

Aplicación de evacuación inclusiva con siete recorridos para participantes, visitantes, brigadistas y administración. Las preferencias, solicitudes y misiones se conservan en el navegador. Las comunicaciones de emergencia se ensayan localmente. [Abrir EvacuAccess](https://nahurramos-spec.github.io/landing-page-evacuacces/)

## Ejecución y pruebas

Desde la raíz, ejecutar `npm ci` y `npm start`. Abrir http://127.0.0.1:4173/. La fuente HTML también está disponible en /pages/index.html.

Con el servidor activo, ejecutar `npm test`, `npm run test:browser` y `npm run test:product`. Playwright utiliza Chrome disponible o Chromium instalado con `npx playwright install chromium`. Ejecutar `npm run build` antes de `npm run test:static`.

## Organización y validación

La entrada fuente está en pages/, los recursos en assets/, los estilos en css/ y los módulos en js/. GitHub Actions construye dist/, verifica su entrada y publica ese paquete en Pages. Las pruebas escriben en test-results/, excluido de Git. Para repetir la comparación visual, ejecutar primero la prueba de navegador y después node tests/visual-compare.mjs con el servidor local activo.

[Matriz de trazabilidad](hu-trazabilidad.md) · [Validación y evidencias](validacion.md)

## Archivos técnicos y créditos

Los scripts construyen y sirven el sitio. Las pruebas y sus dependencias de desarrollo permiten repetir la validación. El archivo de bloqueo fija las versiones. El workflow publica el paquete probado y conserva sus resultados por separado. Los atributos de Git normalizan finales de línea y las exclusiones mantienen archivos generados fuera del repositorio.

Las referencias de Figma y sus atribuciones se conservan en el [archivo de diseño](https://github.com/nahurramos-spec/landing-page-evacuacces/tree/8acb5887f0810d452d610e84e7b95cf524b4f57c/docs/figma). Atkinson Hyperlegible incluye su licencia en assets/fonts/OFL.txt y jsQR en js/vendor/jsqr/LICENSE. Los retratos corresponden al diseño del producto.
## Alcance operativo y dependencias

El sitio en GitHub Pages ejecuta el escenario en el navegador. El censo, las solicitudes, el chat y la auditoría se conservan en localStorage del origen. Los roles son selectores de demostración. Se deben usar datos de prueba. Con almacenamiento bloqueado o sin espacio, los cambios pueden durar únicamente durante la sesión abierta.

| Función disponible | Límite de la comprobación |
|---|---|
| Vibración y síntesis de voz | El navegador decide disponibilidad, activación por gesto, interrupciones y permisos. Se mantiene texto accesible. No se verificaron percepción háptica, volumen físico ni reproducción audible en un teléfono. |
| Cámara y lector QR | Por HTTPS o localhost, solicita permiso y coteja el código con la salida o el refugio seleccionado. Usa BarcodeDetector o jsQR 1.4.0, incluido localmente bajo su licencia Apache-2.0. El QR de acceso de visitantes conserva su flujo de ejemplo. Una fotografía del QR de llegada también puede leerse; el QR no autentica la ubicación. |
| Grabación de voz | Usa MediaRecorder, solicita 16 kbit/s y detiene la grabación a los 12 s. El códec depende del navegador. Verifica el tamaño del Blob antes de guardarlo (1–49 999 bytes). La muestra de Chromium con micrófono sintético midió 3.523 bytes. No se ha probado transmisión en 2G ni inteligibilidad con ruido. |
| Ruta y ETA | El grafo usa anchos, pendientes, distancias, obstáculos y velocidades de ejemplo. La ubicación inicial está prefijada. El margen de 5 min y la pendiente del modelo carecen de validación para un edificio físico. El ETA del brigadista es una cuenta regresiva de escenario. |
| Temporizadores | Se conservan plazos absolutos de asignación e inactividad y se procesan con la aplicación abierta. El navegador puede suspender una pestaña. La pérdida de señal y el movimiento pertenecen al escenario. Se requiere telemetría real para detectar un dispositivo desconectado. |
| Reportes | CSV y SpreadsheetML XML se descargan. PDF depende del diálogo de impresión del navegador. Datos y tiempos proceden de la sesión. |
| Manual y refugios | Falta el protocolo autorizado de abordaje y transferencia por perfil, con pasos, ilustraciones reproducibles, fuente, versión aprobada y personal necesario por técnica. La copia offline conserva únicamente el perfil y las fichas disponibles. También falta certificación profesional de los refugios y de sus rutas. |
| Accesibilidad | Se usan indicadores estáticos para situaciones en que el backlog solicita parpadeos. Están pendientes evaluación profesional del estímulo, pruebas de lectores de pantalla con usuarios y comprobación física en otros navegadores. |

## Arquitectura mínima para operación entre equipos

1. Una API autenticada por rol y sede, autorizaciones por misión y almacenamiento transaccional deben custodiar PPE, censo y eventos. Usar identificadores idempotentes, versión de estado, registro de accesos y política de retención. La propagación al panel requiere un canal de eventos autenticado, recuperación tras reconexión y acuses por equipo.
2. Un trabajador de servidor debe gestionar vencimientos duraderos, reasignaciones y reintentos. La entrega push requiere suscripciones consentidas y soporte del sistema operativo. Contabilizar recepción solo tras un acuse. Para medios, almacenar archivos con límites, caducidad y acceso por misión.
3. El posicionamiento interior requiere un plano levantado y validado, balizas o fuente de coordenadas autorizada, asociación por piso y medidas de precisión y latencia. Los sensores IoT requieren un gateway autenticado, webhook validado, marcas de tiempo y pruebas de extremo a extremo antes de comprometer umbrales de 1 o 3 s.
4. La integración con Bomberos y SAMU requiere acuerdos operativos, receptores autorizados, transporte cifrado y pruebas coordinadas. El acceso temporal necesita permisos mínimos, tokens de corta duración, verificación y revocación del lado servidor al cerrar el evento. Hoy el paquete y su expiración son locales.

La revisión de los criterios y los resultados de los ensayos se encuentra en la [matriz de trazabilidad](https://github.com/nahurramos-spec/landing-page-evacuacces/blob/8acb5887f0810d452d610e84e7b95cf524b4f57c/docs/hu-trazabilidad.md).

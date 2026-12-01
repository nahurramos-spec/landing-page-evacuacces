# Auditoría de las 30 historias core

Revisión del 1 de diciembre de 2026. Las historias se seleccionaron mediante la [matriz de Figma](figma/criterios-oficiales.json). Los criterios se transcribieron del Product Backlog de `upc-pre-202610-1ASI0385-15283-EvacuAcces-report-tb1 (4).docx` entregado por el equipo. La matriz visual conserva su clasificación original del prototipo.

**46 verificados, 31 parciales y 13 pendientes.** La auditoría anterior registró 34, 38 y 18 respectivamente. Las pruebas para la defensa distinguen los eventos reales entre pestañas, las señales de prueba y las integraciones externas pendientes. Verificado indica cumplimiento en el alcance probado. Parcial identifica una parte aún sin cumplir o medir. Pendiente identifica la ausencia del comportamiento solicitado. La evidencia de dependencias ausentes es la inspección de implementación. Las pruebas de navegador utilizan el escenario local.

| Historia | CA01 | CA02 | CA03 |
|---|---|---|---|
| HU-02 · Receptar alertas de emergencia por vibración háptica | Parcial | Parcial | Parcial |
| HU-03 · Visualizar alertas estroboscópicas e indicadores visuales | Pendiente | Verificado | Verificado |
| HU-04 · Narrar por síntesis de voz para personas con discapacidad visual | Parcial | Verificado | Verificado |
| HU-05 · Modos de pantalla mate y antiparpadeo para astigmatismo/miopía | Verificado | Verificado | Verificado |
| HU-06 · Confirmación de recepción de alerta | Verificado | Parcial | Parcial |
| HU-07 · Señalización de orientación direccional en pantalla | Pendiente | Verificado | Verificado |
| HU-08 · Solicitud de ayuda en lengua de señas / ayuda gestual | Verificado | Verificado | Parcial |
| HU-10 · Envío automático de estatus "A salvo en zona segura" | Verificado | Parcial | Parcial |
| HU-12 · Tarjetas rápidas de comunicación no verbal | Verificado | Parcial | Verificado |
| HU-17 · Cálculo de ruta dinámicamente accesible (Sin escaleras) | Verificado | Parcial | Verificado |
| HU-18 · Alerta de bloqueo de ascensores y reenrutamiento | Verificado | Verificado | Verificado |
| HU-21 · Botón de auxilio inmediato y transmisión de ubicación GPS/Indoor | Verificado | Parcial | Parcial |
| HU-24 · Notificación de llegada de brigadista de rescate | Verificado | Verificado | Verificado |
| HU-25 · Estimación del tiempo de desplazamiento adaptado | Verificado | Parcial | Verificado |
| HU-27 · Chat de voz/texto con el brigadista de zona | Verificado | Parcial | Parcial |
| HU-29 · Guía hacia la Zona de Refugio Temporal | Pendiente | Verificado | Parcial |
| HU-31 · Panel web de control para administradores de edificios | Verificado | Verificado | Pendiente |
| HU-32 · Mapeo y localización en tiempo real sin barridos a ciegas | Verificado | Parcial | Pendiente |
| HU-33 · Emisión de alertas masivas y personalizadas | Verificado | Parcial | Parcial |
| HU-34 · Asignación automática de rescate a brigadistas cercanos | Parcial | Pendiente | Verificado |
| HU-36 · Indicador de requerimiento de comunicación accesible para brigadistas | Verificado | Parcial | Verificado |
| HU-37 · Registro manual de evacuación por parte del brigadista | Verificado | Verificado | Verificado |
| HU-39 · Visualización de áreas y zonas de refugio despejadas o colapsadas | Verificado | Parcial | Parcial |
| HU-40 · Reportes post-evento y auditoría de tiempos de respuesta | Verificado | Verificado | Verificado |
| HU-41 · Control de brigadistas activos por sector | Parcial | Verificado | Parcial |
| HU-42 · Integración con sistemas de detección de incendios (Sensores IoT) | Pendiente | Pendiente | Parcial |
| HU-43 · Protocolo de transferencia física asistida para brigadistas | Parcial | Pendiente | Parcial |
| HU-44 · Alerta de pérdida de señal o usuario estático | Parcial | Parcial | Pendiente |
| HU-45 · Notificación automática a servicios de emergencia externos (Bomberos/Samu) | Pendiente | Pendiente | Pendiente |
| HU-47 · Marcación rápida de evacuación completa por sector | Verificado | Verificado | Verificado |

## Revisión individual

### HU-02 · Receptar alertas de emergencia por vibración háptica

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El patrón de vibración para emergencias debe ser continuo y sin interrupción a diferencia de las notificaciones convencionales. | Solicitar el patrón | llamada de 5 s renovada mientras la alerta está activa; continuidad física depende del dispositivo. | Parcial | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La alerta por vibración debe activarse en tiempo real sin depender de la reproducción y volumen de audio del dispositivo. | Entrar con háptica habilitada | se solicita sin audio; la recepción remota inmediata requiere mensajería. | Parcial | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | El sistema debe permitir la detención de la vibración únicamente tras confirmar la alerta manualmente o al finalizar la emergencia. | Confirmar o cerrar | se cancela el patrón; navegador y sistema también pueden interrumpirlo. | Parcial | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-03 · Visualizar alertas estroboscópicas e indicadores visuales

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La pantalla debe parpadear en rojo o amarillo con una frecuencia fija y segura para evitar crisis fotoepilépticas. | Inspeccionar alerta | se conserva indicación estática; falta frecuencia validada profesionalmente. | Pendiente | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | El tipo de emergencia debe mostrarse con tipografía de alto contraste y tamaño mínimo de 24pt. | Medir el título de la alerta en temas estándar y alto contraste en 390 y 1440 px | El tipo de evento conserva al menos 32 px CSS (24 pt) y contraste medido superior a 4,5:1. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | La alerta visual debe mostrarse en primer plano dentro de la aplicación. La superposición sobre otras aplicaciones o la pantalla de bloqueo depende de los permisos del dispositivo y no está garantizada en la versión web. | Abrir alerta | vista principal de la aplicación con acción de confirmación. El alcance exigido dentro de la web está disponible. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-04 · Narrar por síntesis de voz para personas con discapacidad visual

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El audio de las instrucciones debe emitirse utilizando comandos direccionales relativos simples (ej. "Avance 10 metros a la derecha"). | Capturar la locución al pedir voz antes y después de avanzar | La locución usa la distancia y el destino del tramo actual; faltan escucha física y validación de orientación relativa en el edificio. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA02 | La síntesis de voz debe reproducirse al volumen máximo que permita la aplicación, el volumen del sistema depende del dispositivo. | Revisar solicitud a SpeechSynthesis | volumen de la locución fijado en 1, máximo de la aplicación. | Verificado | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | El sistema debe repetir la última instrucción direccional si el usuario se detiene por mucho tiempo o si este lo solicita tocando la pantalla. | Repetir dos veces la instrucción del mismo tramo | La petición manual repite el texto del tramo y lo anuncia. No se mide la detención física. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-05 · Modos de pantalla mate y antiparpadeo para astigmatismo/miopía

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La interfaz debe permitir la conmutación a un fondo negro mate con tipografía amarillo fosforescente. | Conmutar contraste | tema negro y amarillo aplicado. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | El sistema debe suprimir cualquier animación o destello intermitente cuando este modo esté activo. | Revisar alerta y estilos de contraste | representación estática, animaciones suprimidas en el modo. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | La configuración del modo visual debe guardarse de manera persistente en el dispositivo para futuras activaciones de la aplicación. | Recargar preferencias | contraste conservado en el origen. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-06 · Confirmación de recepción de alerta

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El botón de confirmación debe abarcar al menos el 40% del área de la pantalla para facilitar su pulsación táctil. | Medir la confirmación con el navegador | control ocupa al menos 40 % del área de referencia probada. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Al confirmarse, el sistema debe enviar inmediatamente el cambio de estado hacia el panel del brigadista. | Confirmar y consultar el estado | Evacuando en el navegador; el envío al panel de otro equipo está pendiente. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | La pulsación del botón de confirmación debe generar una retroalimentación háptica (vibración corta) para confirmar que la acción fue registrada. | Confirmar con háptica | solicitud corta al dispositivo compatible; falta comprobación táctil física. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-07 · Señalización de orientación direccional en pantalla

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | Las flechas direccionales deben reorientarse en tiempo real según el rumbo y posición del dispositivo. | Avanzar por la ruta | flecha de ejemplo; falta rumbo y posición medidos. | Pendiente | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La app debe usar codificación cromática (Verde -> Vía libre, Rojo -> Bloqueado) en la simbología direccional. | Consultar tramo y aplicar bloqueo | la etiqueta de dirección distingue vía libre verde y bloqueo rojo con texto. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | Las flechas deben mostrarse de forma continua sin transiciones ni efectos de parpadeo. | Inspeccionar flecha durante el avance | gráfico continuo y estático. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-08 · Solicitud de ayuda en lengua de señas / ayuda gestual

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La solicitud debe marcar la ficha del usuario con la etiqueta visual "Requiere Comunicación Gestual/Señas". | Solicitar ayuda gestual y abrir misión | necesidad y canal visibles en la ficha. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La interfaz debe desplegar tarjetas con pictogramas básicos de emergencia para la comunicación frente a frente. | Abrir tarjetas desde alerta | pictogramas con sus textos de emergencia. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | La solicitud de ayuda gestual debe priorizar la asignación a brigadistas que cuenten con certificación en lenguaje de señas en su perfil. | Pedir comunicación gestual y comparar candidatos del mismo piso con competencias distintas | El algoritmo prioriza el perfil ficticio que registra señas. No hay verificación profesional de certificados. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-10 · Envío automático de estatus "A salvo en zona segura"

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El cambio de estado a "A salvo" debe ejecutarse por geofencing al ingresar al perímetro del punto de reunión o mediante escaneo QR. | Escanear QR equivocado y luego el QR de salida | el decodificador rechaza el primero y registra A salvo con el segundo. Ensayo con fotogramas sintéticos. | Verificado | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | El usuario debe recibir una confirmación accesible (vibración prolongada o mensaje hablado) indicando el fin del peligro. | Confirmar llegada al punto de reunión | solicitud prolongada de vibración y voz según preferencias; faltan comprobaciones físicas. | Parcial | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | El sistema central debe restar automáticamente a este usuario del listado de "Personas en Peligro" en el dashboard de la brigada. | Consultar contadores tras llegar | disminuye el riesgo local; falta servidor central. | Parcial | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-12 · Tarjetas rápidas de comunicación no verbal

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La sección de tarjetas de emergencia debe ser accesible con un solo toque o deslizamiento desde la pantalla de alerta principal. | Abrir tarjetas desde alerta | un toque abre comunicación. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Las tarjetas deben estar diseñadas en alta resolución con texto en español claro e iconos universales. | Revisar tarjetas | texto en español y recursos gráficos; universalidad de los iconos pendiente de validación con usuarios. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | La tarjeta seleccionada debe expandirse a pantalla completa para facilitar su lectura por terceros a una distancia prudente. | Abrir una tarjeta en móvil y escritorio, salir con toque o Escape | El diálogo ocupa las dimensiones del viewport en ambos formatos. Lectura humana a distancia pendiente de evaluación. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-17 · Cálculo de ruta dinámicamente accesible (Sin escaleras)

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El algoritmo de trazado de rutas debe excluir estrictamente cualquier tramo que contenga escalones o gradas, asignándoles un peso infinito en el cálculo. | Resolver el grafo con atajo por escalera | el tramo se excluye y el recorrido al patio mide 80 m en el modelo. | Verificado | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | Debe priorizar la trayectoria a través de rampas con inclinación reglamentaria frente a desniveles pronunciados. | Resolver con rampas de 6 % y 14 % | selecciona la de 6 %; dimensiones y conformidad reglamentaria del edificio sin validar. | Parcial | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | La ruta debe evitar pasillos estrechos, seleccionando exclusivamente los corredores de mayor amplitud física para el tránsito de sillas de ruedas. | Comparar el paso corto de 95 cm con una alternativa cuyo ancho mínimo es de 150 cm | El grafo prefiere el mayor ancho mínimo del trayecto accesible y descarta pasos inferiores a 90 cm. Dimensiones de ejemplo. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-18 · Alerta de bloqueo de ascensores y reenrutamiento

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | Al declararse la emergencia, la app debe marcar automáticamente los ascensores como "No Disponibles / Fuera de Servicio". | Emitir un evento | ambos ascensores se marcan bloqueados en el escenario. | Verificado | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | El sistema debe emitir una advertencia restrictiva bloqueando la acción si el usuario intenta forzar manualmente la ruta por un ascensor. | Consultar ascensor bloqueado | advertencia restrictiva; el motor excluye los ascensores. | Verificado | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | El sistema debe calcular un desvío inmediato hacia la Zona de Refugio Temporal más cercana dentro del mismo nivel. | Bloquear corredor norte | búsqueda de refugio accesible en este piso; A inaccesible y B alcanzable. | Verificado | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-21 · Botón de auxilio inmediato y transmisión de ubicación GPS/Indoor

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El botón de auxilio SOS debe estar fijado y visible en la parte inferior de la pantalla durante toda la experiencia de evacuación. | Desplazar la ruta y abrir SOS | acción persistente inferior disponible. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Al presionar SOS, la app debe transmitir inmediatamente el número de piso, aula/sala y coordenadas internas al panel del rescatista. | Registrar SOS | piso y aula del escenario se comparten localmente; faltan coordenadas físicas y transmisión. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | La aplicación debe brindar confirmación visual y/o háptica informando al usuario que la solicitud fue enviada correctamente. | Registrar solicitud, forzar error y reintentar | confirmación local y recuperación; sin acuse remoto de envío. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-24 · Notificación de llegada de brigadista de rescate

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | Al ser asignada una tarea de rescate, la pantalla del usuario debe desplegar una tarjeta con foto, nombre y rol del brigadista en camino. | Asignar a Luis y consultar asistencia | ficha con foto de muestra, nombre y rol. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | La interfaz debe incluir un contador con la estimación de tiempo de arribo (ETA) actualizada en tiempo real. | Consultar asistencia en dos instantes | ETA decreciente del escenario; no mide desplazamiento físico. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | Si la tarea de rescate es reasignada a otro rescatista, la aplicación debe actualizar automáticamente la tarjeta con los nuevos datos. | Dejar vencer la asignación | la ficha actualiza el nombre y el ETA de Carla. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-25 · Estimación del tiempo de desplazamiento adaptado

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El sistema debe multiplicar la distancia del trayecto por una tasa de velocidad reducida personalizable en el perfil | Editar ritmo a 0,2 m/s | 80 m ÷ 0,2 m/s equivalen a 7 min redondeados. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Si el tiempo de evacuación calculado supera el margen de tiempo seguro del área, la app debe emitir una alerta temprana prioritaria. | Superar el margen considerando tiempo transcurrido y recorrido restante | La advertencia se actualiza con el reloj, ritmo y avance; el margen de seguridad físico sigue sin validar. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | Mientras el ritmo de marcha del usuario se mantenga dentro del margen seguro, el cronómetro en pantalla debe mostrarse en color verde. | Observar el reloj antes y después de avanzar y superar el margen | Cronómetro verde dentro del margen del escenario y aviso de exceso al superarlo. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-27 · Chat de voz/texto con el brigadista de zona

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La interfaz del chat debe ofrecer botones de respuestas rápidas de un toque (ej. "Estoy bien", "Hay humo", "No puedo moverme"). | Pulsar una respuesta rápida | mensaje incorporado con un toque. | Verificado | [Código](../js/media.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | La transmisión de mensajes de voz debe optimizarse con compresión severa (<50KB) para funcionar en redes inestables. | Grabar y reproducir Opus | tamaño inferior a 50 000 bytes, validación antes de guardar; entrega por red inestable pendiente. | Parcial | [Código](../js/media.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | Si el mensaje falla por falta momentánea de red, el sistema debe reintentar el envío en segundo plano hasta garantizar su entrega. | Interrumpir conexión, guardar un mensaje y restablecerla | Se reintenta automáticamente el mismo registro, sin duplicarlo. Falta entrega remota confirmada y ejecución con aplicación cerrada. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-29 · Guía hacia la Zona de Refugio Temporal

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La aplicación debe identificar y priorizar las Zonas de Refugio Temporal que cuenten con certificación cortafuego en el nivel actual del usuario. | Consultar refugios | ubicaciones ficticias disponibles; falta inventario con certificación cortafuego. | Pendiente | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Si existen dos áreas de refugio en el mismo nivel, la app debe elegir automáticamente la zona con menor ocupación actual de personas. | Entrar en Refugios con A y B accesibles; excluir luego B por piso | Recomienda B con dos ocupantes frente a tres en A; filtra disponibilidad, piso y recorrido antes de ordenar. Aforo del escenario. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | La aplicación debe trazar la ruta interactiva paso a paso y confirmar cuando el usuario haya cruzado físicamente el umbral del refugio. | Seguir ruta y leer QR del refugio | navegación y lectura locales; no se mide el cruce físico del umbral. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-31 · Panel web de control para administradores de edificios

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El dashboard web debe mostrar contadores numéricos en vivo categorizados en: Personas en Riesgo, Evacuando, En Refugio y Evacuados. | Confirmar llegada y revisar dashboard | cuatro contadores derivados del censo local. | Verificado | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La interfaz web debe ser completamente responsiva, adaptándose correctamente a monitores gigantes de salas de control y laptops. | Abrir el dashboard y medir el viewport a 1920 × 1080 y 2560 × 1440 además de las resoluciones previas | Cuatro contadores presentes y página sin desplazamiento horizontal. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | Los contadores deben actualizarse automáticamente (sumando o restando) mediante WebSockets cada vez que un usuario cambie de estado. | Revisar actualización entre vistas | faltan servidor de eventos y WebSockets entre dispositivos. | Pendiente | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-32 · Mapeo y localización en tiempo real sin barridos a ciegas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El plano debe representar a cada usuario mediante marcadores (pines) de colores diferenciados según su tipo de discapacidad. | Expandir Marcadores individuales en el plano | 65 marcadores identifican personas, área, necesidades por color y texto y acceso a su ficha. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA02 | Las coordenadas de ubicación de cada persona deben actualizarse y moverse visualmente en el mapa con un desfase máximo de 3 segundos. | Mover un marcador con el evento de posición de prueba | La ficha cambia de área en el mapa y persiste. Faltan coordenadas físicas y medición del desfase del posicionamiento. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | Los usuarios que presenten múltiples condiciones deben tener un marcador con un borde rojo parpadeante para denotar prioridad crítica. | Inspeccionar marcador prioritario | prioridad estática; parpadeo pendiente de evaluación de seguridad. | Pendiente | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-33 · Emisión de alertas masivas y personalizadas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El sistema debe permitir la selección del alcance del disparo de alarma: "Todo el Edificio" o por selección específica de "Pisos / Sectores". | Elegir Todo el edificio o Piso 2 y revisar | se conserva el alcance seleccionado. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La orden transmitida desde el panel debe activar las respuestas hápticas, visuales o sonoras de la aplicación en los dispositivos de los usuarios, según lo que permita cada dispositivo. | Emitir Incendio con un recorrido de usuario abierto en otra pestaña | La otra pestaña del origen presenta la alerta al recibir el evento; faltan distribución y activación en dispositivos remotos. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | El panel debe mostrar un mensaje de confirmación detallando cuántos dispositivos han recibido exitosamente la señal de evacuación en tiempo real. | Consultar el resultado de la emisión y recargar | Se acredita una pestaña receptora, una sola vez por emisión y pestaña; no se cuentan dispositivos externos. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-34 · Asignación automática de rescate a brigadistas cercanos

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El algoritmo debe vincular una alerta SOS con el brigadista disponible que tenga la menor distancia física, priorizando siempre a los que se encuentren en el mismo piso. | Registrar SOS y comparar candidatos por piso, disponibilidad, distancia y asistencia | Asignación inicial automática del escenario y reasignación tras 30 s. Las distancias físicas se sustituyen por valores del plano de muestra. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA02 | El brigadista seleccionado debe recibir una notificación push prioritaria ("Misión Asignada") que encienda su pantalla con los datos exactos del usuario. | Asignar una misión | ficha local disponible; falta recepción push prioritaria en otro terminal. | Pendiente | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | Si el brigadista asignado no confirma la recepción de la tarea en 30 segundos, el sistema debe reasignar la misión automáticamente al siguiente rescatista. | Asignar y dejar pasar 30 s sin aceptar | asignación cambia al siguiente disponible con la aplicación abierta. | Verificado | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-36 · Indicador de requerimiento de comunicación accesible para brigadistas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La pantalla de misión del brigadista debe indicar claramente el tipo de condición con una franja de advertencia (ej. "Usuario Sordo"). | Abrir la ficha de la misión asignada | La franja identificativa presenta necesidades reales del registro seleccionado y su canal. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA02 | La app debe sugerir el protocolo de abordaje correcto paso a paso para la discapacidad específica del usuario. | Consultar recomendaciones en la ficha | Se ofrece orientación de comunicación accesible con fuente profesional identificada. Falta protocolo institucional paso a paso aprobado por discapacidad. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | El perfil debe advertir explícitamente sobre qué estímulos evitar si el usuario tiene vulnerabilidades sensoriales secundarias. | Consultar comunicación accesible | advertencia explícita de evitar destellos. | Verificado | [Código](../js/brigadier.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-37 · Registro manual de evacuación por parte del brigadista

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La lista de personas asignadas al brigadista debe incluir un botón de acción rápida "Marcar como Rescatado". | Abrir misión y confirmar rescate | se registra una vez y se muestran los datos de la misión. | Verificado | [Código](../js/brigadier.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La marcación manual debe descontar al instante a la persona del censo de usuarios en peligro mostrado a la administración. | Comparar censo antes y después | la persona sale del grupo en peligro en el dashboard local. | Verificado | [Código](../js/brigadier.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | El sistema debe permitir seleccionar a múltiples usuarios simultáneamente para aplicar un marcado de rescate masivo. | Seleccionar dos misiones y confirmar | rescate múltiple de la selección. | Verificado | [Código](../js/brigadier.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-39 · Visualización de áreas y zonas de refugio despejadas o colapsadas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El panel de administración debe contar con selectores para cambiar el estado de cualquier Zona de Refugio con un solo clic. | Pulsar un estado en administración | cambia el refugio seleccionado con una acción. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Al marcar una zona como "Inoperativa/En Peligro", el sistema debe desviar automáticamente a los usuarios que se dirigían a ella. | Declarar A en peligro | el estado local cambia el destino; falta distribución a usuarios remotos. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | Al marcar una zona como "Lleno/Saturado", la interfaz debe advertir visualmente (color) a los demás coordinadores de emergencia. | Marcar refugio lleno | advertencia visual en el mismo navegador; faltan avisos a coordinadores externos. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-40 · Reportes post-evento y auditoría de tiempos de respuesta

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El sistema debe permitir la descarga de informes estructurados en PDF y Excel detallando tiempos de respuesta, tasa de evacuación y fallas. | Registrar incidencia, reintentar y generar reporte de sesión | La salida de impresión PDF y el libro Excel XML incluyen tiempos de misión, tasa de evacuación, incidencias y solicitudes fallidas históricas. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA02 | Los datos exportados deben desglosarse por sectores, pisos y tipos de necesidades de accesibilidad. | Exportar censo | libro y CSV incluyen piso, sector y necesidades; la vista imprimible contiene desgloses. | Verificado | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | El informe PDF generado debe contener gráficos analíticos que crucen la cantidad de personas rescatadas con su tiempo límite de seguridad. | Consultar los intervalos de tiempo del reporte en la vista de impresión | El gráfico cuenta rescates completados en hasta 1 min, más de 1 a 5 min y más de 5 min. El límite de referencia es de escenario. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-41 · Control de brigadistas activos por sector

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | Los brigadistas deben ser representados en el mapa mediante iconos de estado cromáticos (Verde: Disponible, Amarillo: En Misión, Gris: Desconectado). | Comparar fichas del plano de cobertura por sector | Los estados se distinguen con color y texto en cada sector. Posiciones de brigadistas de muestra. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA02 | La consola debe permitir reasignar sectores de patrullaje a los brigadistas arrastrando sus iconos en el mapa. | Arrastrar Luis al sector Sur y probar selector de teclado | el estado de patrullaje cambia por ambas vías. | Verificado | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | Si un brigadista pierde conexión a la red por más de 30 segundos, su marcador debe cambiar a color gris automáticamente. | Iniciar pérdida de señal de Luis y avanzar 31 s | El marcador pasa a gris automáticamente. Se usa un escenario temporizado; falta heartbeat de un equipo real. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

### HU-42 · Integración con sistemas de detección de incendios (Sensores IoT)

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La plataforma web debe disponer de un endpoint API (Webhook) para conectarse con los paneles de detección de incendios (ej. Honeywell/Bosch). | Revisar interfaces de entrada | falta webhook autenticado para paneles IoT. | Pendiente | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Al recibir el disparo de un sensor, el sistema debe disparar la alerta de evacuación a las apps en menos de 1 segundo. | Activar evento de prueba | no hay señal de sensor ni entrega en apps que pueda medirse en menos de 1 s. | Pendiente | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | El panel del administrador debe iluminarse en rojo en el sector específico del sensor disparado sin que el operador lo marque manualmente. | Activar incendio de prueba | el sector se resalta; la fuente es manual. | Parcial | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-43 · Protocolo de transferencia física asistida para brigadistas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La app del brigadista debe incluir un "Manual de Transferencia" con ilustraciones paso a paso accesible en modo fuera de línea. | Desde misión abrir manual, guardar y abrir offline | copia autónoma disponible; faltan guías ilustradas aprobadas. | Parcial | [Código](../js/manual.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | Las guías deben especificar detalladamente el número de brigadistas necesarios según la técnica de evacuación. | Revisar campos de la ficha | infraestructura para personal requerido; faltan cantidades autorizadas por técnica. | Pendiente | [Código](../js/manual.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | El sistema debe sugerir primero la técnica de rescate que coincida con el perfil de discapacidad del usuario asignado. | Consultar manual con perfil de misión | filtro de necesidades operativo; no existen técnicas aprobadas que sugerir. | Parcial | [Código](../js/manual.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-44 · Alerta de pérdida de señal o usuario estático

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El sistema debe marcar una alerta roja de "Posible Usuario Inconsciente/Inmóvil" si no hay desplazamiento tras 120 segundos de emitida la alarma. | Iniciar inactividad y dejar vencer 120 s; comparar con un movimiento de prueba | El escenario marca prioridad y la expone en mapa y fichas. Falta detección de movimiento físico. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA02 | La ubicación del usuario inmóvil debe posicionarse al inicio de la lista de prioridades de rescate del brigadista. | Consultar mapa y listas después del vencimiento | La persona aparece priorizada en solicitudes y brigada, con la ubicación compartida del escenario; falta posición medida. | Parcial | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |
| CA03 | El pin del usuario estático debe comenzar a parpadear en rojo en el mapa táctico para captar la atención del administrador. | Revisar pin prioritario | indicación estática; sin parpadeo validado. | Pendiente | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-45 · Notificación automática a servicios de emergencia externos (Bomberos/Samu)

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La plataforma debe permitir el envío de un paquete de datos cifrado con la localización de usuarios atrapados a los servicios externos. | Preparar paquete | resumen local; faltan canal cifrado autorizado y destinatarios integrados. | Pendiente | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Debe generar un enlace web seguro de acceso temporal para que los bomberos visualicen el mapa desde sus terminales. | Consultar acceso temporal | falta URL segura expedida por un servidor. | Pendiente | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | El token del enlace debe expirar automáticamente al concluir la emergencia bloqueando accesos posteriores. | Cerrar evento | expiración local visible; falta revocación de un token operativo. | Pendiente | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-47 · Marcación rápida de evacuación completa por sector

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La aplicación móvil del brigadista debe disponer del botón "Sector/Piso Despejado" con confirmación de seguridad. | Abrir despeje y confirmar con censo pendiente | la guarda rechaza la operación hasta completar el sector. | Verificado | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La acción debe requerir un deslizador de confirmación (slider) para evitar marcaciones de "despeje total" accidentales. | Llevar deslizador al final con teclado y marcar verificación | se exige confirmación deliberada. | Verificado | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | Al confirmarse la acción, el piso completo debe cambiar a color verde en la consola del centro de mando. | Confirmar sectores, comparar el piso con personas pendientes y después con todas a salvo | El indicador de la consola cambia a verde solo para el edificio y piso cuyo censo está a salvo y cuyos sectores están verificados. Consola local. | Verificado | [Prueba dirigida](../tests/defense.mjs) · [Resultado](evidencias/defensa-local.json) |

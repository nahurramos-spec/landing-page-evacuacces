# Auditoría de las 30 historias core

Revisión del 1 de diciembre de 2026. Las historias se seleccionaron mediante la [matriz de Figma](figma/criterios-oficiales.json). Los criterios se transcribieron del Product Backlog de `upc-pre-202610-1ASI0385-15283-EvacuAcces-report-tb1 (4).docx` entregado por el equipo. La matriz visual conserva su clasificación original del prototipo.

**34 verificados, 38 parciales y 18 pendientes.** Verificado indica cumplimiento en el alcance probado. Parcial identifica una parte aún sin cumplir o medir. Pendiente identifica la ausencia del comportamiento solicitado. La evidencia de dependencias ausentes es la inspección de implementación. Las pruebas de navegador utilizan el escenario local.

| Historia | CA01 | CA02 | CA03 |
|---|---|---|---|
| HU-02 · Receptar alertas de emergencia por vibración háptica | Parcial | Parcial | Parcial |
| HU-03 · Visualizar alertas estroboscópicas e indicadores visuales | Pendiente | Parcial | Verificado |
| HU-04 · Narrar por síntesis de voz para personas con discapacidad visual | Parcial | Verificado | Parcial |
| HU-05 · Modos de pantalla mate y antiparpadeo para astigmatismo/miopía | Verificado | Verificado | Verificado |
| HU-06 · Confirmación de recepción de alerta | Verificado | Parcial | Parcial |
| HU-07 · Señalización de orientación direccional en pantalla | Pendiente | Verificado | Verificado |
| HU-08 · Solicitud de ayuda en lengua de señas / ayuda gestual | Verificado | Verificado | Parcial |
| HU-10 · Envío automático de estatus "A salvo en zona segura" | Verificado | Parcial | Parcial |
| HU-12 · Tarjetas rápidas de comunicación no verbal | Verificado | Parcial | Parcial |
| HU-17 · Cálculo de ruta dinámicamente accesible (Sin escaleras) | Verificado | Parcial | Parcial |
| HU-18 · Alerta de bloqueo de ascensores y reenrutamiento | Verificado | Verificado | Verificado |
| HU-21 · Botón de auxilio inmediato y transmisión de ubicación GPS/Indoor | Verificado | Parcial | Parcial |
| HU-24 · Notificación de llegada de brigadista de rescate | Verificado | Verificado | Verificado |
| HU-25 · Estimación del tiempo de desplazamiento adaptado | Verificado | Parcial | Parcial |
| HU-27 · Chat de voz/texto con el brigadista de zona | Verificado | Parcial | Parcial |
| HU-29 · Guía hacia la Zona de Refugio Temporal | Pendiente | Parcial | Parcial |
| HU-31 · Panel web de control para administradores de edificios | Verificado | Parcial | Pendiente |
| HU-32 · Mapeo y localización en tiempo real sin barridos a ciegas | Parcial | Pendiente | Pendiente |
| HU-33 · Emisión de alertas masivas y personalizadas | Verificado | Pendiente | Pendiente |
| HU-34 · Asignación automática de rescate a brigadistas cercanos | Parcial | Pendiente | Verificado |
| HU-36 · Indicador de requerimiento de comunicación accesible para brigadistas | Parcial | Pendiente | Verificado |
| HU-37 · Registro manual de evacuación por parte del brigadista | Verificado | Verificado | Verificado |
| HU-39 · Visualización de áreas y zonas de refugio despejadas o colapsadas | Verificado | Parcial | Parcial |
| HU-40 · Reportes post-evento y auditoría de tiempos de respuesta | Parcial | Verificado | Parcial |
| HU-41 · Control de brigadistas activos por sector | Parcial | Verificado | Pendiente |
| HU-42 · Integración con sistemas de detección de incendios (Sensores IoT) | Pendiente | Pendiente | Parcial |
| HU-43 · Protocolo de transferencia física asistida para brigadistas | Parcial | Pendiente | Parcial |
| HU-44 · Alerta de pérdida de señal o usuario estático | Parcial | Parcial | Pendiente |
| HU-45 · Notificación automática a servicios de emergencia externos (Bomberos/Samu) | Pendiente | Pendiente | Pendiente |
| HU-47 · Marcación rápida de evacuación completa por sector | Verificado | Verificado | Parcial |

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
| CA02 | El tipo de emergencia debe mostrarse con tipografía de alto contraste y tamaño mínimo de 24pt. | Inspeccionar título y contraste en ambas resoluciones | indicador grande y contraste disponible; falta constatar 24 pt del tipo de evento en todos los modos. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | La alerta visual debe mostrarse en primer plano dentro de la aplicación. La superposición sobre otras aplicaciones o la pantalla de bloqueo depende de los permisos del dispositivo y no está garantizada en la versión web. | Abrir alerta | vista principal de la aplicación con acción de confirmación. El alcance exigido dentro de la web está disponible. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-04 · Narrar por síntesis de voz para personas con discapacidad visual

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El audio de las instrucciones debe emitirse utilizando comandos direccionales relativos simples (ej. "Avance 10 metros a la derecha"). | Escuchar instrucción | síntesis en español con distancia y dirección del tramo; audibilidad física pendiente. | Parcial | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La síntesis de voz debe reproducirse al volumen máximo que permita la aplicación, el volumen del sistema depende del dispositivo. | Revisar solicitud a SpeechSynthesis | volumen de la locución fijado en 1, máximo de la aplicación. | Verificado | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | El sistema debe repetir la última instrucción direccional si el usuario se detiene por mucho tiempo o si este lo solicita tocando la pantalla. | Pulsar repetir | vuelve a solicitar el tramo actual; falta detección física de detención. | Parcial | [Código](../js/main.js) · [Ensayos](evidencias/auditoria-navegador.json) |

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
| CA03 | La solicitud de ayuda gestual debe priorizar la asignación a brigadistas que cuenten con certificación en lenguaje de señas en su perfil. | Revisar candidatos | se muestra habilidad en señas de ejemplo; faltan certificados verificados y prioridad garantizada por certificación. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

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
| CA03 | La tarjeta seleccionada debe expandirse a pantalla completa para facilitar su lectura por terceros a una distancia prudente. | Ampliar una tarjeta | diálogo ampliado; ocupación completa y lectura a distancia sin verificar. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-17 · Cálculo de ruta dinámicamente accesible (Sin escaleras)

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El algoritmo de trazado de rutas debe excluir estrictamente cualquier tramo que contenga escalones o gradas, asignándoles un peso infinito en el cálculo. | Resolver el grafo con atajo por escalera | el tramo se excluye y el recorrido al patio mide 80 m en el modelo. | Verificado | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | Debe priorizar la trayectoria a través de rampas con inclinación reglamentaria frente a desniveles pronunciados. | Resolver con rampas de 6 % y 14 % | selecciona la de 6 %; dimensiones y conformidad reglamentaria del edificio sin validar. | Parcial | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | La ruta debe evitar pasillos estrechos, seleccionando exclusivamente los corredores de mayor amplitud física para el tránsito de sillas de ruedas. | Probar el atajo de 75 cm | queda excluido; se aplica ancho mínimo, sin garantía de máxima amplitud entre alternativas. | Parcial | [Código](../js/routes.js) · [Ensayos](evidencias/auditoria-core.json) |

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
| CA02 | Si el tiempo de evacuación calculado supera el margen de tiempo seguro del área, la app debe emitir una alerta temprana prioritaria. | Comparar ETA con margen de 5 min | aviso visible; el margen de seguridad físico no está validado. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | Mientras el ritmo de marcha del usuario se mantenga dentro del margen seguro, el cronómetro en pantalla debe mostrarse en color verde. | Consultar un ritmo dentro del margen | estimación en verde; no se mide la marcha real ni se cronometra el trayecto físico. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-27 · Chat de voz/texto con el brigadista de zona

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La interfaz del chat debe ofrecer botones de respuestas rápidas de un toque (ej. "Estoy bien", "Hay humo", "No puedo moverme"). | Pulsar una respuesta rápida | mensaje incorporado con un toque. | Verificado | [Código](../js/media.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | La transmisión de mensajes de voz debe optimizarse con compresión severa (<50KB) para funcionar en redes inestables. | Grabar y reproducir Opus | tamaño inferior a 50 000 bytes, validación antes de guardar; entrega por red inestable pendiente. | Parcial | [Código](../js/media.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | Si el mensaje falla por falta momentánea de red, el sistema debe reintentar el envío en segundo plano hasta garantizar su entrega. | Interrumpir conexión del escenario y reintentar | cola local y reintento manual; falta entrega en segundo plano con acuse. | Parcial | [Código](../js/media.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-29 · Guía hacia la Zona de Refugio Temporal

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La aplicación debe identificar y priorizar las Zonas de Refugio Temporal que cuenten con certificación cortafuego en el nivel actual del usuario. | Consultar refugios | ubicaciones ficticias disponibles; falta inventario con certificación cortafuego. | Pendiente | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Si existen dos áreas de refugio en el mismo nivel, la app debe elegir automáticamente la zona con menor ocupación actual de personas. | Marcar A lleno | alternativa disponible; la selección por distancia alcanzable no garantiza menor ocupación relativa. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | La aplicación debe trazar la ruta interactiva paso a paso y confirmar cuando el usuario haya cruzado físicamente el umbral del refugio. | Seguir ruta y leer QR del refugio | navegación y lectura locales; no se mide el cruce físico del umbral. | Parcial | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-31 · Panel web de control para administradores de edificios

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El dashboard web debe mostrar contadores numéricos en vivo categorizados en: Personas en Riesgo, Evacuando, En Refugio y Evacuados. | Confirmar llegada y revisar dashboard | cuatro contadores derivados del censo local. | Verificado | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La interfaz web debe ser completamente responsiva, adaptándose correctamente a monitores gigantes de salas de control y laptops. | Probar dashboard en 390, 768, 1024 y 1440 px | sin desplazamiento horizontal; monitores gigantes sin comprobar. | Parcial | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | Los contadores deben actualizarse automáticamente (sumando o restando) mediante WebSockets cada vez que un usuario cambie de estado. | Revisar actualización entre vistas | faltan servidor de eventos y WebSockets entre dispositivos. | Pendiente | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-32 · Mapeo y localización en tiempo real sin barridos a ciegas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El plano debe representar a cada usuario mediante marcadores (pines) de colores diferenciados según su tipo de discapacidad. | Inspeccionar plano y leyenda | hay marcadores de ejemplo de persona, brigada y SOS; falta un pin por persona según condición. | Parcial | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | Las coordenadas de ubicación de cada persona deben actualizarse y moverse visualmente en el mapa con un desfase máximo de 3 segundos. | Ver plano durante el escenario | posiciones fijas; falta posicionamiento con desfase máximo de 3 s. | Pendiente | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | Los usuarios que presenten múltiples condiciones deben tener un marcador con un borde rojo parpadeante para denotar prioridad crítica. | Inspeccionar marcador prioritario | prioridad estática; parpadeo pendiente de evaluación de seguridad. | Pendiente | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-33 · Emisión de alertas masivas y personalizadas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El sistema debe permitir la selección del alcance del disparo de alarma: "Todo el Edificio" o por selección específica de "Pisos / Sectores". | Elegir Todo el edificio o Piso 2 y revisar | se conserva el alcance seleccionado. | Verificado | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La orden transmitida desde el panel debe activar las respuestas hápticas, visuales o sonoras de la aplicación en los dispositivos de los usuarios, según lo que permita cada dispositivo. | Confirmar emisión local | faltan distribución y activación remota de las respuestas de cada dispositivo. | Pendiente | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA03 | El panel debe mostrar un mensaje de confirmación detallando cuántos dispositivos han recibido exitosamente la señal de evacuación en tiempo real. | Consultar Alerta emitida | se distingue población del escenario de recepciones; faltan acuses por dispositivo. | Pendiente | [Código](../js/evacuation.js) · [Ensayos](evidencias/auditoria-navegador.json) |

### HU-34 · Asignación automática de rescate a brigadistas cercanos

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | El algoritmo debe vincular una alerta SOS con el brigadista disponible que tenga la menor distancia física, priorizando siempre a los que se encuentren en el mismo piso. | Revisar candidatos y vencer el plazo | la reasignación ordena disponibilidad, piso y distancia de ejemplo; la primera asignación es manual y falta distancia real. | Parcial | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | El brigadista seleccionado debe recibir una notificación push prioritaria ("Misión Asignada") que encienda su pantalla con los datos exactos del usuario. | Asignar una misión | ficha local disponible; falta recepción push prioritaria en otro terminal. | Pendiente | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | Si el brigadista asignado no confirma la recepción de la tarea en 30 segundos, el sistema debe reasignar la misión automáticamente al siguiente rescatista. | Asignar y dejar pasar 30 s sin aceptar | asignación cambia al siguiente disponible con la aplicación abierta. | Verificado | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-36 · Indicador de requerimiento de comunicación accesible para brigadistas

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | La pantalla de misión del brigadista debe indicar claramente el tipo de condición con una franja de advertencia (ej. "Usuario Sordo"). | Consultar ficha de misión | necesidades visibles; el destacado no acredita una franja específica para cada condición. | Parcial | [Código](../js/brigadier.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La app debe sugerir el protocolo de abordaje correcto paso a paso para la discapacidad específica del usuario. | Abrir protocolo por perfil | pendiente de documento profesional autorizado de abordaje. | Pendiente | [Código](../js/brigadier.js) · [Ensayos](evidencias/auditoria-navegador.json) |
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
| CA01 | El sistema debe permitir la descarga de informes estructurados en PDF y Excel detallando tiempos de respuesta, tasa de evacuación y fallas. | Descargar libro y generar PDF por impresión | resumen, rescates y auditoría locales; el libro cuantifica solicitudes fallidas y el PDF no desglosa todas las fallas. | Parcial | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | Los datos exportados deben desglosarse por sectores, pisos y tipos de necesidades de accesibilidad. | Exportar censo | libro y CSV incluyen piso, sector y necesidades; la vista imprimible contiene desgloses. | Verificado | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | El informe PDF generado debe contener gráficos analíticos que crucen la cantidad de personas rescatadas con su tiempo límite de seguridad. | Imprimir reporte | indicador de rescates dentro y fuera de 5 min; el límite es ilustrativo y falta validación del informe con datos operativos. | Parcial | [Código](../js/administration.js) · [Ensayos](evidencias/auditoria-core.json) |

### HU-41 · Control de brigadistas activos por sector

| CA | Criterio original del Product Backlog | Acción | Resultado obtenido y limitación | Estado | Evidencia |
|---|---|---|---|---|---|
| CA01 | Los brigadistas deben ser representados en el mapa mediante iconos de estado cromáticos (Verde: Disponible, Amarillo: En Misión, Gris: Desconectado). | Revisar mapa de cobertura | fichas cromáticas por estado y sector en el plano; faltan posiciones individuales reales. | Parcial | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA02 | La consola debe permitir reasignar sectores de patrullaje a los brigadistas arrastrando sus iconos en el mapa. | Arrastrar Luis al sector Sur y probar selector de teclado | el estado de patrullaje cambia por ambas vías. | Verificado | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-core.json) |
| CA03 | Si un brigadista pierde conexión a la red por más de 30 segundos, su marcador debe cambiar a color gris automáticamente. | Revisar cambio de disponibilidad | control de escenario; falta heartbeat de red y detección de desconexión de un brigadista remoto. | Pendiente | [Código](../js/map.js) · [Ensayos](evidencias/auditoria-core.json) |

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
| CA01 | El sistema debe marcar una alerta roja de "Posible Usuario Inconsciente/Inmóvil" si no hay desplazamiento tras 120 segundos de emitida la alarma. | Iniciar escenario y avanzar 120 s | prioridad local por inactividad o señal; falta detección física del desplazamiento. | Parcial | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-navegador.json) |
| CA02 | La ubicación del usuario inmóvil debe posicionarse al inicio de la lista de prioridades de rescate del brigadista. | Revisar orden tras vencer el plazo | la persona prioritaria figura primero con ubicación de ejemplo; falta posición medida. | Parcial | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-navegador.json) |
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
| CA03 | Al confirmarse la acción, el piso completo debe cambiar a color verde en la consola del centro de mando. | Completar sector y consultar consola | aparece el sector despejado en verde; no representa la totalidad de un piso ni una consola remota. | Parcial | [Código](../js/state.js) · [Ensayos](evidencias/auditoria-navegador.json) |

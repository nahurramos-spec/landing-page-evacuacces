# EvacuAccess

Aplicación de evacuación inclusiva con siete recorridos para participantes, visitantes, brigadistas y administración. Las preferencias, solicitudes y misiones se conservan en el navegador. Las comunicaciones de emergencia se ensayan localmente. [Abrir EvacuAccess](https://nahurramos-spec.github.io/landing-page-evacuacces/)

## Ejecución y pruebas

Desde la raíz, ejecutar `npm ci` y `npm start`. Abrir http://127.0.0.1:4173/. La fuente HTML también está disponible en /pages/index.html.

Con el servidor activo, ejecutar `npm test`, `npm run test:browser` y `npm run test:product`. Playwright utiliza Chrome disponible o Chromium instalado con `npx playwright install chromium`. Ejecutar `npm run build` antes de `npm run test:static`.

## Entrega y defensa

- [Organización y despliegue](organizacion-repositorio.md)
- [Matriz de 30 HU y 90 criterios](hu-trazabilidad.md)
- [Resultados y antecedentes de QA](resultados-qa.md)
- [Escenarios de aceptación](escenarios-prueba.md)
- [Revisión visual y accesibilidad](revision-visual.md)
- [Guía de defensa](guia-defensa.md)
- [Limitaciones técnicas](limitaciones-tecnicas.md)

## Archivos técnicos y créditos

Los scripts construyen y sirven el sitio. Las pruebas y sus dependencias de desarrollo permiten repetir la validación. El archivo de bloqueo fija las versiones. El workflow publica el paquete probado y conserva sus resultados por separado. Los atributos de Git normalizan finales de línea y las exclusiones mantienen archivos generados fuera del repositorio.

Las referencias de Figma y sus atribuciones se conservan en figma/. Atkinson Hyperlegible incluye su licencia en assets/fonts/OFL.txt y jsQR en js/vendor/jsqr/LICENSE. Los retratos corresponden al diseño del producto.
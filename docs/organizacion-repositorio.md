# Organización y publicación

| Ubicación | Contenido |
|---|---|
| assets/images, icons, fonts | Recursos visuales y tipografía local |
| css/styles.css, responsive.css, accessibility.css | Componentes, resoluciones y accesibilidad |
| js/ | Entrada main.js, módulos de dominio y lector QR con licencia |
| pages/index.html | Entrada fuente |
| docs/ | Documentación, referencias de Figma, antecedentes y evidencias |
| tests/ | Pruebas de estado, accesibilidad, navegación, aceptación y recursos |
| scripts/ | Servidor local y construcción |
| .github/workflows/ | Validación y publicación desde main |
| favicon.ico | Icono generado a partir del logo del proyecto |

El build coloca index.html en la raíz de dist/ y ajusta sus referencias relativas. Assets, CSS, JavaScript y favicon acompañan a esa entrada. GitHub Actions valida el paquete y lo publica bajo el subdirectorio habitual. Los resultados de CI se descargan como artefacto independiente. [Historial de publicación](https://github.com/nahurramos-spec/landing-page-evacuacces/actions/workflows/pages.yml)

Las capturas idénticas conservan un ejemplar y una equivalencia verificable por SHA-256. [Inventario de capturas consolidadas](evidencias/capturas-consolidadas.md)
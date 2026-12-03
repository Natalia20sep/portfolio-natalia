# Portfolio de Natalia Sánchez Cerdán

Web estática sin dependencias, creada con HTML5, CSS3 y JavaScript vanilla.

## Abrir la web

Descomprime el ZIP y abre `index.html` en tu navegador. No necesitas instalar nada.

## Personalización

- `index.html`: textos, secciones y formación.
- `css/style.css`: diseño, paleta de colores (variables al principio) y adaptación responsive.
- `js/script.js`: contactos, proyectos y comportamiento del menú.

### Contacto

Al principio de `js/script.js`, introduce tu email real y las URL completas de GitHub y LinkedIn en el objeto `contact`. Los enlaces vacíos se muestran como pendientes de configurar.

### Proyectos

Añade objetos al array `projects` del mismo archivo. Cada objeto admite los siguientes campos:

- `name`: nombre del proyecto.
- `description`: descripción breve.
- `image`: ruta relativa a la captura (opcional). Crea una carpeta `assets/` cuando tengas imágenes.
- `imageAlt`: descripción accesible de la captura.
- `technologies`: array de nombres de tecnologías.
- `features`: array de funcionalidades.
- `learnings`: array de aprendizajes.
- `repository`: URL del repositorio.
- `demo`: URL de la demostración (opcional).

Cuando añadas un proyecto con nombre y descripción, desaparecerá automáticamente el mensaje de preparación. No hay proyectos ficticios incluidos.

## GitHub Pages

1. Crea un repositorio en GitHub y sube **el contenido** de la carpeta `portfolio-natalia` (con `index.html` en la raíz y las carpetas `css/` y `js/`).
2. En la configuración del repositorio, abre **Pages**.
3. Selecciona la publicación desde una rama, elige `main` y la carpeta raíz (`/`). Guarda los cambios.

Todas las rutas locales son relativas. No se requiere compilación ni servidor propio.

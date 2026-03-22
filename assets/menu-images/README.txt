Carpeta de imagenes para los platillos del menu.

Como funciona:
- Al hacer click en un platillo, se abre un modal con su imagen.
- El sistema busca primero .jpg y luego .png.
- Ruta base: ./assets/menu-images/

Regla de nombre por defecto:
- Se toma el nombre del platillo y se convierte a slug en minusculas.
- Se eliminan tildes y caracteres especiales.
- Los espacios se convierten en guiones.

Ejemplos:
- "Tabla de quesos (4)" -> tabla-de-quesos-4.jpg
- "Patatas Bravas" -> patatas-bravas.jpg
- "SMASH Burger original" -> smash-burger-original.jpg

Opcional:
- Puedes definir un nombre manual por platillo con el atributo data-image en el HTML, sin extension.

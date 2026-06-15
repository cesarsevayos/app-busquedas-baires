# Changelog — Cambios Importantes

## [1.2.0] - 2025-05-09

### Alineación con diseño Figma — Mejoras de UX

---

### I1. Estrellas superpuestas en imagen (cards Page1 y Page2)

**Implementado como parte de C2 y C4 (ver CHANGELOG-criticos.md)**

- En Page1 (`NeighborhoodCards`): estrellas sobre la imagen, esquina superior derecha.
- En Page2 (`Box`): estrellas sobre la imagen con fondo `bg-black/50` para contraste.

---

### I2. "Ver más comentarios" — Paginación

**Implementado como parte de C3 (ver CHANGELOG-criticos.md)**

- Se muestran 4 comentarios inicialmente.
- Link "Ver más comentarios" al final carga 4 más cada vez.
- Se resetea al cambiar de barrio.

---

### I3. Galería de imágenes del barrio

**Estado: Pendiente**

El Figma muestra una fila de 3 imágenes representativas del barrio (Imagen 5). Esto requiere:
- Agregar campo `imagenes: string[]` en los mocks de barrios.
- Crear componente `BarrioGallery.tsx`.
- Integrar en Page3 entre los mapas y los comentarios.

*No se implementó en esta iteración porque los mocks actuales no tienen galería de imágenes.*

---

### I4. Mapa CABA con highlight dinámico del barrio seleccionado

**Estado: Pendiente**

El Figma muestra el mapa de CABA (izquierda en Page3) con el barrio seleccionado resaltado en amarillo/naranja. Actualmente `MapBarrios.tsx` usa una imagen estática sin highlight dinámico.

Opciones para implementar:
1. Usar SVG de CABA con paths por barrio y colorear el activo.
2. Usar un GeoJSON de barrios de CABA sobre Google Maps.

*Requiere assets adicionales (SVG o GeoJSON) que no están en el proyecto.*

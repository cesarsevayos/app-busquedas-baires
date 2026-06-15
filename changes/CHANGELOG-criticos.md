# Changelog — Cambios Críticos

## [1.2.0] - 2025-05-09

### Alineación con diseño Figma — Funcionalidad core

---

### C1. Header con buscador funcional en Page2 y Page3

**Problema:** El buscador solo aparecía en la Home. En las páginas internas (mapa y detalle) no había forma de buscar otro barrio sin volver atrás.

**Cambio funcional:**
- El Header ahora muestra un **buscador centrado** en Page2 y Page3, tal como muestra el Figma.
- El input muestra el **nombre del barrio actual** como valor inicial.
- Al buscar (Enter), se geocodifica la nueva dirección, se cargan los lugares del barrio y se navega a Page2.

**Cambio técnico:**
- `Header.tsx`: Refactorizado con lógica de búsqueda integrada (usa `useMap`, `useBarrios`, `useAppContext`). El input es controlado con estado local.
- `MainLayout.tsx`: Nuevo prop `showSearch` que se pasa al Header.
- `Page2.tsx` y `Page3.tsx`: Agregan `<MainLayout showSearch>`.

**Archivos modificados:**
- `src/Components/Header.tsx`
- `src/Layouts/MainLayout.tsx`
- `src/Pages/Page2.tsx`
- `src/Pages/Page3.tsx`

---

### C2. Cards horizontales con borde azul y estrellas (Page2)

**Problema:** Las cards en la lista de lugares (Page2 lado derecho) no coincidían con el Figma. Faltaba el borde azul izquierdo y las estrellas superpuestas en la imagen.

**Cambio funcional:**
- Las cards ahora tienen un **borde azul a la izquierda** (border-l-4 border-blue-500).
- Las **estrellas aparecen superpuestas** sobre la imagen (esquina superior derecha) con fondo semi-transparente.
- Se agregó `loading="lazy"` a las imágenes para mejorar performance.

**Cambio técnico:**
- `Box.tsx`: Nuevo componente interno `StarRating`. Props tipadas con `BoxProps` interface. Se agregó prop `rating`. Guard clause para evitar error si el lugar no se encuentra.
- `ImageListSection.tsx`: Pasa `item.rating` al Box.

**Archivos modificados:**
- `src/Components/Box.tsx`
- `src/Components/ImageListSection.tsx`

---

### C3. Sistema de rating por comentario (estrellas, sin ❤️)

**Problema:** El sistema de comentarios usaba corazones (❤️ favorites) para calcular estrellas. En el Figma, cada usuario da su propia calificación con estrellas al comentar. No hay corazones.

**Cambio funcional:**
- Al escribir un comentario, el usuario **selecciona estrellas (1-5)** antes de enviar. El botón "Comentar" queda deshabilitado hasta dar rating + texto.
- Cada comentario muestra las **estrellas del autor** junto a su nombre (izquierda) y la **fecha** a la derecha.
- Se eliminó completamente el sistema de ❤️ favorites.
- Se agregó **"Ver más comentarios"** con paginación de 4 en 4.
- Se puede enviar con Enter.

**Cambio técnico:**
- `CommentSection.tsx`: 
  - Nuevo componente `InteractiveStars` con hover state para el formulario.
  - Componente `ReadonlyStars` simplificado para mostrar en comentarios.
  - Se eliminó `toggleFavorite`, `likesToStars`, y todo el sistema de favorites.
  - Nuevo estado: `rating`, `visibleCount`.
  - `COMMENTS_PER_PAGE = 4` para paginación.
  - Los comentarios ahora guardan `rating` en vez de `favorites` en localStorage.

**Archivos modificados:**
- `src/Components/CommentSection.tsx`

---

### C4. Estrellas superpuestas en cards de barrios (Page1)

**Problema:** En las cards de "Barrios destacados" (Home), las estrellas estaban dentro del texto debajo de la imagen. En el Figma están superpuestas sobre la imagen en la esquina superior derecha.

**Cambio funcional:**
- Las **estrellas (1-5)** ahora aparecen sobre la imagen con estrellas grises para los slots vacíos.
- Se muestra el rating completo de 5 estrellas (no solo las llenas).
- Se agregó hover shadow en las cards y lazy loading en imágenes.

**Cambio técnico:**
- `NeighborhoodCards.tsx`: Stars movidas a un `absolute top-2 right-2` dentro de un wrapper `relative` sobre la imagen.

**Archivos modificados:**
- `src/Components/NeighborhoodCards.tsx`

---

### Bugfix incluido: Context con expresiones sueltas

- `context.tsx`: Se removieron los `0` sueltos al final de las líneas 22 y 23 que eran typos. Se cambió `barrioSelected` de `any[]` a `any` (objeto, no array).

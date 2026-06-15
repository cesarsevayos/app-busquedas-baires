---
description: Mejoras de UX y usabilidad específicas para la app de búsqueda de barrios de Buenos Aires
---

# UX y Usabilidad — Buenas Prácticas

Usá este workflow al diseñar flujos de usuario nuevos o mejorar la experiencia existente.

## 1. Feedback inmediato al usuario

- **Búsqueda**: mostrar un spinner o skeleton mientras se geocodifica la dirección.
- **Click en barrio**: indicar visualmente que se está cargando (disable del card + spinner).
- **Error de búsqueda**: mostrar un toast o mensaje inline — nunca fallar silenciosamente.
- **Comentario enviado**: feedback visual (animación, color, mensaje) de que se guardó.

## 2. Estados vacíos

Cada sección que depende de datos debe tener un estado vacío amigable:

- Mapa sin ubicación → mostrar mapa general de CABA con mensaje "Buscá un barrio para explorar".
- Sin lugares → "No encontramos lugares para este barrio todavía".
- Sin comentarios → "Sé el primero en opinar sobre este barrio".

## 3. Buscador inteligente

- Agregar **autocomplete/sugerencias** con los nombres de los 48 barrios del mock mientras el usuario escribe.
- Permitir búsqueda tanto por nombre de barrio como por dirección.
- Mostrar validación si el texto no matchea ningún barrio ni dirección válida.

## 4. Navegación y orientación

- El usuario siempre debe saber en qué barrio está viendo información. Mostrar el nombre del barrio de forma prominente en Page2 y Page3.
- Breadcrumbs o indicador: `Inicio > Palermo > Lugares`.
- Botón de "Volver" visible en páginas internas.

## 5. Cards de barrio

- Hover/focus state visible en las cards de barrios destacados.
- Mostrar cantidad de comentarios y opiniones en cada card.
- Lazy-load de imágenes: usar `loading="lazy"` en `<img>`.

## 6. Comentarios

- Mostrar fecha relativa ("hace 2 horas") en vez de fecha absoluta.
- Permitir ordenar por recientes, más votados.
- Indicar al usuario no-logueado que debe iniciar sesión para comentar (CTA claro).
- Limitar largo del comentario y mostrar contador de caracteres.

## 7. Mapa

- Al hacer click en un marker, resaltar el lugar correspondiente en la lista lateral (y viceversa).
- Mostrar un popup con preview al pasar sobre un lugar en la lista.
- Botón "Centrar mapa" para volver a la vista original si el usuario se desplazó.

## 8. Performance percibida

- Skeleton loaders en lugar de pantallas en blanco.
- Imágenes: usar formatos optimizados (webp), tamaños responsivos con `srcset`, y `loading="lazy"`.
- Prefetch de datos del barrio al hacer hover en la card (antes del click).

## 9. Mobile

- Buscador: que ocupe ancho completo en mobile.
- Mapa y lista: en mobile, stackear verticalmente con tabs ("Mapa" / "Lugares") en vez de split.
- Comentarios: botón flotante "Agregar comentario" en mobile.
- Touch targets mínimo 44x44px.

## 10. Checklist

- [ ] Loading states en todas las operaciones async
- [ ] Estados vacíos amigables con call-to-action
- [ ] Autocomplete en el buscador
- [ ] Nombre del barrio visible en Page2/Page3
- [ ] Imágenes con lazy loading
- [ ] Interacción mapa ↔ lista
- [ ] Mobile-friendly con targets de 44px+

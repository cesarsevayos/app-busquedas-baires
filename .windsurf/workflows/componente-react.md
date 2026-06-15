---
description: Crear o refactorizar un componente React con buenas prácticas (tipado estricto, separación de lógica, accesibilidad y responsive)
---

# Componente React — Buenas Prácticas

Usá este workflow cada vez que crees un componente nuevo o refactorices uno existente.

## 1. Tipado estricto

- Nunca usar `any`. Definir una `interface` o `type` para las props del componente.
- Exportar el type si otros componentes lo necesitan.
- Usar tipos de React correctos: `React.ReactNode` para children, `React.MouseEvent` para handlers, etc.

```tsx
interface BarrioCardProps {
  nombre: string;
  descripcion: string;
  coordenadas: { lat: number; lon: number };
  rating: number;
  image: string;
  onClick?: (nombre: string) => void;
}
```

## 2. Estructura del archivo

Orden recomendado dentro de cada archivo:

1. Imports (React, librerías externas, componentes locales, hooks, types, assets)
2. Types/Interfaces
3. Constantes locales
4. Componente (function component con export default al final)
5. Sub-componentes privados (si son pequeños y solo los usa este archivo)

## 3. Separación de lógica

- La lógica de negocio va en **hooks custom** (`hooks/useXxx.ts`), no dentro del JSX.
- Los event handlers complejos se extraen a funciones nombradas, no inline.
- Si un componente supera ~120 líneas, evaluar si se puede dividir.

## 4. Accesibilidad (a11y)

- Todo `<img>` debe tener `alt` descriptivo.
- Elementos clickeables que no son `<button>` o `<a>` deben tener `role="button"`, `tabIndex={0}` y handler de `onKeyDown` para Enter/Space.
- Formularios: usar `<label>` asociados o `aria-label` en inputs.
- Contraste mínimo: texto sobre imágenes debe tener overlay/sombra.

## 5. Responsive con TailwindCSS

- Mobile-first: escribir clases base para mobile y usar `sm:`, `md:`, `lg:` para pantallas más grandes.
- Nunca usar anchos fijos en px para contenedores. Usar `w-full`, `max-w-xl`, fracciones, etc.
- Testear en 3 breakpoints: mobile (< 640px), tablet (640-1024px), desktop (> 1024px).

## 6. Keys en listas

- Usar IDs únicos del dato, nunca el index del `.map()` si la lista puede reordenarse.

## 7. Checklist final

- [ ] Props tipadas con interface (sin `any`)
- [ ] Lógica extraída a hook si es reutilizable
- [ ] Alt text en imágenes
- [ ] Elementos interactivos accesibles
- [ ] Responsive mobile-first
- [ ] Keys estables en listas
- [ ] Sin console.log en código final

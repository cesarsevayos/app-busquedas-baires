---
description: Convenciones y buenas prácticas de TailwindCSS para mantener estilos consistentes y escalables
---

# TailwindCSS — Convenciones del Proyecto

Usá este workflow para aplicar estilos nuevos o refactorizar clases existentes.

## 1. Design tokens en tailwind.config.js

Antes de agregar clases arbitrarias (`text-[#abc123]`), verificar si el color/tamaño ya existe en la config.
Si se repite un valor custom más de 2 veces, agregarlo al theme:

```js
// tailwind.config.js → theme.extend
colors: {
  brand: { primary: '#2563EB', accent: '#E11D48' },
  barrio: { highlight: '#F59E0B' },
},
fontFamily: {
  roboto: ['Roboto', 'sans-serif'],
},
```

## 2. Organización de clases

Orden recomendado de clases en un elemento:

1. Layout: `flex`, `grid`, `block`, `hidden`
2. Posicionamiento: `relative`, `absolute`, `z-10`
3. Dimensiones: `w-full`, `h-16`, `min-h-[250px]`
4. Spacing: `p-4`, `m-2`, `gap-6`
5. Tipografía: `text-sm`, `font-bold`, `font-roboto`
6. Colores: `bg-white`, `text-gray-700`
7. Bordes/sombras: `rounded-lg`, `shadow-md`, `border`
8. Transiciones: `transition`, `hover:bg-blue-600`

## 3. Evitar estilos inline

- No usar `style={{ }}` salvo para valores verdaderamente dinámicos (ej: posiciones calculadas en runtime).
- Reemplazar `style={{ backgroundImage: 'url(...)' }}` por clases Tailwind con `bg-[url(...)]` cuando sea posible.

## 4. Responsive

- Mobile-first obligatorio. Empezar sin prefijo y agregar `sm:`, `md:`, `lg:`.
- Ejemplo correcto: `class="flex flex-col md:flex-row"`.
- Ejemplo incorrecto: `class="flex flex-row md:flex-col"` (desktop-first).

## 5. Componentes repetitivos

Si un grupo de clases se repite en 3+ lugares, extraerlo a:
- Un componente React (preferido), o
- Una clase con `@apply` en `index.css` (solo si es un pattern muy atómico).

```css
/* index.css — solo patterns globales muy repetidos */
@layer components {
  .card-shadow {
    @apply rounded-xl shadow-md bg-white overflow-hidden;
  }
}
```

## 6. Dark mode (futuro)

- Preparar con `dark:` variants. Si no se implementa ahora, al menos no hardcodear `bg-white` / `text-black` en todo — usar tokens semánticos.

## 7. Checklist

- [ ] No hay colores hardcodeados repetidos sin token
- [ ] No hay `style={{}}` que pueda reemplazarse con Tailwind
- [ ] Clases ordenadas consistentemente
- [ ] Mobile-first en todas las secciones responsive
- [ ] Patterns repetidos extraídos a componente o @apply

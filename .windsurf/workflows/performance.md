---
description: Optimizaciones de rendimiento para React, imágenes, mapas y carga inicial de la app
---

# Performance — Buenas Prácticas

Usá este workflow para mejorar tiempos de carga y fluidez de la app.

## 1. Code Splitting con React.lazy

Cargar páginas bajo demanda en vez de en el bundle inicial:

```tsx
// App.tsx
import { lazy, Suspense } from 'react';

const Page1 = lazy(() => import('./pages/Page1'));
const Page2 = lazy(() => import('./pages/Page2'));
const Page3 = lazy(() => import('./pages/Page3'));

// En el JSX:
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/" element={<Page1 />} />
    <Route path="/page2" element={<Page2 />} />
    <Route path="/page3" element={<Page3 />} />
  </Routes>
</Suspense>
```

## 2. Imágenes

- Usar formato **WebP** para las imágenes de barrios y lugares.
- Agregar `loading="lazy"` a todas las `<img>` que no estén en el viewport inicial.
- Definir `width` y `height` o usar `aspect-ratio` para evitar layout shift (CLS).
- Considerar un componente `<OptimizedImage>` que maneje lazy loading + fallback + error.

## 3. Memoización

- `useMemo` para cálculos costosos (bounds del mapa, filtros de arrays grandes).
- `useCallback` para funciones que se pasan como props a componentes hijos.
- `React.memo()` en componentes puros que reciben las mismas props frecuentemente (ej: `Box`, cards).

```tsx
const MemoizedBox = React.memo(Box);
```

## 4. Context y re-renders

- Dividir el contexto si tiene muchos valores (ver workflow estado-context).
- Usar `useMemo` para el `value` del Provider.
- Componentes que solo leen una parte del context: considerar selectores con `use` (React 19) o bibliotecas como `use-context-selector`.

## 5. Leaflet

- Los mapas son pesados. Cargarlos con lazy import:

```tsx
const MapComponent = lazy(() => import('../components/Map'));
```

- No montar múltiples instancias de `MapContainer` a la vez si no son visibles.
- Reutilizar la instancia del mapa con `useMap()` en vez de destruir y recrear.

## 6. Debounce en búsqueda

Si se agrega autocomplete, aplicar debounce de 300ms para no saturar Nominatim:

```tsx
import { useEffect, useState } from 'react';

function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
```

## 7. Bundle size

- Verificar el tamaño del bundle periódicamente: `npx vite-bundle-visualizer`.
- Leaflet es ~40KB gzipped — aceptable pero no importar módulos que no se usen.
- Heroicons: importar solo los iconos usados, no el paquete entero.

## 8. Checklist

- [ ] Páginas con lazy loading + Suspense
- [ ] Imágenes con `loading="lazy"` y dimensiones definidas
- [ ] useMemo/useCallback donde hay cálculos o funciones costosas
- [ ] Context value memoizado
- [ ] Debounce en inputs que disparan búsquedas
- [ ] Bundle analizado (sin imports innecesarios)

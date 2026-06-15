---
description: Buenas prácticas para integrar y usar mapas Leaflet/React-Leaflet en el proyecto
---

# Mapa Leaflet — Buenas Prácticas

Usá este workflow al crear componentes de mapa o agregar features sobre los mapas existentes.

## 1. Estructura de componentes de mapa

- Un solo componente wrapper que recibe datos por props (no que los lea directo del context).
- El context se consume en la **página**, no dentro del componente de mapa.

```tsx
// Correcto: Page pasa datos al mapa
<MapBarrio center={positionMap} lugares={lugares} />

// Evitar: Mapa consume context internamente
const MapBarrio = () => {
  const { positionMap, lugares } = useAppContext(); // acoplado
};
```

## 2. Performance

- `MapContainer` no se re-renderiza al cambiar props. Usar `useMap()` hook de react-leaflet dentro de un sub-componente para mover/actualizar el mapa.

```tsx
function ChangeView({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => { map.setView(center, zoom); }, [center, zoom, map]);
  return null;
}
```

- Usar `useMemo` para bounds y arrays de markers para evitar recálculos.
- Llamar a `map.invalidateSize()` cuando el contenedor cambie de tamaño (ya implementado en Map2).

## 3. Keys

- Usar `key` en `MapContainer` solo si necesitás destruir y recrear el mapa (cambio de centro radical). Preferir `useMap()` para cambios suaves.

## 4. Iconos custom

- Definir los iconos **fuera** del render (constante a nivel de módulo) para no recrearlos en cada render.

```tsx
const MARKER_ICON = (color: string) =>
  L.divIcon({
    className: '',
    html: `<div style="background:${color};width:16px;height:16px;border-radius:50%;border:2px solid white;"></div>`,
  });
```

## 5. Tipado

- Tipar las coordenadas: `type LatLon = { lat: number; lon: number }`.
- Tipar los props de lugar: `interface Lugar { nombre: string; detalle: string; coordenadas: LatLon; radioMetros?: number; image: string; }`.

## 6. Accesibilidad

- Incluir `aria-label` en el contenedor del mapa.
- Proveer alternativa textual (lista de lugares) para usuarios sin soporte visual del mapa.

## 7. Nominatim / Geocodificación

- Respetar rate-limit de Nominatim: máximo 1 request por segundo.
- Cachear resultados en el contexto o en sessionStorage para evitar llamadas duplicadas.
- Siempre incluir un `User-Agent` o `Referer` según los términos de uso de Nominatim.

## 8. Checklist

- [ ] Mapa recibe datos por props, no consume context directamente
- [ ] useMap() para actualizaciones en vez de destruir/recrear MapContainer
- [ ] Iconos definidos fuera del render
- [ ] Coordenadas tipadas (no `any`)
- [ ] Rate-limit de Nominatim respetado
- [ ] invalidateSize() en contenedores de tamaño dinámico

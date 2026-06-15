# Changelog

## [1.1.0] - 2025-05-09

### Migración de servicio de mapas: Leaflet → Google Maps

---

### Definición funcional

#### ¿Qué cambió para el usuario?

- El mapa que se muestra en la **página de exploración de barrio** (Page2) y en la **página de detalle** (Page3) ahora utiliza **Google Maps** en lugar del mapa de OpenStreetMap (Leaflet).
- La **búsqueda por dirección o barrio** ahora se geocodifica usando la **API de Google Geocoding**, que ofrece mayor precisión en direcciones de CABA y mejor detección del barrio/sublocality.
- La experiencia visual se mantiene idéntica: markers con colores, círculos de radio, popups con información del lugar y botón de toggle para mostrar/ocultar radios.

#### ¿Qué se mantiene igual?

- El diseño, layout y estilos de la aplicación no cambiaron.
- El flujo de navegación (buscar → ver mapa con lugares → ver detalle con comentarios) sigue siendo el mismo.
- Los datos mock de barrios, lugares y barrios destacados no fueron modificados.
- La autenticación con Clerk sigue funcionando igual.
- Los comentarios en localStorage no se vieron afectados.

#### ¿Qué necesita el desarrollador para que funcione?

1. Crear un proyecto en [Google Cloud Console](https://console.cloud.google.com/).
2. Habilitar **Maps JavaScript API** y **Geocoding API**.
3. Generar una **API Key** en la sección Credenciales.
4. Colocar la key en el archivo `.env` → variable `VITE_GOOGLE_MAPS_API_KEY`.
5. Google ofrece $200/mes de crédito gratuito (~28.000 cargas de mapa, ~40.000 geocodificaciones).

---

### Definición técnica

#### Dependencias

| Acción | Paquete | Versión |
|---|---|---|
| ✅ Instalado | `@react-google-maps/api` | ^2.20.8 |
| ❌ Removido | `leaflet` | ^1.9.4 |
| ❌ Removido | `react-leaflet` | ^4.2.1 |
| ❌ Removido | `@types/leaflet` | ^1.9.20 |

#### Archivos modificados

##### `.env`
- Se agregó la variable de entorno `VITE_GOOGLE_MAPS_API_KEY` para almacenar la API key de Google Maps.

##### `src/Components/Map.tsx` — Mapa principal (Page2)

**Antes (Leaflet):**
- Usaba `MapContainer`, `TileLayer`, `Marker`, `Popup`, `Circle`, `Tooltip`, `FeatureGroup` de `react-leaflet`.
- Los bounds se calculaban con `L.latLngBounds()` y se aplicaban con `map.fitBounds()`.
- Los markers usaban `L.divIcon()` con HTML inline para el punto de color.
- Los popups se abrían automáticamente al hacer click en el marker.

**Después (Google Maps):**
- Usa `GoogleMap`, `MarkerF`, `CircleF`, `InfoWindowF` de `@react-google-maps/api`.
- Los bounds se calculan con `google.maps.LatLngBounds()` y se aplican con `map.fitBounds()`.
- Los markers usan `google.maps.SymbolPath.CIRCLE` como ícono con el color de la paleta.
- Los popups (`InfoWindowF`) se controlan con un estado `activeMarker` que trackea cuál está abierto.
- Se agregó un label visible en cada marker con el nombre del lugar.
- Se muestra un loading state ("Cargando mapa…") mientras la API de Google se inicializa.

**Funcionalidad preservada:**
- Paleta de 8 colores fijos para markers y círculos.
- Botón toggle "Ocultar/Mostrar radios" en la esquina superior derecha.
- Círculos con radio configurable por lugar (`radioMetros` o 500m por defecto).
- Fit bounds automático al cambiar los lugares.

##### `src/Components/Map2.tsx` — Mapa de detalle (Page3)

**Antes (Leaflet):**
- Usaba `MapContainer`, `TileLayer`, `Marker`, `Popup`.
- Manejaba `invalidateSize()` manualmente en resize.
- Se destruía y recreaba el mapa completo al cambiar coordenadas (via `key` prop).

**Después (Google Maps):**
- Usa `GoogleMap`, `MarkerF`, `InfoWindowF`.
- No necesita `invalidateSize()` ya que Google Maps maneja el resize automáticamente.
- El popup se controla con estado `showInfo` (click para abrir/cerrar).
- Se muestra loading state mientras carga la API.

**Funcionalidad preservada:**
- Props: `lat`, `lon`, `zoom`, `title`, `className`.
- Fallback a coordenadas del Obelisco (-34.6037, -58.3816) cuando no hay centro definido.
- Marker con popup que muestra título, latitud y longitud.

##### `src/app/services/map.services.ts` — Servicio de geocodificación

**Antes (Nominatim/OpenStreetMap):**
- Endpoint: `https://nominatim.openstreetmap.org/search`
- Extraía el barrio del campo `address.suburb`.
- Sufijo de búsqueda: `", CABA"`.

**Después (Google Geocoding API):**
- Endpoint: `https://maps.googleapis.com/maps/api/geocode/json`
- Parámetros adicionales: `language=es`, `region=ar` para resultados en español y priorizando Argentina.
- Extraía el barrio de `address_components` buscando tipos `sublocality`, `sublocality_level_1` o `neighborhood`.
- Sufijo de búsqueda: `", CABA, Buenos Aires, Argentina"` (más específico para mejor precisión).
- Usa la API key desde `import.meta.env.VITE_GOOGLE_MAPS_API_KEY`.

**Contrato de retorno (sin cambios):**
```ts
{
  lat: number;
  lon: number;
  displayName: string;
  barrio: string;
}
```

---

### Archivos NO modificados

- `src/Pages/*` — Las páginas no cambiaron.
- `src/Components/MapBarrios.tsx` — Usa imagen estática, no depende de Leaflet.
- `src/context/context.tsx` — El estado global no cambió.
- `src/hooks/*` — Los hooks consumen los services sin cambios.
- `src/mocks/*` — Los datos mock no cambiaron.
- `src/Components/CommentSection.tsx` — Sin cambios.
- `src/Components/Header.tsx` — Sin cambios.
- `src/Components/HeroSearch.tsx` — Sin cambios (consume `useMap` que a su vez llama al service actualizado).
- `src/Components/NeighborhoodCards.tsx` — Sin cambios.

---

### Verificación

- ✅ Build de producción (`vite build`) exitoso sin errores.
- ✅ No quedan imports de `leaflet` ni `react-leaflet` en el código fuente.
- ✅ Dependencias de Leaflet completamente removidas del `package.json`.

---

## [1.0.0] - Versión inicial

### Workflows de buenas prácticas

Se crearon 9 workflows en `.windsurf/workflows/` para guiar el desarrollo:

| Workflow | Propósito |
|---|---|
| `/componente-react` | Tipado, accesibilidad, responsive, separación de lógica |
| `/tailwind-estilos` | Convenciones de Tailwind, tokens, mobile-first |
| `/mapa-leaflet` | (Deprecado tras migración) Prácticas de Leaflet |
| `/estado-context` | Manejo de Context, memoización, loading/error states |
| `/services-api` | Capa de services preparada para migrar a API real |
| `/ux-usabilidad` | Mejoras de UX: feedback, autocomplete, mobile |
| `/performance` | Lazy loading, imágenes, debounce, bundle size |
| `/refactorizar` | Guía segura de refactorización |
| `/nueva-feature` | Checklist para implementar features nuevas |

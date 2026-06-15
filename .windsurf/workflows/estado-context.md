---
description: Buenas prácticas para manejo de estado con React Context, evitando re-renders innecesarios y preparando migración a API
---

# Estado y Context — Buenas Prácticas

Usá este workflow al agregar estados nuevos al contexto o refactorizar la capa de estado.

## 1. Eliminar `any` del contexto

Definir una interface para el value del context:

```tsx
interface AppContextValue {
  positionMap: LatLon & { barrio?: string };
  setPositionMap: (pos: LatLon & { barrio?: string }) => void;
  barrios: Barrio[];
  barriosDestacados: Barrio[];
  lugares: Lugar[];
  setLugares: (lugares: Lugar[]) => void;
  barrioSelected: Barrio | null;
  setBarrioSelected: (barrio: Barrio | null) => void;
  openLogin: boolean;
  setOpenLogin: (open: boolean) => void;
}
```

## 2. Dividir contextos si crecen

Si el contexto tiene > 8 valores, evaluar dividir en contextos por dominio:

- `MapContext` → positionMap, direction
- `BarriosContext` → barrios, barriosDestacados, lugares, barrioSelected
- `AuthContext` → delegado a Clerk (ya existe)

Esto evita que cambiar `openLogin` re-renderice componentes que solo usan `lugares`.

## 3. Evitar llamadas dobles

- No llamar a un servicio async dos veces seguidas (como `getLugares` en HeroSearch).
- Guardar el resultado en una variable y reutilizarlo.

```tsx
// Correcto
const dataLugares = await getLugares(barrio);
setLugares(dataLugares.lugares);

// Incorrecto — doble llamada
await getLugares(barrio);
const dataLugares = await getLugares(barrio);
```

## 4. Estados derivados

- No guardar en estado algo que se puede calcular desde otro estado.
- Ejemplo: si `barrioSelected` ya tiene coordenadas, no necesitás un `positionMap` separado — derivalo.

## 5. useCallback / useMemo en providers

- Wrappear funciones del context en `useCallback` para que no cambien en cada render.
- Wrappear el `value` objeto en `useMemo`.

```tsx
const value = useMemo(() => ({
  barrios, setBarrios, lugares, setLugares, ...
}), [barrios, lugares, ...]);

return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
```

## 6. Loading y error states

Agregar estados de carga y error para cada operación async:

```tsx
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

Mostrar feedback al usuario: spinners, mensajes de error, estados vacíos con acción.

## 7. Preparar para API real

- Los services (`barrios.services.ts`, `map.services.ts`) ya están separados — mantener esta capa.
- Cuando migres a API real, solo cambiar la implementación interna del service sin tocar hooks ni componentes.
- Agregar manejo de errores HTTP (status codes), retry lógico y timeout.

## 8. Checklist

- [ ] Context tipado (sin `any`)
- [ ] No hay llamadas async duplicadas
- [ ] value del Provider memoizado
- [ ] Loading/error states para operaciones async
- [ ] Services separados y listos para swap a API real
- [ ] No hay estados redundantes derivables

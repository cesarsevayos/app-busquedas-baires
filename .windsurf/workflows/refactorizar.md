---
description: Guía paso a paso para refactorizar código existente sin romper funcionalidad
---

# Refactorizar — Guía Segura

Usá este workflow antes de hacer cambios de refactorización.

## 1. Antes de tocar código

- Verificar que la app funciona correctamente (correr `npm run dev`, testear el flujo afectado).
- Identificar qué componentes/hooks/services serán impactados.
- Si hay tests, correrlos. Si no hay, considerar agregar un test mínimo del flujo antes de refactorizar.

## 2. Tipos de refactor comunes en este proyecto

### A. Eliminar `any`

1. Buscar todos los `any` en el archivo.
2. Rastrear de dónde viene el dato (mock, API, prop).
3. Crear la interface correspondiente en `types/`.
4. Reemplazar `any` por el tipo correcto.
5. Verificar que no rompe en compilación: `npx tsc --noEmit`.

### B. Extraer hook custom

1. Identificar lógica de estado + efecto dentro de un componente.
2. Crear `hooks/useXxx.ts`.
3. Mover los `useState`, `useEffect` y funciones relacionadas al hook.
4. El hook retorna los valores y funciones que el componente necesita.
5. El componente queda solo con JSX + llamadas al hook.

### C. Dividir componente grande

1. Identificar secciones independientes del JSX (ej: header, body, footer de una card).
2. Crear sub-componentes con props tipadas.
3. El componente padre los compone.
4. Si el sub-componente es solo para este archivo, dejarlo en el mismo archivo al final.

### D. Consolidar duplicados

1. Buscar patrones repetidos (ej: `Map` y `Map2` comparten mucha lógica).
2. Extraer la parte común a un componente base configurable por props.
3. Los componentes específicos wrappean al base con las props correctas.

## 3. Patrón de migración mock → API

Cuando un service pase de mock a API real:

1. No tocar el hook ni el componente.
2. Solo cambiar el body de la función en `*.services.ts`.
3. Agregar manejo de errores HTTP.
4. Testear con la API y verificar que el tipo de retorno es compatible.

## 4. Limpieza

- Eliminar archivos no usados (`Navbar.tsx`, `Prueba.tsx`, `VerticalMap.tsx`, `DetailMap.tsx` si no se usan).
- Eliminar `console.log` y `console.error` de debug.
- Eliminar código comentado que lleva más de una semana sin usarse.
- Limpiar las expresiones sueltas sin efecto (ej: `0` al final de línea en context.tsx).

## 5. Verificación post-refactor

- [ ] `npx tsc --noEmit` sin errores
- [ ] `npm run dev` funciona
- [ ] Flujo de búsqueda funciona (buscar barrio → mapa → lugares)
- [ ] Flujo de cards funciona (click barrio destacado → mapa)
- [ ] Comentarios se guardan y cargan correctamente
- [ ] Login/logout funciona
- [ ] No hay warnings nuevos en consola

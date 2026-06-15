---
description: Checklist y pasos para implementar una feature nueva en la app de barrios, desde planificación hasta verificación
---

# Nueva Feature — Workflow Completo

Usá este workflow como guía cada vez que vayas a implementar una funcionalidad nueva.

## 1. Planificación

Antes de escribir código, responder:

- ¿Qué página(s) afecta? (Page1, Page2, Page3, nueva?)
- ¿Necesita estado nuevo en el context?
- ¿Necesita un service nuevo o modificar uno existente?
- ¿Necesita datos mock nuevos?
- ¿Requiere autenticación (Clerk)?

## 2. Orden de implementación

Seguir este orden para evitar errores de dependencias:

1. **Types** — Definir interfaces en `types/` para los datos nuevos.
2. **Mocks** — Si hay datos nuevos, agregar mock en `mocks/`.
3. **Service** — Crear o extender el service en `app/services/`.
4. **Hook** — Crear o extender hook en `hooks/` que consuma el service.
5. **Context** — Si hace falta estado global, agregarlo al context (tipado).
6. **Componente** — Crear el componente UI en `components/`.
7. **Página** — Integrar el componente en la página correspondiente.
8. **Ruta** — Si es página nueva, agregar `<Route>` en `App.tsx`.

## 3. Criterios de calidad

Cada feature nueva debe cumplir:

- [ ] Tipado completo (sin `any`)
- [ ] Loading state visible al usuario
- [ ] Error state con mensaje útil
- [ ] Estado vacío con call-to-action
- [ ] Responsive (mobile + desktop)
- [ ] Accesible (keyboard nav, alt texts, contraste)
- [ ] Sin console.log de debug

## 4. Ejemplo: agregar feature "Filtrar por tag"

```
1. types/barrio.types.ts    → ya tiene `tags: string[]`
2. mocks/                   → ya tienen tags en los barrios
3. services/                → agregar `getBarriosByTag(tag: string)`
4. hooks/useBarrios.ts      → agregar `filterByTag`
5. context/                 → agregar `selectedTag` + `setSelectedTag`
6. components/TagFilter.tsx → chips clickeables con los tags
7. pages/Page1.tsx          → integrar TagFilter arriba de NeighborhoodCards
8. App.tsx                  → no necesita ruta nueva
```

## 5. Verificación

Después de implementar:

- [ ] Compilación limpia: `npx tsc --noEmit`
- [ ] Dev server sin warnings: `npm run dev`
- [ ] Testear el flujo completo manualmente
- [ ] Testear en mobile (responsive)
- [ ] Verificar que features existentes no se rompieron

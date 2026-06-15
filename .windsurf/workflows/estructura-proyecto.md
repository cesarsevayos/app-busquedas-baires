---
description: Convenciones de estructura de carpetas, naming y organización del código del proyecto
---

# Estructura del Proyecto — Convenciones

Usá este workflow al crear archivos nuevos o reorganizar el código.

## 1. Estructura de carpetas recomendada

```
src/
  app/
    services/          ← funciones async que obtienen datos (mock o API)
    config.ts          ← constantes de configuración (API_BASE, etc.)
  assets/
    images/            ← imágenes estáticas
    icons/             ← iconos
  components/          ← componentes reutilizables (sin lógica de negocio)
    ui/                ← componentes genéricos: Button, Card, Spinner, Modal
    map/               ← componentes relacionados al mapa
  context/             ← providers de React Context
  hooks/               ← custom hooks
  layouts/             ← layouts (MainLayout, etc.)
  pages/               ← componentes de página (1 por ruta)
  types/               ← interfaces y types compartidos
  mocks/               ← datos mock (temporal hasta tener API)
  utils/               ← funciones puras de utilidad
```

## 2. Naming conventions

| Elemento | Convención | Ejemplo |
|---|---|---|
| Carpetas | lowercase o camelCase | `components/`, `hooks/` |
| Componentes React | PascalCase | `BarrioCard.tsx` |
| Hooks | camelCase con `use` | `useBarrios.ts` |
| Services | camelCase con `.services` | `barrios.services.ts` |
| Types | PascalCase con `.types` | `barrio.types.ts` |
| Utils | camelCase con `.utils` | `format.utils.ts` |
| Constantes | UPPER_SNAKE_CASE | `API_BASE_URL` |

**Importante**: mantener consistencia en capitalización de carpetas. Actualmente hay mezcla (`Components/` vs `components/`, `Pages/` vs `pages/`). Estandarizar a **lowercase**.

## 3. Imports

- Usar path aliases si el proyecto crece (configurar en `vite.config.js` y `tsconfig.json`):

```ts
// vite.config.js
resolve: {
  alias: { '@': path.resolve(__dirname, './src') }
}
```

```ts
// Así se importa:
import { useBarrios } from '@/hooks/useBarrios';
import type { Barrio } from '@/types/barrio.types';
```

## 4. Archivos por componente

Si un componente necesita styles propios o sub-componentes:

```
components/
  BarrioCard/
    BarrioCard.tsx
    BarrioCard.test.tsx   ← futuro
    index.ts              ← re-export
```

Para componentes simples, un solo archivo basta: `components/Spinner.tsx`.

## 5. Reglas generales

- Un componente por archivo (excepto sub-componentes internos pequeños).
- No dejar archivos muertos (`Navbar.tsx` de otro proyecto, `Prueba.tsx`).
- No commitear console.log — usar un linter rule para detectarlos.
- `.env` no va al repo. Asegurarse de que `.gitignore` lo excluye.

## 6. Checklist al crear archivo nuevo

- [ ] Está en la carpeta correcta según su tipo
- [ ] Nombre sigue la convención
- [ ] Imports ordenados (React → libs → locales → types → assets)
- [ ] Exporta correctamente (default para componentes/páginas, named para utils/types)
- [ ] No duplica funcionalidad que ya existe

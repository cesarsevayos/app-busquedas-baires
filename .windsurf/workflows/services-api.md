---
description: Estructura y convenciones para la capa de services, pensada para migrar de mocks a API real sin romper nada
---

# Services y API — Buenas Prácticas

Usá este workflow al crear services nuevos o preparar la migración de mocks a API real.

## 1. Contrato: interface de retorno

Cada service debe tener su tipo de retorno definido. Esto permite cambiar la implementación interna (mock → fetch) sin afectar a los consumidores.

```tsx
// types/barrio.ts
export interface Barrio {
  id: number;
  nombre: string;
  comuna: string;
  municipio: string;
  provincia: string;
  descripcion: string;
  coordenadas: { lat: number; lon: number };
  image: string;
  tags: string[];
  rating: number;
}

export interface Lugar {
  nombre: string;
  detalle: string;
  coordenadas: { lat: number; lon: number };
  image: string;
  radioMetros?: number;
}

export interface BarrioConLugares {
  barrio: string;
  lugares: Lugar[];
}
```

## 2. Estructura de archivos

```
src/
  app/
    services/
      barrios.services.ts    ← funciones que retornan datos
      map.services.ts         ← geocodificación
      comments.services.ts    ← futuro: CRUD comentarios
    types/
      barrio.ts
      lugar.ts
      comment.ts
```

## 3. Patrón de service

Cada función de service:
- Es `async` (aunque hoy retorne mock sync, mañana será fetch).
- Retorna el tipo tipado.
- Lanza errores con mensajes descriptivos (el hook los captura).

```tsx
export const getAllBarrios = async (): Promise<Barrio[]> => {
  // HOY: mock
  return barriosBuenosAires.data;
  // MAÑANA: fetch
  // const res = await fetch(`${API_BASE}/barrios`);
  // if (!res.ok) throw new Error(`Error ${res.status}`);
  // return res.json();
};
```

## 4. Configuración de API

Preparar un archivo de config con la URL base:

```tsx
// app/config.ts
export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';
```

Y agregar `VITE_API_BASE_URL` al `.env` cuando esté listo el backend.

## 5. Error handling en hooks

Los hooks (`useBarrios`, `useMap`) deben:
- Capturar errores del service.
- Setear un estado de error legible.
- No silenciar errores (el `console.error` actual es temporal).

```tsx
const getAll = async () => {
  try {
    setLoading(true);
    setError(null);
    const data = await getAllBarrios();
    return data;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error desconocido';
    setError(msg);
    return [];
  } finally {
    setLoading(false);
  }
};
```

## 6. Comentarios — migrar de localStorage a API

Cuando el backend de comentarios esté listo:

1. Crear `comments.services.ts` con `getComments(barrio)`, `postComment(barrio, data)`, `toggleLike(commentId)`.
2. El componente `CommentSection` consume el service a través de un hook `useComments`.
3. localStorage pasa a ser cache offline opcional.

## 7. Checklist

- [ ] Todos los services retornan tipos definidos (no `any`)
- [ ] Funciones async aunque sean mock
- [ ] API_BASE configurada via env var
- [ ] Hooks manejan loading + error
- [ ] Services no importan React ni hooks — son funciones puras
- [ ] Listos para swap mock → fetch cambiando solo el body de la función

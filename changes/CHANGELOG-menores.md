# Changelog — Cambios Menores

## [1.2.0] - 2025-05-09

### Alineación con diseño Figma — Polish visual

---

### M1. Footer actualizado

**Problema:** El footer usaba `bg-navy` (posiblemente no definido en Tailwind) y tenía un layout de `text-right` que no coincidía con el Figma.

**Cambio funcional:**
- El footer ahora muestra "© 2025 Términos y condiciones | Política de privacidad" en una sola línea, alineado a la izquierda, con fondo gris oscuro (`bg-gray-800`).

**Cambio técnico:**
- `Footer.tsx`: Cambiado a `flex items-center` con `gap-6`. Separador `|` como `<span>` independiente.

**Archivos modificados:**
- `src/Components/Footer.tsx`

---

### M2. Button variants (outline, dark)

**Estado: Pendiente**

El Figma (Imagen 5) muestra 3 variantes de botón: solid azul, outline azul, y dark. Actualmente solo existe el solid.

Para implementar:
- Crear componente `Button.tsx` con prop `variant: 'solid' | 'outline' | 'dark'`.
- Reemplazar los botones inline en Header y CommentSection.

---

### M3. Avatar group componente

**Estado: Pendiente**

El Figma (Imagen 5) muestra un grupo de 4 avatares superpuestos. Podría usarse para mostrar la comunidad que comentó en un barrio.

Para implementar:
- Crear componente `AvatarGroup.tsx` que reciba un array de `{ imageUrl, name }`.
- Mostrar los primeros N avatares con overlap (`-ml-2`) y un "+X" si hay más.

---

### Bugfix: Context — Expresiones sueltas y tipo incorrecto

- Se removieron los `0` sueltos al final de `useState` en `context.tsx` (líneas 22-23).
- `barrioSelected` cambiado de `any[]` a `any` ya que es un objeto, no un array.

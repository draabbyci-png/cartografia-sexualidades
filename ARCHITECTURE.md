# Arquitectura técnica

Documentación detallada de cómo está pensado el proyecto y qué refactorizaciones son las próximas.

---

## Estado actual (al momento de scaffolding)

Los dos archivos HTML (`index.html` e `instrumento.html`) son **monolíticos**: contienen su propio CSS y JS embebidos. Funcionan en cualquier navegador sin dependencias.

Ventajas: portables, sin build step, fáciles de inspeccionar.
Desventaja: cualquier cambio de diseño obliga a editar archivos enormes.

---

## Estado objetivo (refactor recomendado)

### Separación CSS

Cada archivo HTML debería tener un solo `<link rel="stylesheet">` por hoja, en este orden:

```html
<link rel="stylesheet" href="css/tokens.css">     <!-- variables -->
<link rel="stylesheet" href="css/base.css">        <!-- reset + tipografía -->
<link rel="stylesheet" href="css/components.css">  <!-- compartidos -->
<link rel="stylesheet" href="css/landing.css">     <!-- o instrumento.css -->
```

**Lo que va dónde:**

- **`tokens.css`** — solo variables CSS (`--accent-rose`, `--font-serif`, etc.). Cambiar aquí cambia toda la marca. Ya creado.
- **`base.css`** — reset, body, tipografía global, scrollbar, utilidades. Ya creado.
- **`components.css`** — botones, cards, banners, intros, sub-secciones, todo lo reusable entre páginas.
- **`landing.css`** — solo lo específico del hero, las pillars, las dimensions cards de la landing.
- **`instrumento.css`** — solo lo específico del builder, dimensions, snapshot.

### Separación JS

El instrumento tiene ~1500 líneas de JS. Se debe dividir en:

```html
<script src="js/data.js"></script>         <!-- contenido -->
<script src="js/body-builder.js"></script>  <!-- SVG del cuerpo -->
<script src="js/instrumento.js"></script>   <!-- orquestación -->
```

**Lo que va dónde:**

- **`data.js`** — los grandes objetos de contenido: `dimensions`, `dimensionIntros`, `bodyAxes`, `flagLib`, `flagFor`. Aquí es donde la autora puede agregar nuevas dimensiones, autoras, identidades, sin tocar lógica.
- **`body-builder.js`** — funciones `buildBody(state)`, `interpolateSkin(value)`, `generateBodyDescription()`. SVG generation.
- **`instrumento.js`** — `state`, `renderAllSteps`, `renderDimensionForm`, `renderOption`, navigation, snapshot, export/import. La orquestación.

### Separación de contenido (futuro avanzado)

Si en algún momento se quiere hacer EDITABLE para no-developers el contenido clínico:

```
content/
  dimensions/
    01-identidad.md
    02-corporalidad.md
    ...
  intros/
    identidad.md
    ...
```

Esto requiere un build step (Astro / Eleventy / Vite plugin) que convierta MD a JSON y lo inyecte en `data.js`. Decisión a tomar más adelante.

---

## Sistema de diseño

`tokens.css` define la paleta completa. Lógica de colores:

**Colores de marca (landing):**
- Rosa polvo, ciruela, coral, púrpura, oro

**Colores funcionales (instrumento):**
- Mismos tokens, usados con reglas semánticas:
  - `--accent-jade` = validación, afirmación
  - `--accent-rose` = sensible, atención emocional
  - `--accent-gold` = primario, marca
  - `--semantic-danger` = exclusión ética (zona violencia)

**Tipografía:**
- `Cormorant Garamond` — momentos emocionales, títulos
- `Inter` — cuerpo, controles, navegación

**Filosofía:**
- Light mode siempre (preferencia explícita de la autora: el dark con texto blanco le cansa visualmente)
- Cream cálido en lugar de blanco frío
- Jewel tones desaturados sobre fondo claro
- Sombras cálidas (tinte púrpura) en lugar de sombras frías neutrales

---

## Accesibilidad

Estado actual: **básico**.

- Banderas SVG con `role="img"` y `aria-label`
- Time pills con `aria-pressed`
- `role="group"` en grupos de toggles

Pendiente:
- Auditoría completa con lector de pantalla
- `aria-checked` en toggle switches custom
- `aria-describedby` para campos con descripción
- Skip-to-main-content link
- Focus visible mejorado (outlines)
- Test con teclado únicamente

---

## Persistencia de datos

Hoy el instrumento ofrece **export/import JSON manual**: la persona descarga un archivo y lo vuelve a subir para retomar.

Mejoras posibles:
1. **LocalStorage opcional** — guardar en navegador con consentimiento explícito y advertencia sobre equipos compartidos
2. **Cifrado opcional del JSON** — antes de exportar, cifrar con contraseña que el usuario provee
3. **Compartir con profesional** — generar URL temporal con configuración para enviar a sexólogue (requeriría backend)

Decisiones a futuro.

---

## Build y deployment

**Hoy:** sin build. Sirve estáticos.

**Para desarrollo local:**
```bash
npm install
npm run dev
```

**Para deployment:**
- Vercel / Netlify / Cloudflare Pages: deploy directo, drag & drop o git
- Subdomain en `aciclinica.tech/cartografia` o dominio propio
- Asegurar HTTPS y headers de seguridad

---

## Próximas refactorizaciones (orden sugerido)

1. **Extraer `tokens.css`** ✓ (hecho)
2. **Extraer `base.css`** ✓ (hecho)
3. **Extraer `components.css`** desde el CSS de `instrumento.html` (botones, cards, banners genéricos)
4. **Extraer `landing.css`** y `instrumento.css` con lo específico
5. **Extraer `js/data.js`** desde el script de `instrumento.html`
6. **Extraer `js/body-builder.js`**
7. **Extraer `js/instrumento.js`** con la orquestación
8. **Vincular las hojas en los HTML** (sustituir `<style>` y `<script>` inline)
9. **Verificar visual paridad** con la versión monolítica
10. **Commit y deploy**

Estas tareas son **ideales para Claude Code** porque requieren leer archivos grandes, identificar bloques temáticos, mover bloques a archivos nuevos, y verificar que nada se rompió. Trabajo refactorial puro.

---

## Decisiones explícitas de diseño documentadas

Ver `docs/DESIGN-DECISIONS.md` para el historial completo de las decisiones que llevaron al diseño actual: por qué slider continuo de piel en lugar de presets, por qué genitales fuera del avatar visible, por qué dual naming "gorde / cuerpo grande", por qué top/bottom como vocabulario alternativo, etc.

Ver `docs/ITERATIONS.md` para el log de las siete iteraciones que dieron forma al instrumento.

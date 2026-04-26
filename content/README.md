# Cómo editar el contenido clínico

Esta carpeta está pensada para que las refactorizaciones futuras separen contenido (texto clínico, definiciones, autoras) de código (lógica, render, estilos).

## Estado actual

Hoy el contenido clínico vive **dentro de** `instrumento.html` (en el bloque `<script>`):

- Las once dimensiones, sus sub-secciones, opciones, descripciones y micro-afirmaciones
- Los nueve ejes del body builder
- Las intros con preguntas reflexivas
- Las banderas pride
- Los textos de welcome, snapshot, recursos de crisis

## Estado objetivo (cuando se haga la refactorización)

Cuando Claude Code haga el refactor recomendado (ver `../ARCHITECTURE.md`), el contenido pasará a `js/data.js`. Eventualmente, si se quiere editabilidad por no-developers, podría migrarse a:

```
content/
  dimensions/
    01-identidad.md
    02-corporalidad.md
    03-atraccion.md
    ...
  intros/
    identidad.md
    corporalidad.md
    ...
  flags/
    flags.json
  recursos/
    crisis-mexico.md
    autoras-bibliografia.md
```

Cada archivo MD contendría las opciones, descripciones y afirmaciones de esa dimensión, con frontmatter YAML para metadata. Un script simple los compilaría a `js/data.js` antes del deploy.

## Mientras tanto

- **Para editar contenido ahora:** edita directamente `instrumento.html` o pídele a Cowork (esta conversación) que te ayude a ajustar texto clínico
- **No edites lógica de render:** el render lo hace `instrumento.html` directamente; tocar la lógica requiere conocimiento técnico
- **Cambios de marca o paleta:** se hacen en `css/tokens.css` (no aquí)

## Filosofía

El contenido clínico es **el corazón intelectual del proyecto**. La sexóloga lo refina, lo amplía, lo corrige a lo largo del tiempo. La arquitectura debe permitir que ese trabajo sea fluido sin obligarla a aprender JavaScript.

Mientras tanto, este README marca el espacio reservado para esa separación futura.

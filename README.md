# Cartografía de las Sexualidades

Un expresiograma contemporáneo de los cuerpos y los deseos.

Modelo y herramienta clínica humanista, interseccional, con perspectiva de género. Configurado por **Dra. Abigail Canales Ibarra** — Médica y Sexóloga.

---

## Qué hay aquí

Este proyecto contiene dos páginas web estáticas que conforman la herramienta:

1. **`index.html`** — Landing page del proyecto. Presentación del modelo, las once dimensiones, el marco teórico y la autora.
2. **`instrumento.html`** — El instrumento clínico interactivo en sí. Catorce pasos, once dimensiones psicosexuales, nueve ejes corporales construibles en palabras.

Más documentación viva en `/docs/` y materiales editables en `/content/`.

---

## Filosofía de la arquitectura

El proyecto está deliberadamente diseñado en **dos capas separables**:

- **Contenido clínico-sexológico** (textos de las dimensiones, autoras, descripciones, afirmaciones, marco teórico): vive en archivos editables que la autora puede modificar sin tocar código.
- **Diseño y comportamiento** (CSS, SVG, JS): vive en archivos técnicos para iteración visual.

La idea es que el trabajo intelectual de la sexóloga (refinar contenido, agregar autoras, cambiar lenguaje) **no requiera tocar código**, y el trabajo técnico (diseño, accesibilidad, interactividad) **no requiera tocar texto clínico**.

---

## Estructura de archivos

```
cartografia-project/
├── README.md              ← este archivo
├── ARCHITECTURE.md        ← arquitectura técnica detallada
├── QUICK-START.md         ← cómo arrancar en Claude Code
├── package.json           ← dependencias de desarrollo
├── .gitignore
│
├── index.html             ← landing page
├── instrumento.html       ← instrumento interactivo
│
├── css/
│   ├── tokens.css         ← sistema de diseño (colores, tipografía, etc.)
│   ├── base.css           ← reset y estilos globales
│   ├── components.css     ← componentes compartidos (botones, cards)
│   ├── landing.css        ← específico de la landing
│   └── instrumento.css    ← específico del instrumento
│
├── js/
│   ├── data.js            ← dimensiones, banderas, intros (contenido)
│   ├── body-builder.js    ← generación SVG del cuerpo
│   └── instrumento.js     ← lógica principal del instrumento
│
├── content/
│   └── README.md          ← cómo editar contenido sin tocar código
│
└── docs/
    ├── DESIGN-DECISIONS.md  ← historial de decisiones de diseño
    └── ITERATIONS.md         ← las siete iteraciones del instrumento
```

> **Nota:** Al momento de crear este scaffolding, los archivos `instrumento.html` y `index.html` siguen siendo monolíticos (CSS + JS embebidos). El siguiente paso natural es **separarlos en los módulos de `/css/` y `/js/`** según la arquitectura propuesta. Eso es exactamente el tipo de tarea que **Claude Code** hace bien.

---

## Comenzar a desarrollar

```bash
# Clonar / abrir esta carpeta
cd cartografia-project

# Instalar live-server (zero config, recarga automática)
npm install

# Iniciar servidor de desarrollo
npm run dev
# Abre http://localhost:3000 en tu navegador
```

Ver `QUICK-START.md` para el flujo completo en Claude Code.

---

## Marco teórico

Inspirado en la tradición expresiográfica de la sexología clínica latinoamericana —**Juan Luis Álvarez-Gayou Jurgenson**, **Eusebio Rubio Aurioles**— y reconfigurado desde marcos contemporáneos: sexología feminista (Audre Lorde, Anne Koedt, Betty Dodson, Esther Perel, Coral Herrera Gómez), teoría queer (Judith Butler, Gayle Rubin, Sara Ahmed), feminismo decolonial (Gloria Anzaldúa, María Lugones, Yuderkys Espinosa Miñoso) y sexología kink-aware (Patrick Califia, Carol Queen).

Bibliografía completa dentro del propio instrumento, sección de cierre.

---

## Licencia y uso

Herramienta clínica reflexiva, no diagnóstica. El uso clínico requiere acompañamiento profesional. La autora reserva derechos sobre la configuración y el modelo; reproducción y uso autorizados con atribución.

---

**Configurado por Dra. Abigail Canales Ibarra · Médica y Sexóloga · Monterrey, México · 2026**

*Esta es una cartografía. La sexualidad fluye.*

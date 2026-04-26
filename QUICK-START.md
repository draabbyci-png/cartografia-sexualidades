# Quick Start · Arrancar en Claude Code

Pasos para abrir este proyecto en Claude Code y empezar a iterar el diseño.

---

## 1. Instalar Claude Code (si no está)

En tu terminal:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

(O seguir las instrucciones en https://docs.claude.com/en/docs/claude-code)

---

## 2. Inicializar repositorio git

```bash
cd "/Users/abbycanales/Documents/Claude/Projects/Abby personal (1)/cartografia-project"

git init
git add .
git commit -m "Initial commit · scaffolding y archivos monolíticos"
```

Esto te da un punto de retorno seguro: cualquier cambio futuro puede revertirse.

---

## 3. Abrir en Claude Code

Desde la misma carpeta:

```bash
claude
```

Claude Code se abre con el contexto del proyecto cargado.

---

## 4. Instalar dependencias de desarrollo

```bash
npm install
```

Instala `live-server` (un servidor local con recarga automática). Único dev dep.

---

## 5. Iniciar el servidor

```bash
npm run dev
```

Abre `http://localhost:3000` en tu navegador. La landing aparece por defecto. Para ver el instrumento, navega a `http://localhost:3000/instrumento.html`.

Cualquier cambio en archivos hará recarga automática.

---

## 6. Primer prompt útil para Claude Code

Una vez Claude Code está corriendo, copia y pega este prompt para que te haga el primer refactor grande:

```
Lee ARCHITECTURE.md para entender la arquitectura objetivo.

Tarea: refactorizar instrumento.html separando su CSS y JS en módulos
según ARCHITECTURE.md.

Específicamente:
1. Extraer todos los estilos del <style> de instrumento.html
   en css/components.css (lo compartido) y css/instrumento.css (lo específico).
2. Extraer todo el contenido de data (dimensions, dimensionIntros, bodyAxes,
   flagLib, flagFor) a js/data.js como `window.expresiogramaData = { ... }`
   o usando export/import si lo prefieres.
3. Extraer las funciones de SVG del cuerpo a js/body-builder.js.
4. El resto de lógica (state, render, navigation, snapshot) a js/instrumento.js.
5. Reemplazar en instrumento.html el <style> y <script> inline por
   <link> y <script src> apuntando a los nuevos archivos.
6. Verificar que el comportamiento es idéntico al original abriendo
   http://localhost:3000/instrumento.html
7. Commit cuando esté funcionando.

No cambies contenido. Solo separación.
```

Claude Code va a hacer este refactor más rápido que en chat conversacional porque puede leer/escribir múltiples archivos a la vez y verificar.

---

## 7. Workflow continuo recomendado

**Para cambios de diseño:**
- Usa Claude Code en la terminal
- Comandos del estilo: *"cambia el accent-rose a un tono ligeramente más cálido y muestrame qué se ve afectado"*
- Live-server recarga al instante

**Para cambios de contenido clínico:**
- Sigue usando Cowork (esta conversación)
- Trabajamos sobre los archivos `js/data.js` o eventualmente `content/*.md`
- Te puedo seguir refinando dimensiones, agregando autoras, ajustando lenguaje
- Los cambios se sincronizan al pull del git

**Para deploy a producción:**
- Conectar el repo a Vercel o Netlify
- Cada `git push` despliega automáticamente
- Dominio propio si lo deseas

---

## 8. Comandos útiles dentro de Claude Code

- `/help` — ayuda integrada
- `/clear` — limpiar contexto
- `/compact` — comprimir conversación cuando se vuelve larga
- `/cost` — ver uso de tokens

Y en cualquier momento, prompts del estilo:

- *"refactoriza X en Y archivos manteniendo el comportamiento"*
- *"extrae los componentes que se repiten entre landing.css e instrumento.css"*
- *"agrega tests visuales con Playwright"*
- *"prepara este proyecto para deploy en Vercel"*
- *"añade un dark mode opcional con toggle"*

---

## Archivos importantes para Claude Code conocer

Si abres una sesión nueva en Claude Code, dile:

> "Lee README.md, ARCHITECTURE.md y docs/DESIGN-DECISIONS.md para entender el proyecto antes de cualquier tarea."

Eso le da el contexto suficiente para tomar decisiones alineadas con el espíritu del proyecto.

---

## Cuándo volver a Cowork

Volvé acá cuando:

- Necesites pensar contenido clínico nuevo
- Quieras agregar dimensiones, autoras, identidades, micro-afirmaciones
- Querer una segunda evaluación crítica del modelo
- Refinar el lenguaje sexológico o feminista
- Diseñar el "qué viene después": versión imprimible, version pareja, version pediátrica adolescente, etc.

Para esas conversaciones, Cowork sigue siendo el mejor espacio.

---

¡Suerte! El proyecto queda en buen lugar técnico para que crezca.

— *Esta es una cartografía. La sexualidad fluye.*

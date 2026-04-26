# Historial de iteraciones

Log de las siete iteraciones que dieron forma al instrumento, desde el card grid inicial hasta la versión actual con landing page.

---

## Iteración 0 · Card grid del Expresiograma original (Álvarez-Gayou)

**Fecha:** 2026-04-25
**Archivo:** `expresiograma-alvarez-gayou.html` (no migrado al proyecto)
**Forma:** Grid de cards con las 27 expresiones de Álvarez-Gayou + 5 contemporáneas, organizadas en 5 categorías.

**Resultado:** funcional pero plano. Lista no-jerárquica de expresiones con descripción y ejemplo clínico.

**Crítica que llevó al siguiente paso:** una lista de expresiones no captura que la sexualidad es multi-dimensional.

---

## Iteración 1 · Mandala radial concéntrica

**Archivo:** `expresiograma-mandala.html` (no migrado al proyecto)
**Forma:** Mandala con anillos concéntricos por categoría, membrana ética dorada en el borde, zona del afuera ético toggleable, lentes interseccionales activables.

**Aporte:** introdujo el campo interseccional como capa permanente y las lentes como herramienta analítica activable.

**Crítica que llevó al siguiente paso:** la mandala mezcla identidad/orientación/práctica en anillos contiguos sugiriendo equivalencia donde no la hay.

---

## Iteración 2 · Galleta del expresiograma (paradigma genderbread)

**Forma:** Cuerpo simbólico con dimensiones distribuidas alrededor (cabeza = identidad, corazones = orientación, etc.).

**Inspirado en:** Genderbread Person (Killermann 2012), Gender Unicorn (TSER 2015).

**Aporte:** separó dimensiones ontológicamente distintas, embodied la sexualidad.

**Crítica:** un solo cuerpo abstracto borra la diversidad real de cuerpos.

---

## Iteración 3 · Body builder en palabras

**Forma:** Constructor de cuerpo con 9 ejes plegables, slider continuo de piel, talla con dual naming gorde/cuerpo grande.

**Aporte:** combinatoria infinita, lenguaje constituye cuerpo (Butler), opt-out con texto libre.

**Crítica:** la talla no captura estatura; faltan opciones de pelo culturalmente específicas; no hay coberturas de cabeza.

---

## Iteración 4 · Cuestionario fluido completo (versión inicial)

**Forma:** Body builder + 7 dimensiones psicosexuales con multi-select, intensidad, marcador temporal Klein (pasado/presente/ideal), y marca "esto puede cambiar".

**Aporte:** la fluidez como mecanismo estructural, no como adorno declarativo.

---

## Iteración 5 · Tier 1 estructural (post primera revisión crítica)

**Cambios:**
- Skip body builder option
- Trigger warning explícito en sub-sección Salud
- Export/Import JSON
- Estatura como eje propio
- Accessibility básica (aria-labels)
- Coberturas de cabeza (turbante, hijab, kipá)
- Estilos extendidos de pelo (locs, cornrows, twists, mohawk)

**Razón:** primera revisión crítica identificó omisiones interseccionales (estatura, pelos culturalmente específicos), de sensibilidad (sin opt-out de body), y técnicas (sin persistencia).

---

## Iteración 6 · Tres dimensiones nuevas (la favorita)

**Cambios:**
- **Dimensión 8 · Salud sexual y reproductiva** (nueva): anticoncepción, trayectoria reproductiva con TW para aborto, climaterio, atención clínica
- **Dimensión 9 · Placer y satisfacción** (nueva): satisfacción global, orgasmo, relación con el placer, deseo (responsivo vs espontáneo de Nagoski)
- **Dimensión 10 · Comunicación erótica** (nueva): deseos, límites, durante el encuentro, negociación previa, aftercare

**Razón:** la sexología feminista contemporánea exige estos ejes que la clásica esquiva. Particularmente Placer como dato clínico, no premio.

**Inspirado en:** Anne Koedt, Audre Lorde, Betty Dodson, Emily Nagoski, Esther Perel, Carol Queen, Tristan Taormino, Coral Herrera Gómez.

---

## Iteración 7 · Tier 3 refinamientos

**Cambios:**
- Validación general en cada dimensión (en lugar de solo afirmaciones puntuales)
- Identidades culturales latinoamericanas expandidas (machi, género expansivo, joto/marimacha/tortillera reapropiadas)
- Top/bottom/vers/switch como vocabulario alternativo en Práctica > Penetración
- Cam work, OnlyFans, sugar dating, apps de citas en Mediaciones
- Racialización como sub-sección propia en Contexto interseccional
- Educación sexual recibida como sub-sección nueva

**Razón:** segunda revisión crítica identificó capas de sensibilidad cultural y validación que faltaban.

---

## Estado al cierre del scaffolding (2026-04-26)

**Total:**
- 11 dimensiones psicosexuales
- 11 sub-secciones temáticas en Contexto interseccional
- 9 ejes corporales construibles en palabras
- 17 banderas pride aplicables
- 14 micro-afirmaciones depatologizantes citando autoridad institucional
- Validación general por dimensión
- Skip dimensión + skip cuerpo
- Trigger warnings explícitos
- Export/Import JSON
- Accesibilidad básica
- Marco teórico de 50+ autoras
- Bibliografía citable de 35+ obras
- Mexican Spanish coherente
- Firma profesional clara como Dra. Abigail Canales Ibarra

**Adicionalmente:** landing page (`index.html`) configurada con la metáfora del cuerpo-constelación, tres pilares (humanista/interseccional/género), once dimensiones desplegadas, marco teórico, sobre la autora, CTA con cita de Audre Lorde.

---

## Refactorizaciones pendientes (no de contenido, de arquitectura)

Ver `ARCHITECTURE.md`. Resumen:

1. Extraer CSS monolítico en módulos (tokens.css ya hecho, falta components/landing/instrumento)
2. Extraer JS monolítico en módulos (data, body-builder, instrumento)
3. Vincular las hojas en los HTML
4. Verificar paridad visual

Estas son tareas ideales para Claude Code.

---

## Iteraciones críticas pendientes (de contenido, según segunda revisión)

Tier 1 que NO se resolvió:
- Adultismo no nombrado (mencionar adolescencias)
- Densidad real: afirmaciones colapsables, welcome plegable, snapshot resumen
- "Sin marcas" reformulado afirmativamente
- Modal de advertencia al exportar JSON (privacidad real)

Tier 2:
- Notas por sub-sección, no solo global
- Espacio "qué descubrí" al inicio del snapshot
- Cierre rotativo con múltiples voces feministas
- Tipos de placer (sub-sección E en Placer)
- Sexualidad en duelo más rica
- LocalStorage como opción de guardado

Tier 3:
- Auditoría completa de lenguaje inclusivo
- Opción "violencia ejercida" en Salud
- Mobile responsiveness verificación
- Accesibilidad full audit
- Tutorial / tour opcional para primer uso

Estas iteraciones se pueden retomar en Cowork (las de contenido) o en Claude Code (las técnicas).

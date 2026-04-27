// =============================================================================
// DATA.JS — Contenido del expresiograma
// -----------------------------------------------------------------------------
// Aquí viven los grandes objetos de datos: dimensiones, intros, ejes corporales,
// banderas y mapeos. Para agregar nuevas dimensiones, autoras o identidades,
// editar este archivo sin tocar lógica.
// =============================================================================

// Helper: option as { l, d, a } — label, description, affirmation
const opt = (l, d, a) => ({ l, d, a });

// ============= PRIDE FLAGS =============
const flagLib = {
  trans: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#5bcffa" d="M0 0h24v3.2H0z"/><path fill="#f5abb9" d="M0 3.2h24v3.2H0z"/><path fill="#fff" d="M0 6.4h24v3.2H0z"/><path fill="#f5abb9" d="M0 9.6h24v3.2H0z"/><path fill="#5bcffa" d="M0 12.8h24v3.2H0z"/></svg>`,
  nb: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#fcf434" d="M0 0h24v4H0z"/><path fill="#fff" d="M0 4h24v4H0z"/><path fill="#9c59d1" d="M0 8h24v4H0z"/><path fill="#2c2c2c" d="M0 12h24v4H0z"/></svg>`,
  genderfluid: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#ff75a2" d="M0 0h24v3.2H0z"/><path fill="#fff" d="M0 3.2h24v3.2H0z"/><path fill="#be18d6" d="M0 6.4h24v3.2H0z"/><path fill="#000" d="M0 9.6h24v3.2H0z"/><path fill="#333ebd" d="M0 12.8h24v3.2H0z"/></svg>`,
  agender: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#000" d="M0 0h24v3H0z"/><path fill="#bcbcbc" d="M0 3h24v3H0z"/><path fill="#fff" d="M0 6h24v2H0z"/><path fill="#b8f483" d="M0 8h24v2H0z"/><path fill="#fff" d="M0 10h24v2H0z"/><path fill="#bcbcbc" d="M0 12h24v2H0z"/><path fill="#000" d="M0 14h24v2H0z"/></svg>`,
  bigender: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#c479a2" d="M0 0h24v3H0z"/><path fill="#eda5cd" d="M0 3h24v3H0z"/><path fill="#fff" d="M0 6h24v2H0z"/><path fill="#fff" d="M0 8h24v2H0z"/><path fill="#9ac7e8" d="M0 10h24v2H0z"/><path fill="#6c83cf" d="M0 12h24v2H0z"/><path fill="#3863bd" d="M0 14h24v2H0z"/></svg>`,
  genderqueer: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#b57edc" d="M0 0h24v5.33H0z"/><path fill="#fff" d="M0 5.33h24v5.33H0z"/><path fill="#4a8123" d="M0 10.66h24v5.34H0z"/></svg>`,
  intersex: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#ffd800"/><circle cx="12" cy="8" r="4.5" fill="none" stroke="#7902aa" stroke-width="1.6"/></svg>`,
  lesbiana: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#d62a00" d="M0 0h24v3.2H0z"/><path fill="#ff9b56" d="M0 3.2h24v3.2H0z"/><path fill="#fff" d="M0 6.4h24v3.2H0z"/><path fill="#d362a4" d="M0 9.6h24v3.2H0z"/><path fill="#a30262" d="M0 12.8h24v3.2H0z"/></svg>`,
  gay: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#078d70" d="M0 0h24v2.66H0z"/><path fill="#26ceaa" d="M0 2.66h24v2.66H0z"/><path fill="#98e8c1" d="M0 5.32h24v2.66H0z"/><path fill="#fff" d="M0 7.98h24v2.66H0z"/><path fill="#7bade2" d="M0 10.64h24v2.66H0z"/><path fill="#5049cc" d="M0 13.3h24v2.7H0z"/></svg>`,
  bi: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#d60270" d="M0 0h24v6.4H0z"/><path fill="#9b4f96" d="M0 6.4h24v3.2H0z"/><path fill="#0038a8" d="M0 9.6h24v6.4H0z"/></svg>`,
  pan: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#ff218c" d="M0 0h24v5.33H0z"/><path fill="#ffd800" d="M0 5.33h24v5.33H0z"/><path fill="#21b1ff" d="M0 10.66h24v5.34H0z"/></svg>`,
  asexual: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#000" d="M0 0h24v4H0z"/><path fill="#a4a4a4" d="M0 4h24v4H0z"/><path fill="#fff" d="M0 8h24v4H0z"/><path fill="#810081" d="M0 12h24v4H0z"/></svg>`,
  demisexual: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M0 0h24v6H0z"/><path fill="#810081" d="M0 6h24v4H0z"/><path fill="#a4a4a4" d="M0 10h24v6H0z"/><path fill="#000" d="M0 0l8 8-8 8z"/></svg>`,
  aromantic: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#3aa63f" d="M0 0h24v3.2H0z"/><path fill="#a4cd39" d="M0 3.2h24v3.2H0z"/><path fill="#fff" d="M0 6.4h24v3.2H0z"/><path fill="#a4a4a4" d="M0 9.6h24v3.2H0z"/><path fill="#000" d="M0 12.8h24v3.2H0z"/></svg>`,
  poliamor: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#0000ff" d="M0 0h24v5.33H0z"/><path fill="#ff0000" d="M0 5.33h24v5.33H0z"/><path fill="#000" d="M0 10.66h24v5.34H0z"/><text x="12" y="12" text-anchor="middle" fill="#ffd700" font-size="9" font-family="serif" font-weight="bold">π</text></svg>`,
  bdsm: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#000" d="M0 0h24v2.66H0z"/><path fill="#3399ff" d="M0 2.66h24v2.66H0z"/><path fill="#000" d="M0 5.32h24v2.66H0z"/><path fill="#fff" d="M0 7.98h24v2.66H0z"/><path fill="#000" d="M0 10.64h24v2.66H0z"/><path fill="#3399ff" d="M0 13.3h24v2.7H0z"/><circle cx="12" cy="8" r="2" fill="#cc0000"/></svg>`,
  twospirit: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><path fill="#e74c3c" d="M0 0h24v2.66H0z"/><path fill="#f39c12" d="M0 2.66h24v2.66H0z"/><path fill="#f1c40f" d="M0 5.32h24v2.66H0z"/><path fill="#27ae60" d="M0 7.98h24v2.66H0z"/><path fill="#3498db" d="M0 10.64h24v2.66H0z"/><path fill="#9b59b6" d="M0 13.3h24v2.7H0z"/><circle cx="12" cy="8" r="2.5" fill="#fff" stroke="#2c3e50" stroke-width="0.6"/></svg>`,
};

// Map option labels (lowercase, exact) to flag keys
// Glosario de banderas: descripción breve del movimiento que cada una representa
const flagGlossary = {
  trans: 'Bandera trans (Monica Helms, 1999) · 5 franjas: celeste-rosa-blanco-rosa-celeste · simboliza la diversidad de identidades trans',
  nb: 'Bandera no binarie (Kye Rowan, 2014) · amarillo, blanco, púrpura, negro · representa identidades fuera del binario',
  genderfluid: 'Bandera género fluido (JJ Poole, 2012) · 5 franjas representando la fluidez del género en el tiempo',
  agender: 'Bandera agénero (Salem X, 2014) · simetría blanco-gris-verde-gris-blanco-negro · representa ausencia de género',
  bigender: 'Bandera bigénero · representa la coexistencia o alternancia entre dos géneros',
  genderqueer: 'Bandera genderqueer (Marilyn Roxie, 2011) · lavanda, blanco, verde · trasciende y rechaza las normas de género',
  intersex: 'Bandera intersex (Morgan Carpenter, OII Australia, 2013) · amarillo con círculo violeta · evita los colores de género tradicionales',
  lesbiana: 'Bandera lesbiana (Emily Gwen, 2018) · gradiente naranja-rosa · representa la diversidad lésbica contemporánea',
  gay: 'Bandera gay men (2019) · gradiente verde-azul · representa la comunidad de hombres que aman a hombres',
  bi: 'Bandera bisexual (Michael Page, 1998) · rosa, púrpura, azul · simboliza atracción a más de un género',
  pan: 'Bandera pansexual (Jasper, 2010) · rosa, amarillo, azul · atracción independiente del género',
  asexual: 'Bandera asexual (AVEN, 2010) · negro, gris, blanco, púrpura · espectro asexual',
  demisexual: 'Bandera demisexual · triángulo negro, blanco, púrpura, gris · atracción solo después de vínculo emocional',
  aromantic: 'Bandera aromántica · verde, blanco, gris, negro · espectro de quienes no experimentan atracción romántica',
  poliamor: 'Bandera poliamor · azul, rojo, negro con π dorado · representa los múltiples vínculos consensuados',
  bdsm: 'Bandera BDSM / Leather Pride (Tony DeBlase, 1989) · negro y azul con corazón rojo · cultura del cuero y del kink consensuado',
  twospirit: 'Bandera two-spirit · arcoíris con elementos espirituales · identidad sexogenérica de pueblos originarios de Norteamérica'
};

const flagFor = {
  'mujer trans': 'trans', 'hombre trans': 'trans',
  'persona no binaria': 'nb', 'género fluido': 'genderfluid',
  'agénero': 'agender', 'bigénero': 'bigender', 'genderqueer': 'genderqueer',
  'two-spirit': 'twospirit',
  'lesbiana': 'lesbiana', 'gay': 'gay',
  'bisexual': 'bi', 'pansexual': 'pan',
  'asexual': 'asexual', 'demisexual': 'demisexual',
  'birromántica': 'bi', 'panromántica': 'pan',
  'arromántica': 'aromantic', 'demirromántica': 'demisexual',
  'poliamor jerárquico': 'poliamor', 'poliamor no jerárquico': 'poliamor',
  'BDSM en general': 'bdsm',
  'configuración íntima: variación intersex': 'intersex',
  'asignade intersex al nacer': 'intersex'
};

// ============= BODY AXES =============
const bodyAxes = [
  {
    id: 'corporalidad', title: 'Corporalidad básica', open: true,
    chips: [
      { key: 'talla', label: 'Talla', type: 'single', default: 'medie',
        options: [
          { v: 'muy-delgade', l: 'Muy delgade' },
          { v: 'delgade', l: 'Delgade' },
          { v: 'medie', l: 'Medie' },
          { v: 'robuste', l: 'Cuerpo robuste / mediano-grande', d: 'Talla intermedia-grande sin reclamación política específica' },
          { v: 'gorde', l: 'Cuerpo grande / gorde', d: '"Gorde" es término reclamado por el movimiento de liberación gorda; "cuerpo grande" lo nombra sin reclamación' },
          { v: 'super-gorde', l: 'Cuerpo muy grande / super-gorde', d: 'Talla mayor; ambos términos disponibles según resonancia personal' }
        ]},
      { key: 'piel', label: 'Tono de piel (gradiente continuo)', type: 'slider', default: 50, desc: 'Slider continuo en lugar de presets discretos: decisión política para no esencializar la raza en categorías cerradas' },
      { key: 'estatura', label: 'Estatura', type: 'single', default: 'promedio', textOnly: true,
        options: [
          { v: 'muy-baja', l: 'Muy baja', d: 'Visibiliza personas con acondroplasia, enanismo, talla pequeña' },
          { v: 'baja', l: 'Baja' },
          { v: 'promedio', l: 'Promedio' },
          { v: 'alta', l: 'Alta' },
          { v: 'muy-alta', l: 'Muy alta' }
        ]}
    ]
  },
  {
    id: 'pecho-vello', title: 'Pecho y vello facial', open: false,
    chips: [
      { key: 'pecho', label: 'Marcador de pecho', type: 'single', default: 'neutro',
        options: [
          { v: 'tejido', l: 'Tejido mamario visible', d: 'Pecho con tejido mamario visible, en cualquier cuerpo que lo habite' },
          { v: 'plano', l: 'Pecho plano', d: 'Sin tejido mamario visible' },
          { v: 'top-scars', l: 'Cicatrices de cirugía top visibles', d: 'Marcas quirúrgicas de masculinización torácica; visibles en hombres trans y personas no binarias post-cirugía' },
          { v: 'binder', l: 'Binder visible', d: 'Prenda compresora del pecho usada principalmente por personas trans masculinas y no binarias' },
          { v: 'neutro', l: 'Sin marcador específico', d: 'Silueta neutral, sin asignación visual al pecho' }
        ]},
      { key: 'vello-facial', label: 'Vello facial visible', type: 'toggle', default: false, desc: 'Independiente de identidad: cualquier cuerpo puede tener vello facial' }
    ]
  },
  {
    id: 'pelo', title: 'Pelo', open: false,
    chips: [
      { key: 'pelo-forma', label: 'Forma del pelo', type: 'single', default: 'medio',
        options: [
          { v: 'largo', l: 'Largo' }, { v: 'medio', l: 'Medio' }, { v: 'corto', l: 'Corto' },
          { v: 'rapado', l: 'Rapado' },
          { v: 'afro', l: 'Afro', d: 'Pelo crespo/rizado de raíz africana, llevado en su textura natural' },
          { v: 'trenzas', l: 'Trenzas' },
          { v: 'calva', l: 'Calva / sin pelo' }
        ]},
      { key: 'cobertura-cabeza', label: 'Cobertura de cabeza', type: 'single', default: 'ninguna', textOnly: true,
        options: [
          { v: 'ninguna', l: 'Ninguna' },
          { v: 'turbante', l: 'Turbante' },
          { v: 'hijab', l: 'Hijab', d: 'Pañuelo musulmán' },
          { v: 'kipa', l: 'Kipá', d: 'Tradición judía' },
          { v: 'rebozo', l: 'Rebozo / pañuelo cultural' },
          { v: 'mascada', l: 'Mascada / pañuelo' },
          { v: 'gorra-sombrero', l: 'Gorra / sombrero como parte de mi identidad' }
        ]},
      { key: 'estilo-pelo-extra', label: 'Estilo extendido de pelo', type: 'single', default: 'sin-especificar', textOnly: true,
        options: [
          { v: 'sin-especificar', l: 'Sin especificar' },
          { v: 'locs', l: 'Locs / dreads', d: 'Pelo en tirabuzones permanentes; estética con raíces afrodescendientes y rastafari' },
          { v: 'box-braids', l: 'Box braids', d: 'Trenzas cuadradas; tradición afro' },
          { v: 'cornrows', l: 'Cornrows', d: 'Trenzas pegadas al cráneo' },
          { v: 'twists', l: 'Twists', d: 'Mechones torcidos' },
          { v: 'mohawk', l: 'Mohawk / cresta' },
          { v: 'undercut', l: 'Undercut' },
          { v: 'permanente', l: 'Pelo con permanente / químicamente alterado' }
        ]},
      { key: 'pelo-color', label: 'Color del pelo', type: 'single', default: 'castanio-oscuro',
        options: [
          { v: 'castanio-claro', l: 'Castaño claro', c: '#8a5a2c' },
          { v: 'castanio-oscuro', l: 'Castaño oscuro', c: '#3a2415' },
          { v: 'negro', l: 'Negro', c: '#1a1009' },
          { v: 'rubio', l: 'Rubio', c: '#c9a05a' },
          { v: 'pelirrojo', l: 'Pelirrojo', c: '#a44a25' },
          { v: 'canoso', l: 'Canoso', c: '#9a9a9a' },
          { v: 'coloreado', l: 'Coloreado', c: '#a04880', d: 'Tonos no naturales: rosa, azul, violeta, etc.' }
        ]}
    ]
  },
  {
    id: 'movilidad', title: 'Movilidad y extremidades', open: false,
    chips: [
      { key: 'movilidad', label: 'Ayudas de movilidad', type: 'single', default: 'ninguna',
        options: [
          { v: 'ninguna', l: 'Ninguna' },
          { v: 'silla', l: 'Silla de ruedas', d: 'Manual o eléctrica' },
          { v: 'muletas', l: 'Muletas', d: 'Apoyos axilares o de antebrazo' },
          { v: 'baston', l: 'Bastón', d: 'Apoyo unilateral para caminar' }
        ]},
      { key: 'extremidades', label: 'Diferencias de extremidades', type: 'single', default: 'ninguna',
        options: [
          { v: 'ninguna', l: 'Ninguna' },
          { v: 'sup-d', l: 'Superior derecha parcial', d: 'La extremidad existe parcialmente, no es ausencia total' },
          { v: 'sup-i', l: 'Superior izquierda parcial' },
          { v: 'inf-d', l: 'Inferior derecha parcial' },
          { v: 'inf-i', l: 'Inferior izquierda parcial' }
        ]}
    ]
  },
  {
    id: 'ciclo-vital', title: 'Ciclo vital y reproductivo', open: false,
    chips: [
      { key: 'embarazo', label: 'Embarazo / barriga gestante visible', type: 'toggle', default: false, desc: 'La sexualidad durante el embarazo es terreno clínico legítimo y frecuentemente borrado' },
      { key: 'lactancia', label: 'En lactancia', type: 'toggle', default: false, textOnly: true, desc: 'Etapa con corporalidad sexual específica (cambios de pecho, hormonas, deseo)' },
      { key: 'canas', label: 'Canas visibles', type: 'toggle', default: false },
      { key: 'arrugas', label: 'Arrugas y marcas de edad visibles', type: 'toggle', default: false, textOnly: true, desc: 'Visibilizar cuerpos mayores en el mapa erótico contra el ageísmo erótico (Lynn Segal)' }
    ]
  },
  {
    id: 'sensorialidad', title: 'Sensorialidad', open: false,
    chips: [
      { key: 'baston-blanco', label: 'Uso bastón blanco (baja visión / ceguera)', type: 'toggle', default: false, desc: 'Bastón identificador internacional —blanco con franja roja en algunos países—' },
      { key: 'audifonos', label: 'Audífonos visibles', type: 'toggle', default: false, textOnly: true },
      { key: 'lengua-senas', label: 'Uso lengua de señas como práctica corporal cotidiana', type: 'toggle', default: false, textOnly: true, desc: 'Lengua visual-gestual usada por comunidades Sordas; afecta cómo se vive y comunica la sexualidad' }
    ]
  },
  {
    id: 'vellosidad', title: 'Vellosidad corporal', open: false,
    chips: [
      { key: 'vello-corporal', label: 'Vellosidad corporal', type: 'single', default: 'no-especificar', textOnly: true,
        options: [
          { v: 'depilade', l: 'Depilade' },
          { v: 'parcial', l: 'Vellosidad parcial' },
          { v: 'visible', l: 'Vello corporal visible', d: 'Eje políticamente cargado: mujeres con vello facial/corporal, cuerpos racializados con vello más visible, etc.' },
          { v: 'no-especificar', l: 'Prefiero no especificar' }
        ]}
    ]
  },
  {
    id: 'otros', title: 'Otros marcadores corporales', open: false,
    chips: [
      { key: 'tatuajes', label: 'Tatuajes visibles', type: 'toggle', default: false, textOnly: true },
      { key: 'piercings', label: 'Piercings visibles', type: 'toggle', default: false, textOnly: true },
      { key: 'ostomia', label: 'Ostomía visible', type: 'toggle', default: false, textOnly: true, desc: 'Derivación quirúrgica que evacúa contenido intestinal o urinario al exterior, frecuentemente con bolsa visible' },
      { key: 'cicatrices', label: 'Otras cicatrices visibles', type: 'toggle', default: false, textOnly: true }
    ]
  },
  {
    id: 'cambio', title: 'Cuerpo en cambio', open: false,
    chips: [
      { key: 'en-cambio', label: 'Mi cuerpo está en cambio activo ahora', type: 'toggle', default: false, textOnly: true, desc: 'Transición de género, postparto, recuperación post-quirúrgica, postcáncer, peri/menopausia, climaterio masculino, etc. Aparecerá como flag de fluidez en tu snapshot.' }
    ]
  }
];

// ============= DIMENSIONS =============
const dimensions = [
  {
    id: 1, key: 'identidad',
    title: 'Identidad de género',
    desc: 'Quién soy en términos de género —más allá de lo que me asignaron al nacer—. Marca las que te identifiquen, en cualquier combinación.',
    fluidityNote: 'La identidad de género puede cambiar a lo largo de la vida. Marca cómo te sientes ahora; puedes volver a hacer este instrumento en otro momento.',
    options: [
      opt('mujer cis', 'Persona que se identifica como mujer y fue asignada como tal al nacer'),
      opt('hombre cis', 'Persona que se identifica como hombre y fue asignado como tal al nacer'),
      opt('mujer trans', 'Persona que se identifica como mujer pero fue asignada otra cosa al nacer', 'Tu identidad es válida tal como la nombras. La OMS sacó las identidades trans del listado de trastornos mentales en 2018 (CIE-11).'),
      opt('hombre trans', 'Persona que se identifica como hombre pero fue asignado otra cosa al nacer', 'Tu identidad es válida tal como la nombras. No requiere validación médica para serlo.'),
      opt('persona no binaria', 'Identidad fuera del binario hombre-mujer', 'Identidad legítima reconocida internacionalmente. El binario no es la única forma humana de existir.'),
      opt('género fluido', 'Identidad que cambia a lo largo del tiempo entre distintos puntos del espectro'),
      opt('agénero', 'Sin identidad de género; se vive sin pertenencia a categoría'),
      opt('bigénero', 'Identidad simultánea o alternada en dos géneros'),
      opt('demigirl', 'Identidad parcialmente femenina, no totalmente'),
      opt('demiboy', 'Identidad parcialmente masculina, no totalmente'),
      opt('neutrois', 'Identidad de género neutra, distinta de la ausencia (agénero)'),
      opt('genderqueer', 'Identidad que rechaza o trasciende las normas de género'),
      opt('two-spirit', 'Identidad sexogenérica de algunos pueblos originarios de Norteamérica; integra dimensiones espirituales, sociales y de género'),
      opt('muxe', 'Tercera categoría de género en la cultura zapoteca de Oaxaca, México'),
      opt('machi', 'Persona con rol espiritual y de género no normativo en la tradición mapuche'),
      opt('hijra (u otra identidad cultural del Sur Global)', 'Categoría sexogenérica del sur de Asia con tradición milenaria; espacio para otras identidades culturales propias'),
      opt('género expansivo', 'Uso mexicano y latinoamericano contemporáneo para identidades fuera del binario sin necesariamente identificarse con "no binarie"'),
      opt('género no conforme', 'No me siento conforme con ninguna categoría de género, sin necesariamente nombrarme con etiqueta nueva'),
      opt('disidente sexogenérica / cuir sin etiqueta', 'Rechazo deliberado de las categorías occidentales para nombrarme'),
      opt('joto / puto (reapropiado)', 'Términos peyorativos hacia hombres con sexualidad disidente, reapropiados políticamente en activismo mexicano contemporáneo', 'La reapropiación es acto político de quien la elige; no obligatoria.'),
      opt('marimacha (reapropiado)', 'Término peyorativo hacia mujeres masculinas o lesbianas, reapropiado políticamente en activismo latinoamericano contemporáneo', 'La reapropiación es acto político de quien la elige; no obligatoria.'),
      opt('tortillera (reapropiado)', 'Término peyorativo hacia mujeres lesbianas, reapropiado políticamente en activismo latinoamericano contemporáneo', 'La reapropiación es acto político de quien la elige; no obligatoria.'),
      opt('cuestionante / explorando', 'En proceso de identificarse, sin nombre fijo todavía', 'El no saber aún es estado válido. La identidad puede tomar tiempo.')
    ],
    temporal: true, intensity: false, allowOther: true, notes: true
  },
  {
    id: 2, key: 'corporalidad',
    title: 'Sexo asignado y corporalidad sexual',
    desc: 'Tu corporalidad sexual: lo que te asignaron al nacer, lo que tu cuerpo es ahora, las trayectorias hormonales o quirúrgicas. Toda esta información es privada y queda solo en este instrumento.',
    fluidityNote: 'La corporalidad sexual es una de las dimensiones que más cambia con el tiempo en personas trans, intersex y post-quirúrgicas.',
    options: [
      opt('asignade femenina al nacer (AFAB)', 'Siglas en inglés: Assigned Female At Birth'),
      opt('asignade masculino al nacer (AMAB)', 'Siglas en inglés: Assigned Male At Birth'),
      opt('asignade intersex al nacer', 'Variación biológica reconocida al nacer'),
      opt('configuración íntima: vulva', 'Anatomía vulvar como configuración íntima actual'),
      opt('configuración íntima: pene', 'Anatomía con pene como configuración íntima actual'),
      opt('configuración íntima: variación intersex', 'Anatomía con variación intersex; existen al menos 40 variantes documentadas', 'Variación natural, no patología. Las cirugías "normalizadoras" en infancia sin consentimiento son violación de DD.HH. según ONU.'),
      opt('configuración íntima: combinación / post-quirúrgica', 'Configuración modificada quirúrgicamente o combinada', 'Tu corporalidad post-quirúrgica es completa, legítima, suficiente.'),
      opt('sin hormonización', 'Sin uso de hormonas exógenas'),
      opt('hormonización feminizante', 'Estrógenos y/o antiandrógenos'),
      opt('hormonización masculinizante', 'Testosterona'),
      opt('bloqueadores hormonales', 'Pausa de la pubertad'),
      opt('cirugía top realizada', 'Masculinización o feminización torácica'),
      opt('cirugía bottom realizada', 'Cirugías genitales de afirmación'),
      opt('otras cirugías de afirmación', 'Por ejemplo facial, depilación láser permanente, etc.'),
      opt('prefiero no especificar', 'Respuesta legítima en cualquier ítem')
    ],
    temporal: false, intensity: false, allowOther: true, notes: true
  },
  {
    id: 3, key: 'atraccion',
    title: 'Atracción',
    desc: 'Hacia dónde se dirige tu deseo. Tres dimensiones que pueden o no coincidir entre sí: atracción sexual, romántica y estética.',
    fluidityNote: 'La atracción es de las dimensiones más fluidas. Pueden cambiar el objeto, la intensidad y los tipos a lo largo de la vida.',
    subSections: [
      { title: 'Atracción sexual', desc: 'Hacia quiénes sientes deseo erótico-sexual.', key: 'sexual',
        options: [
          opt('heterosexual', 'Atracción primaria hacia personas del género distinto en el binario'),
          opt('lesbiana', 'Mujer atraída por mujeres'),
          opt('gay', 'Hombre atraído por hombres; también usado más ampliamente para diversidad sexual masculina y femenina'),
          opt('bisexual', 'Atracción hacia más de un género, no necesariamente con la misma intensidad ni al mismo tiempo', 'Identidad estable, no fase ni transición a otra cosa. La bifobia desde dentro y fuera del movimiento LGBT es real y se desmonta.'),
          opt('pansexual', 'Atracción independientemente del género de la persona', 'Identidad legítima reconocida por la sexología contemporánea.'),
          opt('omnisexual', 'Atracción hacia todos los géneros, con preferencias variables'),
          opt('polisexual', 'Atracción hacia múltiples géneros pero no necesariamente todos'),
          opt('asexual', 'Sin o muy poca atracción sexual; espectro amplio', 'Identidad legítima reconocida por la sexología contemporánea. NO es "falta de deseo" ni problema clínico que tratar.'),
          opt('gris-asexual', 'Entre asexualidad y sexualidad; atracción rara o de baja intensidad', 'Identidad espectral legítima dentro del paraguas asexual.'),
          opt('demisexual', 'Atracción solo después de un vínculo emocional profundo', 'Patrón identitario válido, no inseguridad ni "falta de soltura".'),
          opt('fraysexual', 'Atracción intensa al inicio que se desvanece con la cercanía emocional'),
          opt('reciprosexual', 'Atracción solo cuando hay reciprocidad confirmada'),
          opt('skoliosexual', 'Atracción específica hacia personas no binarias o trans'),
          opt('cuestionante / explorando', 'En proceso, sin nombre fijo')
        ]},
      { title: 'Atracción romántica', desc: 'Hacia quiénes sientes deseo romántico —puede ser igual o distinto de la sexual—.', key: 'romantica',
        options: [
          opt('heterorromántica', 'Atracción romántica hacia personas del género distinto'),
          opt('homorromántica', 'Atracción romántica hacia personas del mismo género'),
          opt('birromántica', 'Atracción romántica hacia más de un género'),
          opt('panromántica', 'Atracción romántica independientemente del género'),
          opt('arromántica', 'Sin o muy poca atracción romántica; espectro', 'Identidad legítima. NO es frialdad emocional ni incapacidad de amar; es otro modo de vincularse.'),
          opt('demirromántica', 'Atracción romántica solo después de vínculo emocional profundo', 'Patrón identitario válido dentro del espectro romántico.'),
          opt('cuestionante / explorando', 'En proceso, sin nombre fijo')
        ]},
      { title: 'Atracción estética', desc: 'Hacia quiénes sientes admiración estética sin necesariamente desear sexual o románticamente.', key: 'estetica',
        options: [
          opt('hacia mujeres', ''),
          opt('hacia hombres', ''),
          opt('hacia personas no binarias', ''),
          opt('hacia toda la diversidad humana', 'Apreciación estética amplia, sin orientación específica'),
          opt('no aplica para mí', 'No experimento atracción estética claramente diferenciada')
        ]}
    ],
    temporal: true, intensity: true, allowOther: true, notes: true
  },
  {
    id: 4, key: 'practica',
    title: 'Práctica sexual',
    desc: 'Qué haces. Organizado en cinco familias —desde lo autoerótico hasta lo más allá del orgasmo— deliberadamente descentrando la penetración como organizador de la sexualidad.',
    fluidityNote: 'La sexología feminista lleva décadas desmontando el coitocentrismo. Anne Koedt (1970), Shere Hite, Audre Lorde, Betty Dodson, Esther Perel, Coral Herrera Gómez y Emily Nagoski han propuesto modelos de placer no centrados en la penetración. Esta sección recoge esa tradición.',
    subSections: [
      {
        title: 'A · Prácticas autoeróticas',
        desc: 'Lo que hago con mi cuerpo, en soledad. Betty Dodson llamó a la masturbación "el corazón del feminismo sexual": fundamento de autoconocimiento y autonomía erótica.',
        key: 'autoerotica',
        options: [
          opt('masturbación / autoerotismo', 'Estimulación de los propios genitales o cuerpo con fines de placer, exploración o autoconocimiento'),
          opt('fantasías sexuales', 'Construcciones mentales eróticas voluntarias; el espacio simbólico libre del deseo'),
          opt('sueños eróticos', 'Manifestaciones eróticas durante el sueño REM, involuntarias'),
          opt('auto-tantra / respiración consciente solo', 'Prácticas de respiración y energía erótica en solitario'),
          opt('auto-mirada erótica', 'Reconocimiento del propio cuerpo en clave erótica frente al espejo (Annie Sprinkle, Betty Dodson)')
        ]
      },
      {
        title: 'B · Cuerpo entero (no genitalizadas)',
        desc: 'Prácticas eróticas que no se centran en los genitales. Reivindican la piel y el cuerpo entero como órganos eróticos —corrigen el coitocentrismo patriarcal—.',
        key: 'cuerpo-entero',
        options: [
          opt('caricia erótica', 'Contacto cutáneo con intención sensual sin necesariamente derivar en genitalidad'),
          opt('beso erótico', 'Contacto labial/lingual con intención erótica, distinto del beso afectivo'),
          opt('abrazo erótico prolongado', 'Contacto envolvente sostenido sin objetivo coital'),
          opt('mirada sostenida (eye-gazing)', 'Práctica de mirada continua a otra persona como acto erótico —raíces tántricas, propuesta contemporánea de Esther Perel y otras—'),
          opt('contacto piel con piel sin objetivo orgásmico', 'Práctica desgenitalizada con valor erótico en sí mismo'),
          opt('respiración compartida', 'Sincronización respiratoria como práctica erótica'),
          opt('voz y sonido erótico', 'Gemidos, palabras, susurros, lectura erótica en voz alta'),
          opt('slow sex / sexo lento e intencional', 'Práctica desacelerada con foco en presencia (Diana Richardson, Esther Perel)'),
          opt('sexualidad de presencia', 'Estar erótico sin "hacer" sexualidad —cualidad atencional, no práctica específica—'),
          opt('masaje erótico', 'Tocar a la otra persona con intención sensual sin necesariamente buscar orgasmo')
        ]
      },
      {
        title: 'C · Estimulación específica (no penetrativa)',
        desc: 'Estimulación de zonas erógenas específicas sin penetración. Anne Koedt en "El mito del orgasmo vaginal" (1970) demostró que el placer femenino es primariamente clitoriano, no penetrativo.',
        key: 'estimulacion-especifica',
        options: [
          opt('estimulación clitoriana específica', 'El clítoris tiene 8000 terminaciones nerviosas (más del doble que el pene); órgano del placer en personas con vulva'),
          opt('estimulación prostática', 'La próstata es altamente erógena; estimulación externa o interna'),
          opt('estimulación de pezones / pecho', 'Zona erógena en cualquier cuerpo, frecuentemente subexplorada'),
          opt('cunnilingus', 'Sexo oral receptivo en vulva'),
          opt('felación', 'Sexo oral receptivo en pene'),
          opt('anilingus', 'Sexo oral receptivo en ano'),
          opt('estimulación anal externa', 'Sin penetración'),
          opt('frotamiento corporal mutuo', 'Incluye tribadismo (entre vulvas) y frottage consensuado entre cuerpos'),
          opt('coito intercrural', 'Estimulación entre los muslos cerrados de la pareja, sin penetración')
        ]
      },
      {
        title: 'D · Penetración',
        desc: 'Cuando la penetración es parte del repertorio. Una de las prácticas posibles, no THE práctica.',
        key: 'penetracion',
        options: [
          opt('penetración vaginal receptiva (bottom)', 'Recibir penetración vaginal. "Bottom" es vocabulario queer alternativo no anatómicamente cargado.'),
          opt('penetración vaginal insertiva (top)', 'Penetrar la vagina de otra persona. "Top" es vocabulario queer alternativo.'),
          opt('penetración anal receptiva (bottom)', 'Recibir penetración anal'),
          opt('penetración anal insertiva (top)', 'Penetrar el ano de otra persona'),
          opt('vers / alterno', 'Hago top y bottom según la situación, la pareja o el momento. Vocabulario queer que escapa al rol fijo.'),
          opt('switch (en dinámicas de poder)', 'Alterno entre dominación y sumisión consensuadas; vocabulario kink/BDSM.'),
          opt('penetración digital', 'Con dedos'),
          opt('penetración con juguete', 'Con dildo, vibrador, plug, arnés, etc.')
        ]
      },
      {
        title: 'E · Más allá del orgasmo',
        desc: 'Prácticas que problematizan el orgasmo como meta única de la sexualidad. Desplazan el modelo de excitación-meseta-orgasmo (Masters & Johnson, 1966) hacia experiencias más amplias.',
        key: 'mas-alla',
        options: [
          opt('edging / detener-retomar', 'Postergar el orgasmo intencionalmente para amplificar la experiencia'),
          opt('sexualidad sin orgasmo como meta', 'Práctica que no busca el clímax como objetivo', 'Práctica legítima reconocida; el orgasmo no es la meta única de la sexualidad.'),
          opt('orgasmos múltiples', 'Sucesivos en una misma sesión'),
          opt('orgasmo expandido / corporal completo', 'Propuesta tántrica contemporánea: orgasmo no localizado genitalmente'),
          opt('tantra de pareja', 'Sexualidad consciente con base en tradiciones tántricas y reapropiaciones contemporáneas'),
          opt('karezza', 'Sexualidad coital sin eyaculación ni clímax (Alice Bunker Stockham, 1896 —tradición sexológica feminista temprana—)')
        ]
      }
    ],
    temporal: true, intensity: true, allowOther: true, notes: true
  },
  {
    id: 5, key: 'vinculo',
    title: 'Estructura vincular',
    desc: 'Cómo organizas —o quisieras organizar— tus relaciones eróticas y afectivas.',
    fluidityNote: 'Las estructuras vinculares cambian con la vida. Lo monogamo y lo no-monogamo son configuraciones, no esencias (Brigitte Vasallo, Coral Herrera).',
    options: [
      opt('monogamia', 'Exclusividad erótica y romántica con una sola persona a la vez'),
      opt('monogamia serial', 'Exclusividad con una persona a la vez, en sucesión a lo largo de la vida'),
      opt('soltería elegida', 'Vivir sin pareja como elección política o personal sostenida', 'Proyecto político-personal sostenido, no carencia. La soltería es una configuración vincular legítima.'),
      opt('pareja abierta', 'Pareja primaria con apertura erótica explícitamente acordada'),
      opt('poliamor jerárquico', 'Múltiples vínculos con jerarquía explícita —vínculo primario, secundario, etc.—', 'Configuración legítima cuando es honesta y consensuada por todes.'),
      opt('poliamor no jerárquico', 'Múltiples vínculos sin jerarquía explícita; cada vínculo se valora en su propia lógica', 'Configuración legítima reconocida por la sexología afirmativa contemporánea.'),
      opt('anarquía relacional', 'Rechazo a categorías relacionales fijas; cada vínculo se define en sus propios términos sin importar si encaja en "pareja"/"amistad"/"familia"', 'Configuración legítima reconocida; rechaza la jerarquía amor romántico > amistad > otros vínculos como construcción cultural.'),
      opt('swinging / intercambio', 'Parejas estables que consensúan intercambios eróticos con otras parejas'),
      opt('trío estable', 'Tres personas como unidad relacional sostenida (a veces llamado "trouple")'),
      opt('red vincular', 'Múltiples vínculos interconectados, donde las personas pueden conocerse entre sí'),
      opt('vínculos queer-platónicos', 'Vínculos profundos no sexuales/románticos que no encajan en "amistad" convencional'),
      opt('vínculos sin definir / fluidos', 'Sin etiqueta fija; el vínculo se va negociando'),
      opt('en exploración', 'Probando configuraciones, sin marca estable')
    ],
    temporal: true, intensity: false, allowOther: true, notes: true
  },
  {
    id: 6, key: 'variantes',
    title: 'Variantes consensuadas',
    desc: 'Qué amplía o singulariza tu repertorio erótico. Todas estas prácticas suponen consentimiento explícito entre adultes (principios SSC: Sano, Seguro y Consensuado, o RACK: Riesgo Asumido y Conscientemente Conocido).',
    fluidityNote: 'Las variantes pueden estar presentes en una etapa de la vida y no en otra. "Explorando" es respuesta legítima.',
    options: [
      opt('sin variantes específicas / vainilla', 'Sexualidad sin prácticas no convencionales; "vainilla" no es peyorativo, es descriptivo', 'Sin connotación negativa: tu sexualidad sin variantes específicas es plenamente legítima, completa y suficiente.'),
      opt('BDSM en general', 'Bondage, Disciplina, Dominación, Sumisión, Sadismo, Masoquismo —prácticas eróticas consensuadas con dinámicas de poder—', 'La OMS sacó las prácticas BDSM consensuadas del listado de trastornos mentales en 2018 (CIE-11). Coreografía erótica del poder, no violencia.'),
      opt('bondage', 'Uso erótico de ataduras (cuerda, cuero, cinta, etc.)'),
      opt('disciplina', 'Dinámicas de orden, reglas y obediencia consensuadas'),
      opt('dominación', 'Rol que toma el control en la dinámica de poder consensuada'),
      opt('sumisión', 'Rol que cede el control en la dinámica de poder consensuada'),
      opt('sadismo erótico (consensuado)', 'Placer al dar intensidad física consensuada'),
      opt('masoquismo erótico (consensuado)', 'Placer al recibir intensidad física consensuada'),
      opt('fetichismo (objetos, materiales, partes corporales)', 'Atracción intensa hacia objetos, materiales o partes corporales como elemento clave del deseo', 'Solo es problemático clínicamente si reemplaza por completo el vínculo erótico humano consensuado o causa malestar.'),
      opt('roleplay', 'Juego con roles, personajes o escenarios eróticos'),
      opt('edge play', 'Prácticas en el límite del riesgo consensuado (asfixia controlada, fuego, cuchillos, etc.) —requiere experiencia y formación—'),
      opt('petplay', 'Roleplay con dinámica humano/mascota entre adultes'),
      opt('ageplay (entre adultes)', 'Roleplay con dinámicas de edad ficticias entre personas adultas —siempre adultes—'),
      opt('voyeurismo consensuado', 'Placer al observar con consentimiento explícito de quien es observade —se diferencia tajantemente del voyeurismo no consensuado, que es delito—'),
      opt('exhibicionismo consensuado', 'Placer al ser observade con consentimiento de quien observa —distinto de la exhibición no consensuada en espacio público, que es violencia sexual—'),
      opt('urofilia / klismafilia / coprofilia (consensuadas)', 'Interés erótico en orina, enemas o heces respectivamente; entre adultes consintientes son kinks legítimos con consideraciones de higiene'),
      opt('explorando / curiosa-curioso', 'En proceso de descubrir qué resuena')
    ],
    temporal: true, intensity: true, allowOther: true, notes: true
  },
  {
    id: 7, key: 'mediaciones',
    title: 'Mediaciones y contextos',
    desc: 'Qué tecnologías, espacios o herramientas median tu sexualidad.',
    fluidityNote: 'Las mediaciones cambian con el acceso a tecnología, geografía y momento de vida. La sexualidad digital es legítima como cualquier otra.',
    options: [
      opt('sexo presencial', 'Encuentro físico con otra persona'),
      opt('cibersexo (videollamada, VR)', 'Encuentro erótico mediado por tecnología en tiempo real'),
      opt('sexting', 'Intercambio digital consensuado de mensajes, imágenes o videos eróticos pactados (la difusión sin consentimiento es violencia digital, NO sexting)'),
      opt('juguetes eróticos', 'Vibradores, dildos, plugs, anillos, succionadores de aire, arneses, etc.'),
      opt('contenido erótico (literatura, audio, visual)', 'Pornografía, literatura erótica, audio-erotismo, etc.'),
      opt('clubes / espacios eróticos', 'Lugares físicos específicos: clubs swinger, dungeons BDSM, fiestas eróticas privadas'),
      opt('tantrismo / sexualidad consciente', 'Tradición milenaria con reapropiaciones contemporáneas que privilegian presencia y energía sobre orgasmo'),
      opt('trabajo sexual (como cliente)', 'Pago por servicios eróticos consensuados'),
      opt('trabajo sexual (como trabajadore)', 'Ofrecer servicios eróticos como actividad económica'),
      opt('cam work / contenido erótico en vivo', 'Trabajo sexual digital sincrónico —videollamadas eróticas pagadas, transmisiones en plataformas específicas—'),
      opt('contenido erótico autoproducido (OnlyFans, plataformas similares)', 'Trabajo sexual digital asincrónico —fotografías y videos en plataformas de suscripción—'),
      opt('sugar dating / arreglos económico-afectivos', 'Vínculos con componente económico explícito, distintos del trabajo sexual transaccional'),
      opt('apps de citas y encuentros (Tinder, Grindr, Hinge, Feeld, etc.)', 'Mediación tecnológica para encontrar vínculos eróticos / románticos'),
      opt('comunidades en línea / foros eróticos', 'Espacios digitales de socialización erótica no necesariamente comerciales'),
      opt('sexualidad mediada por sustancias', 'En marco consciente; "chemsex" cuando aplica —requiere atención específica de reducción de daños—'),
      opt('ninguna mediación particular', 'Sexualidad sin tecnologías ni herramientas específicas')
    ],
    temporal: true, intensity: true, allowOther: true, notes: true
  },
  {
    id: 8, key: 'salud-reproductiva',
    title: 'Salud sexual y reproductiva',
    desc: 'Tu trayectoria reproductiva, anticonceptiva y de atención clínica. Eje feminista fundamental que la sexología clásica suele esquivar. Toda esta información es privada.',
    fluidityNote: 'La salud sexual y reproductiva cambia con etapas de vida, accesos materiales y decisiones personales. Marca lo que aplique ahora; "prefiero no especificar" es respuesta legítima en cualquier ítem.',
    subSections: [
      { title: 'A · Anticoncepción y planificación', desc: 'Métodos que usas o has usado. La elección anticonceptiva es derecho reproductivo.', key: 'anticoncepcion',
        options: [
          opt('anticoncepción hormonal oral (pastilla)', 'Estrógeno + progestina o solo progestina'),
          opt('anticoncepción hormonal inyectable', 'Mensual o trimestral'),
          opt('DIU hormonal', 'Sistema intrauterino con liberación de progestina'),
          opt('DIU de cobre', 'Sin hormonas; libre de efectos hormonales'),
          opt('implante subdérmico', 'Bajo la piel del brazo, 3-5 años'),
          opt('parche o anillo vaginal', 'Hormonales tópicos'),
          opt('métodos de barrera (condón externo / interno)', 'Único método que protege también de ITS'),
          opt('métodos quirúrgicos (vasectomía, ligadura tubaria)', 'Permanentes; decisión informada'),
          opt('métodos naturales (sintotérmico, ritmo, MELA)', 'Basados en observación corporal'),
          opt('PrEP (profilaxis pre-exposición VIH)', 'Medicación preventiva'),
          opt('PEP (profilaxis post-exposición VIH)', 'Medicación de emergencia'),
          opt('anticoncepción de emergencia', 'Pastilla del día siguiente'),
          opt('no requiero anticoncepción', 'Por configuración corporal, orientación, etapa o elección'),
          opt('en proceso de elegir / cambiar método', ''),
          opt('sin acceso material a anticoncepción', 'Geografía, costo, contexto familiar'),
          opt('prefiero no especificar', '')
        ]},
      { title: 'B · Trayectoria reproductiva', desc: 'Tu historia con embarazos buscados, no buscados, decisiones reproductivas.', key: 'reproductiva', warning: 'Esta sub-sección incluye opciones sobre aborto y pérdidas gestacionales. Si en este momento no quieres entrar al tema, puedes saltarla y volver cuando lo desees.',
        options: [
          opt('sin embarazos / sin búsqueda', ''),
          opt('embarazo(s) buscado(s)', ''),
          opt('embarazo(s) no buscado(s)', ''),
          opt('embarazo(s) en proceso actualmente', ''),
          opt('aborto(s)', 'Tu decisión sobre tu cuerpo es derecho. El aborto es atención de salud.', 'Tu decisión es válida. El aborto es derecho humano. La sentencia de la SCJN (2021, 2023) despenaliza el aborto en México.'),
          opt('pérdida(s) gestacional(es) / aborto espontáneo', 'Espacio para nombrar pérdidas que la cultura silencia'),
          opt('maternidad / paternidad / parentalidad activa', ''),
          opt('decisión consciente de no maternar / no paternar', '', 'Decisión legítima reconocida políticamente. La maternidad/paternidad NO es destino.'),
          opt('persona gestante actualmente', 'O pareja/persona cercana en gestación'),
          opt('adopción / parentalidad social', ''),
          opt('proceso de fertilización asistida', 'FIV, inseminación, etc.'),
          opt('infertilidad / dificultad para concebir', '', 'La infertilidad es experiencia clínica frecuente, no fracaso personal.'),
          opt('prefiero no especificar', '')
        ]},
      { title: 'C · Climaterio y cambios hormonales', desc: 'Etapas hormonales que afectan deseo, lubricación, respuesta sexual.', key: 'climaterio',
        options: [
          opt('pre-climaterio (sin cambios reproductivos relevantes)', ''),
          opt('peri-menopausia / climaterio activo', 'Cambios graduales hormonales 40-55'),
          opt('post-menopausia', 'Ciclo cesado por más de 12 meses'),
          opt('andropausia / climaterio masculino', 'Descenso de testosterona en hombres adultos'),
          opt('cambios hormonales por hormonización trans', '', 'Etapa de cambio corporal y de respuesta sexual; legítima.'),
          opt('cambios hormonales por medicación (psicofármacos, oncológicos, etc.)', 'Frecuentemente afectan deseo y respuesta'),
          opt('post-parto / lactancia (cambios hormonales)', ''),
          opt('terapia de reemplazo hormonal en uso', ''),
          opt('sin cambios reproductivos relevantes ahora', '')
        ]},
      { title: 'D · Atención sexual y reproductiva', desc: 'Tu acceso y vínculo con servicios de salud sexual y reproductiva.', key: 'atencion',
        options: [
          opt('atención ginecológica regular', ''),
          opt('atención urológica regular', ''),
          opt('atención sexológica con especialista', ''),
          opt('pruebas regulares de ITS', 'Recomendable cada 6-12 meses según factores'),
          opt('vacunación VPH al día', ''),
          opt('ITS diagnosticada (en tratamiento o controlada)', '', 'Una ITS no te define. Hay tratamiento, hay control, hay sexualidad plena con ITS.'),
          opt('VIH (con o sin TAR)', '', 'Persona con VIH en tratamiento es indetectable = intransmisible (U=U). Tu sexualidad es plenamente posible.'),
          opt('disfunciones sexuales en tratamiento', 'Vaginismo, anorgasmia, disfunción eréctil, dolor, etc.'),
          opt('endometriosis / SOP / otra condición ginecológica', '', 'Condiciones reales y prevalentes; tu experiencia de dolor o cambio es válida.'),
          opt('sin atención clínica regular en este momento', ''),
          opt('acceso limitado a atención sexual / reproductiva', 'Geografía, recursos, prejuicio del personal de salud')
        ]}
    ],
    temporal: false, intensity: false, allowOther: true, notes: true
  },
  {
    id: 9, key: 'placer',
    title: 'Placer y satisfacción',
    desc: 'Cómo vives —subjetivamente— tu sexualidad ahora. El placer es derecho, no premio. La sexología feminista (Anne Koedt 1970, Audre Lorde, Betty Dodson, Emily Nagoski) ha insistido: mapear el placer es acto político.',
    fluidityNote: 'El placer fluctúa con la vida, los cuerpos, las parejas, los momentos. No hay nivel "correcto" de satisfacción. Marca lo que sea verdad para vos hoy.',
    subSections: [
      { title: 'A · Satisfacción global con mi sexualidad', desc: 'Cómo me siento en general con mi vida sexual actual.', key: 'satisfaccion',
        options: [
          opt('mi sexualidad actual me satisface profundamente', ''),
          opt('mi sexualidad me satisface a veces sí, a veces no', '', 'La satisfacción intermitente es la experiencia más frecuente, no excepción.'),
          opt('mi sexualidad no me satisface ahora', '', 'Reconocer la insatisfacción es primer paso del cambio. No te define.'),
          opt('estoy reconstruyendo mi sexualidad', '', 'Reconstruir es trabajo legítimo —post-violencia, post-relación dañina, post-trauma, post-cambio corporal—.'),
          opt('mi sexualidad no es prioridad para mí ahora', '', 'Decisión válida. La sexualidad NO tiene que ser central en todo momento de la vida.'),
          opt('no tengo sexualidad activa por elección', ''),
          opt('no tengo sexualidad activa por contexto', 'Sin pareja, sin tiempo, sin energía, sin acceso'),
          opt('mi sexualidad está atravesada por duelo en este momento', 'Por pérdida de pareja, por pérdida del cuerpo previo a un cambio, por pérdida de comunidad, por pérdida de identidad anterior', 'El duelo afecta la sexualidad de modos profundos y poco visibilizados. Tu experiencia es legítima.'),
          opt('mi sexualidad está atravesada por una etapa intensa de cambio (transición, postparto, recuperación)', '', 'Periodo de transición = sexualidad en transición. No tiene que ser estable para ser válida.')
        ]},
      { title: 'B · Orgasmo y respuesta corporal', desc: 'Cómo se manifiesta —o no— el orgasmo en tu cuerpo.', key: 'orgasmo',
        options: [
          opt('tengo orgasmos cuando los busco', ''),
          opt('mis orgasmos son irregulares / vienen y van', ''),
          opt('tengo dificultad para llegar al orgasmo (anorgasmia)', '', 'Experiencia frecuente y abordable. NO es fallo personal; es área clínica con tratamiento.'),
          opt('soy multiorgásmica/o/e', ''),
          opt('no busco el orgasmo como meta principal', '', 'Postura legítima. El orgasmo no es meta única de la sexualidad.'),
          opt('no experimento orgasmos hasta ahora', ''),
          opt('estoy explorando qué es orgasmo para mí', ''),
          opt('tengo orgasmos no localizados (corporales expandidos)', 'Tradición tántrica contemporánea'),
          opt('mi orgasmo cambió por trayectoria trans / hormonización', 'Cuerpo en cambio = orgasmo en cambio'),
          opt('mi orgasmo cambió por cirugía / parto / menopausia / medicación', '')
        ]},
      { title: 'C · Mi relación con el placer', desc: 'Cómo me vinculo emocional y espiritualmente con la posibilidad del placer.', key: 'relacion-placer',
        options: [
          opt('el placer es central en mi vida', '', 'Posición política; Audre Lorde llamó a esto "lo erótico como fuente de poder".'),
          opt('el placer es importante pero no central', ''),
          opt('hay culpa con el placer (religiosa, familiar, otra)', '', 'La culpa con el placer es construcción cultural —especialmente en contextos católicos—. Es trabajable, no destino.'),
          opt('disfruto del placer sin culpa', ''),
          opt('el placer me da miedo / ansiedad', '', 'Trabajable, frecuentemente vinculado a historias de control corporal o violencia.'),
          opt('estoy aprendiendo a recibir placer', '', 'Recibir placer es habilidad, no don. Se aprende.'),
          opt('estoy aprendiendo a darme placer', '', 'Auto-placer es práctica feminista (Betty Dodson). Aprenderlo es derecho.'),
          opt('estoy reconstruyendo mi capacidad de placer', 'Post-trauma, post-violencia, post-relación dañina, post-cuerpo en cambio', 'Reconstruir es acto de resistencia y de regreso a sí misme.')
        ]},
      { title: 'D · Deseo / libido sentida', desc: 'Cómo experimentas tu deseo sexual ahora.', key: 'deseo',
        options: [
          opt('mi deseo sexual es alto', ''),
          opt('mi deseo sexual es promedio', ''),
          opt('mi deseo sexual es bajo', '', 'Deseo bajo NO es disfunción ni fallo. Es UN dato entre muchos.'),
          opt('mi deseo fluctúa mucho con el ciclo / contexto', 'Frecuente y legítimo'),
          opt('mi deseo es responsivo (aparece con estímulo, no espontáneo)', 'Modelo de Emily Nagoski; legítimo y frecuente especialmente en mujeres y disidencias.', 'No es problema —es OTRO modelo de deseo igualmente válido.'),
          opt('mi deseo es espontáneo (aparece sin estímulo previo)', ''),
          opt('mi deseo cambió por hormonización / medicación / cirugía', ''),
          opt('mi deseo cambió por etapa de vida (climaterio, parentalidad, duelo, etc.)', ''),
          opt('no experimento deseo sexual', 'Espectro asexual', 'Identidad legítima, NO disfunción.')
        ]},
      { title: 'E · Tipos de placer que me dan placer', desc: 'Qué dimensiones del placer activan tu deseo y disfrute. Más allá del orgasmo, el placer tiene texturas múltiples.', key: 'tipos-placer',
        options: [
          opt('placer sensorial táctil', 'Tacto, caricia, presión, temperatura, textura'),
          opt('placer sensorial olfativo', 'Olores corporales, perfumes, ambiente; eje frecuentemente subexplorado'),
          opt('placer sensorial auditivo', 'Música, voz, susurros, gemidos, palabras eróticas'),
          opt('placer sensorial visual', 'Mirada, contemplación, estética del encuentro'),
          opt('placer sensorial gustativo', 'Sabor, besos, comer en contexto erótico'),
          opt('placer emocional / vincular', 'El placer surge de la conexión profunda con la otra persona, no solo de la estimulación física'),
          opt('placer intelectual / sapiosexual', 'Conversación, ideas, juegos mentales como activadores eróticos'),
          opt('placer estético / contemplativo', 'Disfrutar la belleza del cuerpo del otre o del propio sin urgencia genital'),
          opt('placer kinético / del movimiento', 'Baile, ritmo, movimiento corporal como práctica erótica'),
          opt('placer espiritual / trascendente', 'La sexualidad como vivencia espiritual, ritual, sagrada'),
          opt('placer de la entrega / abandono', 'Soltar el control consciente como goce'),
          opt('placer del cuidado / sostener', 'El placer de cuidar al otre, de ser fuente de placer'),
          opt('placer multisensorial', 'Todas las anteriores en simultáneo, sin priorizar una')
        ]}
    ],
    temporal: true, intensity: false, allowOther: true, notes: true
  },
  {
    id: 10, key: 'comunicacion',
    title: 'Comunicación erótica',
    desc: 'Cómo conversas tu sexualidad con quien la compartes. Eje feminista clave: el consentimiento, el límite, el deseo, todos son comunicación.',
    fluidityNote: 'La comunicación erótica se aprende. Si te cuesta hoy, no es defecto: es habilidad en construcción. Si fluye, también puede madurar.',
    subSections: [
      { title: 'A · Comunicación de deseos', desc: 'Cómo nombras lo que querés.', key: 'deseos',
        options: [
          opt('hablo de deseos con facilidad', ''),
          opt('me cuesta hablar de deseos', '', 'Frecuente y trabajable. La inhibición no es defecto —es aprendizaje cultural que se desmonta.'),
          opt('hablo solo cuando me preguntan', ''),
          opt('no sé qué deseo todavía', '', 'Estado válido. La identidad sexual y los deseos pueden tomar tiempo.'),
          opt('estoy aprendiendo a hablar de deseos', ''),
          opt('hablo distinto según la persona / contexto', ''),
          opt('comunico mejor por escrito que en voz alta', 'Sexting, mensajes, cartas eróticas')
        ]},
      { title: 'B · Comunicación de límites', desc: 'Cómo nombras lo que NO quieres, o lo que querés bajo qué condiciones.', key: 'limites',
        options: [
          opt('pongo límites con claridad', ''),
          opt('me cuesta poner límites', '', 'Históricamente más cargado para mujeres y disidencias. Trabajable.'),
          opt('pongo límites pero con culpa', '', 'La culpa al poner límite es síntoma cultural, no falla personal.'),
          opt('estoy aprendiendo a poner límites', ''),
          opt('he tenido dificultad histórica para sostener mis límites', '', 'Frecuente en sobrevivientes de violencia y en personas con educación de complacer. Sostén comunitario y clínico ayuda.'),
          opt('mis límites cambian según la persona / vínculo', ''),
          opt('renegocio límites en distintas etapas de un mismo vínculo', '')
        ]},
      { title: 'C · Comunicación durante el encuentro erótico', desc: 'Cómo te comunicas en el momento mismo.', key: 'durante',
        options: [
          opt('hablo durante / pido lo que me gusta', ''),
          opt('soy más bien silenciose', ''),
          opt('comunico con sonido (gemidos, suspiros) más que con palabras', ''),
          opt('pregunto qué le gusta a la otra persona', ''),
          opt('reviso consentimiento durante el encuentro', '', 'Práctica afirmativa: el consentimiento se verifica continuamente, no se firma una vez.'),
          opt('me cuesta interrumpir si algo no me gusta', '', 'Frecuente, especialmente en relaciones desiguales. Trabajable.'),
          opt('uso palabra de seguridad en prácticas que la requieren', 'Especialmente en BDSM y prácticas de poder consensuadas')
        ]},
      { title: 'D · Negociación previa de consentimiento', desc: 'Cómo se acuerda lo que va a pasar antes de que pase.', key: 'consentimiento',
        options: [
          opt('negocio explícitamente antes (qué sí, qué no, qué tal vez)', '', 'Estándar afirmativo de "consentimiento entusiasta y explícito" (Carol Queen, Tristan Taormino).'),
          opt('confío en lectura no verbal con esta pareja', ''),
          opt('en BDSM / kink: pre-negociación detallada', ''),
          opt('en cibersexo / sexting: acuerdos sobre privacidad de imágenes', ''),
          opt('estoy aprendiendo a negociar consentimiento', ''),
          opt('me cuesta pedir lo específico (preservativo, posiciones, ritmos)', ''),
          opt('en mis vínculos hay acuerdos abiertos / poliamor con reglas claras', '')
        ]},
      { title: 'E · Conversación posterior y aftercare', desc: 'Cómo se cuida el después del encuentro erótico.', key: 'aftercare',
        options: [
          opt('hablamos después del sexo (cómo estuvo, qué nos gustó)', ''),
          opt('no hablamos pero quisiéramos', ''),
          opt('no hablamos y está bien para mí', ''),
          opt('hago aftercare con mi(s) pareja(s)', 'Cuidado físico y emocional post-encuentro'),
          opt('recibo aftercare con mi(s) pareja(s)', ''),
          opt('en BDSM: aftercare estructurado y nombrado', '', 'Práctica ética central del BDSM; corrige el desequilibrio de la escena.'),
          opt('en encuentros casuales: cierre breve y respetuoso', ''),
          opt('estoy aprendiendo qué necesito en el después', '')
        ]}
    ],
    temporal: true, intensity: false, allowOther: true, notes: true
  },
  {
    id: 11, key: 'contexto',
    title: 'Contexto vital e interseccional',
    desc: 'Las dimensiones que atraviesan a todas las anteriores. Tu sexualidad no flota en el vacío: la habitas en una etapa de vida, en una geografía, con una historia, con vínculos, con cuerpo y mente situados.',
    fluidityNote: 'Marca lo que aplique en este momento. Cada quien decide qué profundidad de información ofrecer; "prefiero no especificar" es respuesta legítima en cualquier ítem.',
    subSections: [
      { title: 'A · Etapa de vida', desc: 'En qué momento del ciclo vital habitas tu sexualidad ahora.', key: 'etapa',
        options: [
          opt('adolescencia (16-19)', 'Sexualidad en construcción intensa; atención especial a derechos sexuales y reproductivos en esta etapa'),
          opt('adultez joven (20-30s)', 'Frecuentemente etapa de mayor exploración'),
          opt('adultez media (30-50s)', 'Frecuentemente etapa de mayor estabilización (o no)'),
          opt('mediana edad / climaterio (40-55)', 'Peri-menopausia, andropausia: cambios hormonales que afectan deseo y respuesta sexual'),
          opt('adultez mayor (55-70s)', 'La sexualidad de personas mayores existe y es legítima'),
          opt('vejez (70+)', 'La sexualidad en vejez existe; el ageísmo erótico la borra del mapa cultural (Lynn Segal)')
        ]},
      { title: 'B · Estado vincular actual', desc: 'Cómo estás situade vincularmente en este momento.', key: 'vincular-actual',
        options: [
          opt('soltere por elección', 'La soltería elegida es un proyecto político-personal, no carencia'),
          opt('soltere por contexto', 'Sin pareja por circunstancias actuales, no necesariamente por elección'),
          opt('en pareja estable', 'Una pareja primaria sostenida'),
          opt('en relación poliamorosa', 'Múltiples vínculos consensuados activos'),
          opt('en proceso de separación / ruptura', 'Etapa de transición vincular'),
          opt('en duelo (pareja fallecida)', 'El duelo afecta profundamente la vida sexual'),
          opt('en exploración / vínculos no definidos', 'Sin etiqueta fija para los vínculos actuales')
        ]},
      { title: 'C · Parentalidad y cuidados', desc: 'La parentalidad y el cuidado de personas dependientes reorganizan la vida sexual.', key: 'parentalidad',
        options: [
          opt('sin hijes', ''),
          opt('con hijes pequeñes (0-12)', 'Etapa de menos tiempo y energía corporal disponibles'),
          opt('con hijes adolescentes', ''),
          opt('con hijes adultes', 'Frecuentemente etapa de re-encuentro con la propia sexualidad ("nido vacío")'),
          opt('persona cuidadora principal de otra persona dependiente', 'Adulta mayor, persona enferma, persona con discapacidad'),
          opt('vida en arreglo multigeneracional', 'Conviviencia con familia extendida que afecta la privacidad sexual')
        ]},
      { title: 'D · Salud y neurodivergencia', desc: 'Esta sub-sección recoge información sobre salud que afecta la vida sexual. Es opcional. Toda esta información es privada.', warning: 'Aviso: esta sub-sección incluye opción sobre violencia sexual. Si en este momento no quieres entrar al tema, puedes saltarla y volver cuando lo desees —no hay obligación de marcar nada—.', key: 'salud',
        options: [
          opt('cuerpo neurodivergente', 'Autismo, TDAH, otras neurodivergencias; afectan cómo se vive el contacto, los estímulos, los vínculos'),
          opt('dolor crónico', 'El dolor crónico requiere adaptaciones específicas en la vida sexual'),
          opt('fatiga crónica', ''),
          opt('salud mental que impacta vida sexual', 'Depresión, ansiedad, trastornos del estado de ánimo, otras condiciones'),
          opt('disfunciones sexuales en tratamiento o por trabajar', 'Vaginismo, anorgasmia, disfunción eréctil, dolor sexual, etc.'),
          opt('sobreviviente de violencia sexual', 'Tu corporalidad sexual post-violencia es legítima. Si esta opción te despierta angustia, puedes saltarla y trabajar este aspecto con acompañamiento profesional.', 'Sobrevivir es acto de resistencia. Tu sexualidad post-violencia te pertenece. No te debes nada que no quieras dar.'),
          opt('estoy en proceso de reparar daño sexual que he ejercido / del que estoy reflexionando', 'Sub-categoría delicada. Reconocer el daño ejercido es primer paso de reparación; este instrumento NO sustituye acompañamiento clínico especializado. Si marcas esta opción, el principio fundamental es: la responsabilización es trabajo cuidado, no auto-castigo.', 'Reconocer es comenzar a reparar. Este reconocimiento, hecho con honestidad, requiere acompañamiento profesional especializado —no es trabajo a hacer en soledad—. Te invitamos a buscar terapia con perspectiva de género y, si aplica, programas de masculinidades responsabilizantes.'),
          opt('cuerpo en proceso oncológico o post-oncológico', 'El cáncer y sus tratamientos afectan profundamente la vida sexual'),
          opt('otra condición de salud relevante', ''),
          opt('prefiero no especificar', '')
        ]},
      { title: 'E · Tradición espiritual / religiosa', desc: 'Las tradiciones espirituales y religiosas dan o niegan permisos eróticos; nombrar la propia ayuda a entender desde dónde se vive la sexualidad.', key: 'espiritual',
        options: [
          opt('católica practicante', ''),
          opt('católica en proceso de salida / ex-católica', 'La salida del catolicismo es trayectoria sexual relevante en contexto latinoamericano'),
          opt('evangélica / cristiana practicante', ''),
          opt('cristiana en proceso de salida', ''),
          opt('espiritualidad indígena / cosmovisión originaria', 'Cosmovisiones donde la sexualidad puede tener lugar sagrado distinto al cristiano'),
          opt('espiritualidad afrodescendiente (santería, candomblé, etc.)', ''),
          opt('judía', ''),
          opt('musulmana', ''),
          opt('budista', ''),
          opt('neo-paganismo / wicca', ''),
          opt('espiritualidad sincrética / personal', ''),
          opt('atea / agnóstica', ''),
          opt('espiritualidad queer / teología de la liberación', 'Tradiciones espirituales que afirman explícitamente la diversidad sexual y de género'),
          opt('en búsqueda', '')
        ]},
      { title: 'F · Idiomas de mi sexualidad', desc: 'La sexualidad se habita en lengua. Muchas personas queer, migrantes y bilingües tienen un idioma de su sexualidad distinto al materno.', key: 'idiomas',
        options: [
          opt('español (lengua materna)', ''),
          opt('español (lengua adquirida)', ''),
          opt('inglés', ''),
          opt('portugués', ''),
          opt('lengua indígena propia', 'Náhuatl, maya, zapoteco, otra; nombrarla es acto político'),
          opt('lengua de señas mexicana o equivalente', 'La sexualidad de personas Sordas se habita en lengua de señas, no es traducción del español'),
          opt('mi sexualidad sucede principalmente en una lengua distinta a mi materna', 'Frecuente en personas queer migradas o cuya identidad sexual encontró nombre en otra lengua'),
          opt('mi sexualidad sucede en varios idiomas', '')
        ]},
      { title: 'G · Acceso material y geográfico', desc: 'El territorio donde vives determina qué de tu sexualidad es habitable, accesible o seguro.', key: 'acceso',
        options: [
          opt('vivo en zona urbana grande', 'Mayor acceso a comunidad, recursos, anonimato'),
          opt('vivo en zona urbana media', ''),
          opt('vivo en zona rural', 'Menos acceso material a comunidad LGBTI+ y sexología afirmativa, no menos sexualidad'),
          opt('tengo acceso a comunidad LGBTI+ en mi entorno', ''),
          opt('tengo acceso a sexología / terapia afirmativa', ''),
          opt('tengo acceso a juguetes eróticos / espacios eróticos', ''),
          opt('mi acceso a estos recursos es limitado', ''),
          opt('vivo en contexto donde mi identidad o prácticas no son seguras', 'Contexto de hostilidad legal, religiosa, familiar o comunitaria')
        ]},
      { title: 'H · Migración y situación legal', desc: 'La migración reorganiza la sexualidad: nuevas comunidades, nuevas violencias, a veces el motivo mismo del desplazamiento.', key: 'migracion',
        options: [
          opt('nacida en este país, sin migración', ''),
          opt('migrada con documentos', ''),
          opt('migrada sin documentos', 'Situación de mayor vulnerabilidad; el acceso a derechos sexuales y reproductivos es desigual'),
          opt('refugiada / asilada', ''),
          opt('exiliada', ''),
          opt('retornada', ''),
          opt('persona racializada en este contexto', 'La racialización afecta cómo se vive y como se nombra la sexualidad'),
          opt('mi identidad sexual o de género ha sido razón de migración', 'Migración por persecución, búsqueda de libertad, acceso a transición o comunidad')
        ]},
      { title: 'I · Racialización', desc: 'Cómo te racializa el sistema social donde vives. La racialización afecta sin necesariamente haber migrado y atraviesa toda experiencia sexual.', key: 'racializacion',
        options: [
          opt('persona blanca (con privilegio racial)', 'Reconocer el privilegio racial es parte del trabajo antirracista, no acusación.'),
          opt('persona mestiza', 'Categoría compleja en contexto latinoamericano; mestizaje como ideología nacional ha invisibilizado lo indígena y lo afro'),
          opt('persona indígena', 'Pertenencia a pueblo originario; identidad sexual y de género frecuentemente atravesada por cosmovisiones propias'),
          opt('persona afrodescendiente / negra', 'Identidad racial-cultural con historias específicas de resistencia y reapropiación'),
          opt('persona asiática / asiática-descendiente', ''),
          opt('persona racializada de manera específica (otra)', 'Espacio para nombrarse fuera de las categorías anteriores'),
          opt('me racializan distinto en distintos contextos', 'Frecuente para personas mestizas, migrantes, en contextos racialmente codificados'),
          opt('prefiero no especificar', '')
        ]},
      { title: 'J · Educación sexual recibida', desc: 'Qué herramientas, lenguaje y permisos te dieron (o no) sobre la sexualidad a lo largo de tu vida. Estructura todo lo demás.', key: 'educacion',
        options: [
          opt('educación sexual integral en escuela', 'Modelo recomendado por OMS y UNESCO; incluye placer, consentimiento, diversidad'),
          opt('educación sexual restrictiva en escuela', 'Solo abstinencia, biologicista, sin placer ni diversidad'),
          opt('educación sexual familiar abierta', 'Madres/padres/personas cuidadoras hablaron contigo sin tabúes'),
          opt('educación sexual familiar restrictiva o silenciada', '', 'El silencio familiar sobre sexualidad es la norma cultural; trabajable.'),
          opt('educación sexual con base religiosa', 'Católica, evangélica, otra; frecuentemente vinculada a culpa'),
          opt('educación sexual de pares (amigues, internet, redes)', 'Forma frecuente y legítima de aprender; no menos válida que la formal'),
          opt('educación sexual auto-aprendida en vida adulta', 'Lectura, terapia, sexología, talleres; trabajo de reparación frecuente', 'Aprender en vida adulta lo que no nos enseñaron es acto político y de cuidado.'),
          opt('ninguna educación sexual sistemática', '', 'Frecuente y no es fallo personal; es vacío estructural del sistema educativo y familiar.'),
          opt('todavía estoy aprendiendo', 'Siempre lo estamos. La educación sexual es proceso, no producto.')
        ]},
      { title: 'K · Clase social y momento económico', desc: 'La clase social estructura el acceso real a tiempo, terapia, comunidad, transición médica, juguetes, espacios. Es opcional.', key: 'clase',
        options: [
          opt('mi situación económica es estable', ''),
          opt('mi situación económica es precaria', ''),
          opt('mi clase social actual no es la de mi origen', 'Movilidad social que reorganiza la experiencia sexual y vincular'),
          opt('tengo acceso económico a transición médica si la quisiera', ''),
          opt('tengo acceso económico a terapia / acompañamiento profesional', ''),
          opt('mi tiempo está absorbido por trabajo / cuidados con poco margen para vida sexual', 'La economía del tiempo es economía sexual'),
          opt('prefiero no especificar', '')
        ]}
    ],
    temporal: false, intensity: false, allowOther: true, notes: true
  }
];

// ============= DIMENSION INTROS =============
const dimensionIntros = {
  identidad: {
    frame: "El género es <strong>construcción social, no destino biológico</strong> (Simone de Beauvoir, Judith Butler, María Lugones). Lo que aquí marques es tu auto-nombramiento, no tu diagnóstico. Ninguna identidad es más 'verdadera' que otra. La identidad de género es vivencia subjetiva legítima por sí misma.",
    questions: [
      "¿Cómo te has nombrado a lo largo de tu vida? ¿Ha cambiado?",
      "Si quitaras las expectativas externas —familia, religión, comunidad—, ¿qué identidad de género te resonaría hoy?",
      "¿Hay palabras que has escuchado y no sabías que podían nombrarte? ¿Hay palabras que estás explorando?"
    ]
  },
  corporalidad: {
    frame: "El sexo asignado al nacer es <strong>una clasificación médico-jurídica</strong> que se hace al ver los genitales —no es tu identidad ni tu sexualidad—. Las variaciones intersex son diversidad biológica natural; las cirugías 'normalizadoras' en infancia sin consentimiento son violación de derechos humanos según organismos internacionales. Tu corporalidad sexual es <strong>tuya y solo tuya</strong>.",
    questions: [
      "¿Cómo te relacionas con la corporalidad sexual que tienes ahora?",
      "¿Has hecho cambios en ella? ¿Estás considerando hacerlos?",
      "¿Hay partes de tu corporalidad que la sociedad ha intentado nombrar por ti? ¿Cómo te sientes con eso?"
    ]
  },
  atraccion: {
    frame: "La atracción es <strong>un campo, no una caja</strong>. Puede dirigirse hacia un género, varios o ninguno; puede ser sexual sin ser romántica, romántica sin ser sexual, estética sin ser ninguna de las dos. Audre Lorde llamó a lo erótico 'fuente de poder', no apenas conducta clasificable. Lo que sientes es válido; lo que aún no sientes, también.",
    questions: [
      "¿Hacia quién o quiénes ha ido tu atracción a lo largo de tu vida?",
      "¿Distingues entre lo que te atrae sexual, romántica y estéticamente? ¿Coinciden o no?",
      "Si pudieras elegir hoy sin presiones —familiares, religiosas, sociales—, ¿qué elegirías?"
    ]
  },
  practica: {
    frame: "Las prácticas sexuales son <strong>una parte de tu sexualidad, no su totalidad</strong>. Ninguna práctica de esta lista es más 'evolucionada', 'natural' o 'sana' que otra; lo único que las distingue es el consentimiento entre adultes. La sexología feminista (Anne Koedt, Shere Hite, Audre Lorde, Coral Herrera Gómez) lleva décadas desmontando el coitocentrismo: el coito es una práctica posible, no THE práctica.",
    questions: [
      "¿Qué prácticas eróticas te dan placer ahora? ¿Cuáles te lo daban antes?",
      "¿Hay prácticas que querrías explorar y no has explorado? ¿Por qué?",
      "¿Tu sexualidad actual está organizada en torno al coito, o circula por otras prácticas?"
    ]
  },
  vinculo: {
    frame: "La monogamia <strong>no es la única estructura vincular legítima</strong> ni 'natural' —es una entre muchas configuraciones humanas históricas (Brigitte Vasallo, Coral Herrera Gómez)—. Las no-monogamias éticas, la soltería elegida, la anarquía relacional son todas configuraciones válidas. La diferencia entre no-monogamia ética e infidelidad es exactamente una: el consentimiento explícito.",
    questions: [
      "¿Qué estructura vincular tienes ahora? ¿Cómo llegaste a ella —por elección, herencia, default cultural?",
      "¿Las personas que has amado profundamente han encajado siempre en 'pareja'?",
      "¿Hay configuraciones vinculares que te despiertan curiosidad y no has explorado?"
    ]
  },
  variantes: {
    frame: "Las prácticas que la sexología llamó por mucho tiempo 'parafilias' son hoy reconocidas, en su versión consensuada, como <strong>kinks legítimos</strong>. La diferencia entre kink y violencia es UNA: el consentimiento explícito y revocable de todes les implicades, en cada momento. La sexología kink-aware (Patrick Califia, Carol Queen, Tristan Taormino) reconoce que la patologización ha causado más daño que las prácticas mismas. 'Vainilla' es respuesta legítima.",
    questions: [
      "¿Qué prácticas no convencionales has explorado? ¿Cuáles te despiertan curiosidad?",
      "¿Hay variantes que te atraen mentalmente pero no llevarías a la práctica?",
      "¿Cómo te sientes con el lenguaje del kink? ¿Te resuena, te incomoda, te interesa?"
    ]
  },
  mediaciones: {
    frame: "Las mediaciones <strong>expanden tu sexualidad</strong>: tecnología, juguetes, espacios, sustancias. La sexualidad mediada NO es menos legítima que la presencial sin objetos. Especialmente para personas con discapacidad, en relaciones a distancia o en contextos de aislamiento, las mediaciones son fundamentales —no accesorios—.",
    questions: [
      "¿Qué tecnologías o espacios median tu sexualidad ahora?",
      "¿Hay mediaciones que te atraen y no usas (juguetes, cibersexo, espacios)?",
      "¿Cuál es tu relación con la sexualidad digital? ¿Te resulta cómoda, ajena, central?"
    ]
  },
  'salud-reproductiva': {
    frame: "La salud sexual y reproductiva es <strong>derecho humano y dato clínico</strong>, no tabú. La sexología feminista latinoamericana (Esther Corona, Marta Lamas) lleva décadas defendiendo que reconocer estos ejes es condición de la libertad reproductiva. Marca lo que aplique en tu trayectoria; toda esta información es privada.",
    questions: [
      "¿Qué métodos anticonceptivos has usado a lo largo de tu vida? ¿Cómo te has sentido con ellos?",
      "¿Tu trayectoria reproductiva ha sido como querías? ¿Hay decisiones que aún están abiertas?",
      "¿Tienes acceso a atención ginecológica, urológica o sexológica regular?"
    ]
  },
  placer: {
    frame: "El placer es <strong>derecho, no premio</strong>. Anne Koedt en 1970 señaló que la sexología había ignorado sistemáticamente el placer femenino y disidente; mapearlo es acto político (Audre Lorde, Betty Dodson, Emily Nagoski). Esta dimensión recoge cómo vives —subjetivamente— tu sexualidad ahora. No hay respuesta correcta.",
    questions: [
      "¿Cómo me siento con mi sexualidad actual, sinceramente —sin dar la respuesta esperada—?",
      "¿Cuál es mi relación con el orgasmo? ¿Es central, secundario, complicado, ausente?",
      "¿Hay culpa, miedo, libertad, exploración, reconstrucción en mi placer ahora?"
    ]
  },
  comunicacion: {
    frame: "La comunicación erótica es <strong>infraestructura del placer</strong>, no decoración. Esther Perel insiste: la sexualidad de larga duración se sostiene en cómo se conversa lo que se hace y lo que no. Esta dimensión no juzga si te comunicas mucho o poco —explora cómo lo haces ahora—.",
    questions: [
      "¿Cómo me comunico sobre mis deseos? ¿Y sobre mis límites?",
      "¿Hablo durante el encuentro erótico o soy más silenciose? ¿Me siento cómode con esto?",
      "¿Hay conversaciones sobre sexualidad que querría tener y no he tenido?"
    ]
  },
  contexto: {
    frame: "Esta dimensión recoge <strong>todo lo que atraviesa a las anteriores</strong>: tu etapa de vida, vínculos, salud, espiritualidad, lengua, geografía, historia migratoria, clase. Tu sexualidad no flota en el vacío: la habitas en un cuerpo situado en un mundo (Gloria Anzaldúa, María Lugones, Yuderkys Espinosa Miñoso). Marca lo que aplique; salta lo que no quieras compartir.",
    questions: [
      "¿Qué de tu contexto vital actual está afectando tu sexualidad ahora?",
      "¿Hay capas de tu identidad social que se cruzan con tu sexualidad de maneras específicas (raza, clase, religión, migración)?",
      "¿Hay algo de tu historia que querrías incluir explícitamente en este mapa?"
    ]
  }
};

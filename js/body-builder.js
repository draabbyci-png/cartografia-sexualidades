// =============================================================================
// BODY-BUILDER.JS — SVG del cuerpo
// -----------------------------------------------------------------------------
// Funciones de generación del avatar SVG y descripción textual.
// Depende de: data.js (bodyAxes), instrumento.js (state — disponible en runtime)
// =============================================================================

// ============= SKIN INTERPOLATION =============
function interpolateSkin(value) {
  const stops = [
    { v: 0, c: [245, 224, 200], o: [196, 158, 122] },
    { v: 17, c: [217, 176, 140], o: [168, 127, 94] },
    { v: 34, c: [184, 135, 102], o: [130, 87, 58] },
    { v: 50, c: [149, 95, 58], o: [103, 64, 42] },
    { v: 67, c: [107, 65, 35], o: [62, 38, 15] },
    { v: 84, c: [74, 41, 19], o: [42, 23, 9] },
    { v: 100, c: [46, 24, 10], o: [26, 14, 5] }
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    if (value <= stops[i + 1].v) {
      const t = (value - stops[i].v) / (stops[i + 1].v - stops[i].v);
      const lerp = (a, b) => Math.round(a + (b - a) * t);
      const c = stops[i].c.map((x, j) => lerp(x, stops[i + 1].c[j]));
      const o = stops[i].o.map((x, j) => lerp(x, stops[i + 1].o[j]));
      return { skin: `rgb(${c[0]},${c[1]},${c[2]})`, outline: `rgb(${o[0]},${o[1]},${o[2]})` };
    }
  }
  return { skin: 'rgb(46,24,10)', outline: 'rgb(26,14,5)' };
}

// ============= BODY SVG =============
function buildBody(state) {
  const b = state.body;
  const { skin, outline } = interpolateSkin(b['piel']);
  const sizeMap = { 'muy-delgade': 0.7, 'delgade': 0.82, 'medie': 1.0, 'robuste': 1.18, 'gorde': 1.42, 'super-gorde': 1.72 };
  const widthMod = sizeMap[b['talla']] || 1;
  const w = (n) => n * widthMod;

  const isWheelchair = b['movilidad'] === 'silla';
  const baston = b['movilidad'] === 'baston';
  const muletas = b['movilidad'] === 'muletas';
  const bastonBlanco = b['baston-blanco'];

  let hairColor = (bodyAxes[2].chips[1].options.find(o => o.v === b['pelo-color']) || {}).c || '#3a2415';
  if (b['canas']) hairColor = '#9a9a9a';

  let hairBack = '', hairTop = '', hairSides = '';
  const hairForm = b['pelo-forma'];
  if (hairForm === 'largo') {
    hairBack = `<path d="M -28,98 Q -32,130 -30,210 L -22,212 L -20,108 Q -16,100 0,98 Q 16,100 20,108 L 22,212 L 30,210 Q 32,130 28,98 Q 30,72 0,68 Q -30,72 -28,98 Z" fill="${hairColor}"/>`;
    hairTop = `<path d="M -22,90 Q -20,75 0,72 Q 20,75 22,90 Q 18,82 0,82 Q -18,82 -22,90 Z" fill="${hairColor}"/>`;
  } else if (hairForm === 'medio') {
    hairTop = `<path d="M -23,85 Q -22,68 0,66 Q 22,68 23,85 Q 22,95 21,108 L -21,108 Q -22,95 -23,85 Z" fill="${hairColor}"/>`;
    hairSides = `<path d="M -22,100 L -22,118 L -18,118 L -18,100 Z M 22,100 L 22,118 L 18,118 L 18,100 Z" fill="${hairColor}"/>`;
  } else if (hairForm === 'corto') {
    hairTop = `<path d="M -23,82 Q -20,68 0,65 Q 20,68 23,82 Q 22,92 20,98 L -20,98 Q -22,92 -23,82 Z" fill="${hairColor}"/>`;
    hairSides = `<path d="M -20,90 L -20,108 L -17,108 L -17,90 Z M 20,90 L 20,108 L 17,108 L 17,90 Z" fill="${hairColor}"/>`;
  } else if (hairForm === 'rapado') {
    hairTop = `<path d="M -20,85 Q -20,72 0,70 Q 20,72 20,85 Q 18,82 0,83 Q -18,82 -20,85 Z" fill="${hairColor}" opacity="0.6"/>`;
  } else if (hairForm === 'afro') {
    hairBack = `<circle cx="0" cy="78" r="33" fill="${hairColor}"/>`;
    hairTop = `<circle cx="0" cy="65" r="28" fill="${hairColor}"/>`;
  } else if (hairForm === 'trenzas') {
    hairTop = `<path d="M -23,82 Q -20,68 0,65 Q 20,68 23,82 Q 22,92 21,108 L -21,108 Q -22,95 -23,82 Z" fill="${hairColor}"/>`;
    hairSides = `<path d="M -22,98 L -25,180 L -19,180 L -16,98 Z M 22,98 L 25,180 L 19,180 L 16,98 Z" fill="${hairColor}"/>`;
  }

  let chestMarker = '';
  if (b['pecho'] === 'tejido') {
    chestMarker = `<path d="M ${w(-14)},162 Q ${w(-8)},178 0,170 M ${w(14)},162 Q ${w(8)},178 0,170" stroke="${outline}" stroke-width="0.8" fill="none" opacity="0.55"/>`;
  } else if (b['pecho'] === 'top-scars') {
    chestMarker = `<line x1="${w(-13)}" y1="158" x2="${w(-3)}" y2="158" stroke="${outline}" stroke-width="1.1" opacity="0.7"/><line x1="${w(3)}" y1="158" x2="${w(13)}" y2="158" stroke="${outline}" stroke-width="1.1" opacity="0.7"/>`;
  } else if (b['pecho'] === 'binder') {
    chestMarker = `<rect x="${w(-23)}" y="148" width="${w(46)}" height="22" fill="${outline}" opacity="0.18" rx="2"/><line x1="${w(-22)}" y1="155" x2="${w(22)}" y2="155" stroke="${outline}" stroke-width="0.6" opacity="0.4"/>`;
  }

  let facialHairSvg = b['vello-facial'] ? `<path d="M -12,112 Q 0,118 12,112 Q 8,116 0,116 Q -8,116 -12,112 Z" fill="${hairColor}" opacity="0.85"/>` : '';

  let bellyMarker = b['embarazo'] ? `<ellipse cx="0" cy="225" rx="${w(38)}" ry="42" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>` : '';

  let leftArm = `<path d="M ${w(-22)},134 Q ${w(-38)},165 ${w(-38)},225 Q ${w(-38)},270 ${w(-34)},280 L ${w(-22)},280 Q ${w(-24)},260 ${w(-22)},225 Q ${w(-22)},180 ${w(-14)},142 Z" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;
  let rightArm = `<path d="M ${w(22)},134 Q ${w(38)},165 ${w(38)},225 Q ${w(38)},270 ${w(34)},280 L ${w(22)},280 Q ${w(24)},260 ${w(22)},225 Q ${w(22)},180 ${w(14)},142 Z" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;
  if (b['extremidades'] === 'sup-d') rightArm = `<path d="M ${w(22)},134 Q ${w(38)},165 ${w(38)},200 Q ${w(36)},215 ${w(28)},218 Q ${w(20)},215 ${w(22)},200 Q ${w(22)},175 ${w(14)},142 Z" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;
  else if (b['extremidades'] === 'sup-i') leftArm = `<path d="M ${w(-22)},134 Q ${w(-38)},165 ${w(-38)},200 Q ${w(-36)},215 ${w(-28)},218 Q ${w(-20)},215 ${w(-22)},200 Q ${w(-22)},175 ${w(-14)},142 Z" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;

  let leftLeg = `<rect x="${w(-22)}" y="308" width="${w(20)}" height="100" rx="9" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;
  let rightLeg = `<rect x="${w(2)}" y="308" width="${w(20)}" height="100" rx="9" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;
  if (b['extremidades'] === 'inf-d') rightLeg = `<rect x="${w(2)}" y="308" width="${w(20)}" height="50" rx="9" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;
  else if (b['extremidades'] === 'inf-i') leftLeg = `<rect x="${w(-22)}" y="308" width="${w(20)}" height="50" rx="9" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;

  let legs = `<path d="M ${w(-25)},275 Q ${w(-28)},295 ${w(-22)},310 L ${w(22)},310 Q ${w(28)},295 ${w(25)},275 Z" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>${leftLeg}${rightLeg}`;

  let wheelchair = '';
  if (isWheelchair) {
    legs = `<path d="M ${w(-25)},275 Q ${w(-28)},295 ${w(-22)},310 L ${w(22)},310 Q ${w(28)},295 ${w(25)},275 Z" fill="${skin}" stroke="${outline}" stroke-width="1.2"/><rect x="${w(-22)}" y="308" width="${w(20)}" height="60" rx="9" fill="${skin}" stroke="${outline}" stroke-width="1.2"/><rect x="${w(2)}" y="308" width="${w(20)}" height="60" rx="9" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>`;
    wheelchair = `<rect x="${w(-32)}" y="368" width="${w(64)}" height="10" rx="2" fill="#5c4a55" opacity="0.85"/><line x1="${w(-30)}" y1="368" x2="${w(-30)}" y2="280" stroke="#5c4a55" stroke-width="2.5"/><line x1="${w(30)}" y1="368" x2="${w(30)}" y2="280" stroke="#5c4a55" stroke-width="2.5"/><circle cx="${w(-44)}" cy="395" r="34" fill="none" stroke="#5c4a55" stroke-width="2.5"/><circle cx="${w(-44)}" cy="395" r="22" fill="none" stroke="#5c4a55" stroke-width="1.2"/><circle cx="${w(44)}" cy="395" r="34" fill="none" stroke="#5c4a55" stroke-width="2.5"/><circle cx="${w(44)}" cy="395" r="22" fill="none" stroke="#5c4a55" stroke-width="1.2"/>`;
  }

  let assist = '';
  if (baston && !isWheelchair) assist = `<line x1="${w(50)}" y1="200" x2="${w(58)}" y2="408" stroke="#5c4a55" stroke-width="2.5"/><circle cx="${w(50)}" cy="195" r="5" fill="#5c4a55"/>`;
  else if (bastonBlanco && !isWheelchair) assist = `<line x1="${w(50)}" y1="200" x2="${w(58)}" y2="408" stroke="white" stroke-width="2.8"/><line x1="${w(50)}" y1="200" x2="${w(58)}" y2="408" stroke="#b14c66" stroke-width="1.2" stroke-dasharray="14 6"/><circle cx="${w(50)}" cy="195" r="5" fill="white" stroke="#5c4a55" stroke-width="1"/>`;
  else if (muletas && !isWheelchair) assist = `<line x1="${w(-50)}" y1="180" x2="${w(-50)}" y2="408" stroke="#5c4a55" stroke-width="2.5"/><line x1="${w(-58)}" y1="178" x2="${w(-42)}" y2="178" stroke="#5c4a55" stroke-width="2.5"/><line x1="${w(50)}" y1="180" x2="${w(50)}" y2="408" stroke="#5c4a55" stroke-width="2.5"/><line x1="${w(42)}" y1="178" x2="${w(58)}" y2="178" stroke="#5c4a55" stroke-width="2.5"/>`;

  return `<g transform="translate(120, 0)">${wheelchair}${assist}${hairBack}<ellipse cx="0" cy="98" rx="22" ry="26" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>${hairTop}${hairSides}${facialHairSvg}<rect x="-7" y="120" width="14" height="14" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>${leftArm}${rightArm}<path d="M ${w(-22)},134 Q ${w(-28)},165 ${w(-24)},200 Q ${w(-28)},235 ${w(-25)},275 L ${w(25)},275 Q ${w(28)},235 ${w(24)},200 Q ${w(28)},165 ${w(22)},134 Q ${w(14)},128 0,130 Q ${w(-14)},128 ${w(-22)},134 Z" fill="${skin}" stroke="${outline}" stroke-width="1.2"/>${chestMarker}${bellyMarker}${legs}</g>`;
}

function generateBodyDescription() {
  const b = state.body;
  const parts = [];
  const tallaLabels = { 'muy-delgade': 'muy delgade', 'delgade': 'delgade', 'medie': 'medie', 'robuste': 'cuerpo robuste', 'gorde': 'cuerpo grande / gorde', 'super-gorde': 'cuerpo muy grande / super-gorde' };
  parts.push(tallaLabels[b['talla']] || 'medie');
  const skinPos = b['piel'];
  parts.push(skinPos < 14 ? 'piel muy clara' : skinPos < 28 ? 'piel clara' : skinPos < 42 ? 'piel media-clara' : skinPos < 58 ? 'piel media' : skinPos < 72 ? 'piel media-oscura' : skinPos < 86 ? 'piel oscura' : 'piel muy oscura');
  const hairLabels = { largo: 'pelo largo', medio: 'pelo medio', corto: 'pelo corto', rapado: 'pelo rapado', afro: 'afro', trenzas: 'trenzas', calva: 'sin pelo' };
  if (b['pelo-forma'] !== 'medio') parts.push(hairLabels[b['pelo-forma']]);
  const pechoLabels = { tejido: 'tejido mamario visible', plano: 'pecho plano', 'top-scars': 'cicatrices de cirugía top visibles', binder: 'binder visible' };
  if (pechoLabels[b['pecho']]) parts.push(pechoLabels[b['pecho']]);
  if (b['vello-facial']) parts.push('vello facial');
  const movLabels = { silla: 'usa silla de ruedas', baston: 'usa bastón', muletas: 'usa muletas' };
  if (movLabels[b['movilidad']]) parts.push(movLabels[b['movilidad']]);
  const limbLabels = { 'sup-d': 'extremidad superior derecha parcial', 'sup-i': 'extremidad superior izquierda parcial', 'inf-d': 'extremidad inferior derecha parcial', 'inf-i': 'extremidad inferior izquierda parcial' };
  if (limbLabels[b['extremidades']]) parts.push(limbLabels[b['extremidades']]);
  if (b['embarazo']) parts.push('embarazo visible');
  if (b['lactancia']) parts.push('en lactancia');
  if (b['canas']) parts.push('canas visibles');
  if (b['arrugas']) parts.push('arrugas y marcas de edad visibles');
  if (b['baston-blanco']) parts.push('usa bastón blanco');
  if (b['audifonos']) parts.push('audífonos visibles');
  if (b['lengua-senas']) parts.push('lengua de señas como práctica corporal');
  const velloLabels = { depilade: 'cuerpo depilade', parcial: 'vellosidad parcial', visible: 'vello corporal visible' };
  if (velloLabels[b['vello-corporal']]) parts.push(velloLabels[b['vello-corporal']]);
  if (b['tatuajes']) parts.push('tatuajes visibles');
  if (b['piercings']) parts.push('piercings visibles');
  if (b['ostomia']) parts.push('ostomía visible');
  if (b['cicatrices']) parts.push('otras cicatrices visibles');
  if (b['en-cambio']) parts.push('cuerpo en cambio activo');
  return parts.join(' · ');
}

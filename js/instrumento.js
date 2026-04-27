// =============================================================================
// INSTRUMENTO.JS — Orquestación del expresiograma
// -----------------------------------------------------------------------------
// State, renderers, navegación, snapshot, export/import.
// Depende de: data.js, body-builder.js
// =============================================================================

// ============= STATE =============
const state = {
  currentStep: 0,
  totalSteps: 14,
  consented: false,
  body: {},
  bodyName: '',
  bodySkipped: false,
  selections: {},
  skipped: {},
  discovery: '',
  snapshotView: 'detallada',
  useLocalStorage: false,
  mode: 'completo'
};

// Dimensiones que se saltan automáticamente en modo express
const EXPRESS_SKIPPED = ['variantes', 'mediaciones', 'salud-reproductiva', 'comunicacion'];

bodyAxes.forEach(axis => {
  axis.chips.forEach(chip => { state.body[chip.key] = chip.default; });
});

dimensions.forEach(d => {
  state.selections[d.key] = { _other: '', _notes: '' };
  if (d.subSections) {
    d.subSections.forEach(sub => { state.selections[d.key][sub.key] = { _other: '' }; });
  }
});

// ============= RENDERERS =============
const mainSteps = document.getElementById('mainSteps');

function renderAllSteps() {
  let html = '';
  // Step 0: Welcome + Disclaimers
  html += `
    <section class="step" data-step="0">
      <div class="step-eyebrow">Paso 1 · Antes de comenzar</div>
      <h2 class="step-title">Bienvenid_. Esto es lo que vas a encontrar.</h2>
      <div class="welcome-text">
        <p>Esta es <strong>una herramienta reflexiva</strong> para mapear tu sexualidad como configuración multi-dimensional, fluida y datada. No es un test, no es un diagnóstico: es un espacio de auto-reconocimiento. Tómate el tiempo que necesites; puedes saltar dimensiones que no te resuenen y volver después.</p>
      </div>

      <h3 class="welcome-section-title">¿Para qué sirve esta herramienta?</h3>
      <ul class="welcome-list">
        <li>Auto-reconocer tu configuración sexual actual sin imposiciones externas</li>
        <li>Visibilizar dimensiones de tu sexualidad que la nomenclatura tradicional invisibiliza</li>
        <li>Generar un snapshot personal datado que puedes revisitar en distintos momentos para leer la dirección de tu trayectoria sexual</li>
        <li>Tener un material concreto para llevar a tu sexólogue, terapeuta o pareja como punto de partida de una conversación</li>
        <li>Aprender vocabulario contemporáneo de la sexología afirmativa, feminista y queer</li>
      </ul>

      <details class="welcome-collapse">
        <summary class="welcome-section-title">Mapa del recorrido <span class="collapse-hint">(click para ver)</span></summary>
      <ol class="welcome-list welcome-roadmap">
        <li>Antes de comenzar (estás aquí)</li>
        <li>Construye tu cuerpa/o en palabras</li>
        <li>Identidad de género</li>
        <li>Sexo asignado y corporalidad sexual</li>
        <li>Atracción (sexual, romántica, estética)</li>
        <li>Práctica sexual</li>
        <li>Estructura vincular</li>
        <li>Variantes consensuadas</li>
        <li>Mediaciones y contextos</li>
        <li>Salud sexual y reproductiva</li>
        <li>Placer y satisfacción</li>
        <li>Comunicación erótica</li>
        <li>Contexto vital e interseccional</li>
        <li>Tu expresiograma personal (snapshot final)</li>
      </ol>
      </details>

      <h3 class="welcome-section-title">Antes de continuar, siete cosas</h3>
      <div class="disclaimers">
        <div class="disclaimer-card"><div class="disclaimer-icon">18</div><div class="disclaimer-content"><h3>Para personas mayores de 18 años</h3><p>Este instrumento contiene contenido explícito sobre sexualidad. Si tienes menos de 18 años, te invitamos a no continuar.</p></div></div>
        <div class="disclaimer-card"><div class="disclaimer-icon">✓</div><div class="disclaimer-content"><h3>Herramienta reflexiva</h3><p>No es diagnóstico. No evalúa, no califica, no patologiza. Tampoco reemplaza acompañamiento clínico cuando es necesario.</p></div></div>
        <div class="disclaimer-card"><div class="disclaimer-icon">⚐</div><div class="disclaimer-content"><h3>Todas las expresiones son legítimas de la diversidad humana</h3><p>Compromiso depatologizante: si a ti no te representa, a otras personas sí. Te invitamos a leer esta herramienta sin juicios.</p></div></div>
        <div class="disclaimer-card"><div class="disclaimer-icon">🔒</div><div class="disclaimer-content"><h3>Privacidad de tus datos</h3><p>Todo lo que marcas queda <strong>solo en tu navegador</strong>. Nada se envía a ningún servidor. Si cierras la página sin imprimir, se pierde.</p></div></div>
        <div class="disclaimer-card sensitive"><div class="disclaimer-icon">♡</div><div class="disclaimer-content"><h3>Contenido sensible</h3><p>Algunas dimensiones tocan temas sensibles: violencia sexual, salud mental, kinks. Puedes saltar cualquier dimensión que te haga daño en este momento.</p></div></div>
        <div class="disclaimer-card sensitive"><div class="disclaimer-icon">↻</div><div class="disclaimer-content"><h3>La sexualidad fluye y no todo te representa</h3><p>Las etiquetas existen solo para las personas a quienes les son útiles, no todas tienen que aplicar en tu realidad.</p></div></div>
        <div class="disclaimer-card sensitive"><div class="disclaimer-icon">◐</div><div class="disclaimer-content"><h3>Tu ritmo es válido</h3><p>Es normal sentir que es mucha información. Si necesitas pausar, hazlo. Tu progreso queda en esta pestaña; vuelve cuando quieras, o exporta tu avance al final como JSON. La sobrecarga ante una herramienta como esta es respuesta humana esperable, no falla personal.</p></div></div>
        <div class="disclaimer-card sensitive"><div class="disclaimer-icon">‹18</div><div class="disclaimer-content"><h3>Si tienes menos de 18 años</h3><p>Este instrumento no es para ti, pero <strong>tu sexualidad existe y es legítima</strong>. La sexualidad adolescente NO es enfermedad ni desviación; es proceso normal del desarrollo humano. Recursos pensados para adolescencias: <em>Demysex</em> (Marta Lamas) · <em>Yaaj México</em> (acompañamiento LGBTI+ joven) · <em>Mexfam</em> (planificación familiar y educación sexual integral) · <em>Inppares</em> en otros países latinoamericanos.</p></div></div>
      </div>

      <div class="enfoque-statement">
        Este instrumento es <strong>humanista · interseccional · con enfoque de género</strong>.
      </div>

      <div class="recomendacion">
        <strong>Recomendación:</strong> atraviesa esta herramienta acompañadx de un especialista en sexualidad. El auto-reconocimiento se enriquece cuando hay alguien con formación que lo acompaña.
      </div>

      <div class="consent-checkbox" id="consentBox">
        <input type="checkbox" id="consentCheck">
        <label for="consentCheck">He leído los puntos anteriores, soy mayor de edad, y deseo continuar.</label>
      </div>

      <div class="mode-selector">
        <h3 class="mode-selector-title">¿Cómo quieres recorrer el instrumento?</h3>
        <p class="mode-selector-hint">Puedes cambiar de modo en cualquier momento desde la barra de navegación.</p>
        <div class="mode-options">
          <button class="mode-option active" data-mode="completo">
            <div class="mode-option-name">Recorrido completo</div>
            <div class="mode-option-desc">Las 11 dimensiones · ~60-90 min · Profundidad clínica completa</div>
          </button>
          <button class="mode-option" data-mode="express">
            <div class="mode-option-name">Recorrido esencial</div>
            <div class="mode-option-desc">7 dimensiones core · ~25-40 min · Para una primera lectura o cuando hay menos tiempo. Saltea: Variantes, Mediaciones, Salud reproductiva, Comunicación. Las puedes activar después.</div>
          </button>
        </div>
      </div>

      <details class="marco-teorico welcome-collapse">
        <summary><h3 style="display:inline;">Marco teórico <span class="collapse-hint">(click para ver autoras y referencias)</span></h3></summary>
        <p class="credit">Recopilado y creado por <strong>Dra. Abigail Canales Ibarra</strong> · Médica y Sexóloga.<br>Esta herramienta integra contribuciones de:</p>
        <div class="group-title">Sexología base · modelo del Expresiograma</div>
        <p class="author-list"><strong>Juan Luis Álvarez-Gayou Jurgenson</strong> (México) — Expresiograma, expresiones comportamentales · <strong>Eusebio Rubio Aurioles</strong> (México) — cuatro holones de la sexualidad · <strong>Alfred Kinsey</strong> (1948) — escala de orientación · <strong>Fritz Klein</strong> (1978) — Klein Sexual Orientation Grid · <strong>Sam Killermann</strong> & <strong>Trans Student Educational Resources</strong> — Genderbread Person, Gender Unicorn.</p>
        <div class="group-title">Sexología feminista</div>
        <p class="author-list"><strong>Anne Koedt</strong> (1970) — mito del orgasmo vaginal · <strong>Shere Hite</strong> — Informe Hite · <strong>Audre Lorde</strong> — usos de lo erótico · <strong>Betty Dodson</strong> — masturbación como práctica feminista · <strong>Annie Sprinkle</strong> — sex-positive · <strong>Esther Perel</strong> — eroticismo de pareja · <strong>Diana Richardson</strong> — slow sex · <strong>Emily Nagoski</strong> — Come As You Are · <strong>Lynn Segal</strong> — ageísmo erótico · <strong>Alice Bunker Stockham</strong> (1896) — karezza · <strong>Marina Castañeda</strong> (México) · <strong>Esther Corona</strong> (México) · <strong>Coral Herrera Gómez</strong> (España).</p>
        <div class="group-title">Teoría queer y feminista</div>
        <p class="author-list"><strong>Simone de Beauvoir</strong> — el segundo sexo · <strong>Judith Butler</strong> — performatividad · <strong>Michel Foucault</strong> — historia de la sexualidad · <strong>Gayle Rubin</strong> — Thinking Sex (1984) · <strong>Sara Ahmed</strong> — fenomenología queer · <strong>Eve Sedgwick</strong> — epistemología del closet · <strong>Adrienne Rich</strong> — heterosexualidad obligatoria · <strong>Monique Wittig</strong> — pensamiento heterosexual.</p>
        <div class="group-title">Decolonial e interseccional</div>
        <p class="author-list"><strong>Gloria Anzaldúa</strong> — borderlands queer chicana · <strong>María Lugones</strong> — sistema moderno-colonial de género · <strong>Yuderkys Espinosa Miñoso</strong> — feminismo decolonial latinoamericano · <strong>Lorena Cabnal</strong> — feminismo comunitario maya · <strong>Rita Segato</strong> �� antropología feminista · <strong>bell hooks</strong> — All About Love · <strong>Marta Lamas</strong> (México) · <strong>Sayak Valencia</strong> (México).</p>
        <div class="group-title">Cuerpo, gordura, edad, discapacidad</div>
        <p class="author-list"><strong>Magdalena Piñeyro</strong> (España) & <strong>Constanza Álvarez Castillo</strong> (Chile) — liberación gorda · <strong>Eli Clare</strong> & <strong>Mia Mingus</strong> — crip theory y sexualidad · <strong>Robert McRuer</strong> — crip theory · <strong>Qwo-Li Driskill</strong> — queer indígena, two-spirit.</p>
        <div class="group-title">Kink, no-monogamia, sexualidades disidentes</div>
        <p class="author-list"><strong>Patrick Califia</strong>, <strong>Carol Queen</strong>, <strong>Tristan Taormino</strong> — sexología kink-aware · <strong>Dossie Easton & Janet Hardy</strong> — The Ethical Slut · <strong>Brigitte Vasallo</strong> — pensamiento monógamo.</p>
        <div class="group-title">Voces trans y BIPOC</div>
        <p class="author-list"><strong>Janet Mock</strong>, <strong>Imara Jones</strong> — voces trans BIPOC · <strong>Berenice Bento</strong> (Brasil) — teoría trans · <strong>Magnus Hirschfeld</strong> (1899) — sexualidad como espectro temprano.</p>
      </details>

      <div class="crisis-resources">
        <h3>Si en algún momento necesitas apoyo</h3>
        <ul>
          <li><strong>SAPTEL · Línea de la Vida</strong> (México, 24h, gratuita y confidencial): <code>800-290-0024</code></li>
          <li><strong>Línea Mujeres CDMX</strong> (violencia hacia mujeres, 24h): <code>*765</code></li>
          <li><strong>Yaaj México</strong> (acompañamiento LGBTI+): <code>yaajmexico.org</code></li>
          <li><strong>AVA Asistencia a Víctimas de Agresión Sexual</strong>: <code>ava.org.mx</code></li>
          <li>En crisis fuera de México: tu línea local de salud mental o salud sexual de confianza.</li>
        </ul>
      </div>
    </section>
  `;
  // Step 1: Body builder
  html += `
    <section class="step" data-step="1">
      <div class="step-eyebrow">Paso 2 · Punto de partida</div>
      <h2 class="step-title">Construye tu cuerpa/o en palabras</h2>
      <p class="step-desc">Eliges palabras y tu cuerpo se va dibujando en tiempo real. Las secciones están plegables: solo abre las que te interesen. Cada combinación es válida —no hay un cuerpo "correcto"—. Pasa el cursor sobre cada opción para leer su definición.</p>
      <div class="skip-body-banner">
        <div class="skip-body-text"><strong>¿Prefieres NO construir cuerpo?</strong> Para personas con dismorfia corporal, sobrevivientes de violencia, personas con TCA o quien simplemente no quiera graficarse: puedes saltar esta sección y pasar directo a las dimensiones. Tu snapshot mostrará "cuerpo: prefiero no graficar".</div>
        <button class="skip-body-btn" id="skipBodyBtn">Saltar construcción de cuerpo →</button>
      </div>
      <div class="body-skipped-banner" id="bodySkippedBanner">
        <span><strong style="color:var(--accent-jade);">Has elegido no construir cuerpo.</strong> Decisión legítima. Tu snapshot reflejará esto.</span>
        <button id="unskipBodyBtn">Volver a construir</button>
      </div>
      <div class="privacy-banner">
        <div class="privacy-icon">i</div>
        <div class="privacy-text"><strong>Privacidad:</strong> este avatar visual <strong>NO</strong> contiene tus genitales ni configuración íntima. Esa información va, con el detalle y privacidad que tú elijas, en la siguiente sección del instrumento. Esta separación sigue la práctica internacional de la Gender Unicorn (TSER, 2015) y la sexología afirmativa contemporánea.</div>
      </div>
      <div class="builder">
        <div class="builder-preview">
          <svg viewBox="0 0 240 420" id="bodyPreview" xmlns="http://www.w3.org/2000/svg"></svg>
          <div class="preview-label" id="bodyDescLabel"></div>
          <input type="text" class="body-name-input" id="bodyNameInput" placeholder="¿Cómo nombras tu cuerpa/o? (opcional)">
        </div>
        <div class="builder-axes" id="builderAxes"></div>
      </div>
    </section>
  `;
  dimensions.forEach((d, i) => {
    const intro = dimensionIntros[d.key];
    html += `
      <section class="step" data-step="${i + 2}" data-dim="${d.key}">
        <div class="step-eyebrow">Paso ${i + 3} · Dimensión ${d.id}</div>
        <h2 class="step-title">${d.title}</h2>
        <p class="step-desc">${d.desc}</p>
        <div class="step-fluidity-note">${d.fluidityNote}</div>
        ${intro ? `
          <div class="dim-intro">
            <div class="dim-intro-frame">${intro.frame}</div>
            <div class="dim-intro-pause">
              <div class="dim-intro-pause-label">Antes de marcar, una pausa</div>
              <ul>${intro.questions.map(q => `<li>${q}</li>`).join('')}</ul>
            </div>
            <div class="dim-intro-validation">
              <strong>Todas las opciones que verás son válidas.</strong> Las micro-afirmaciones que aparecen junto a algunas son <em>trabajo específico de reparación</em> para identidades históricamente más patologizadas, no marcas de jerarquía.
            </div>
            <button class="dim-skip-btn" data-skip="${d.key}">Saltar esta dimensión por ahora →</button>
          </div>
        ` : ''}
        <div class="skipped-banner">
          <span>Has elegido saltar esta dimensión. Tu snapshot la mostrará como "saltada por elección".</span>
          <button data-unskip="${d.key}">Volver a llenarla</button>
        </div>
        ${renderDimensionForm(d)}
      </section>
    `;
  });
  html += `
    <section class="step" data-step="13">
      <div class="step-eyebrow">Paso 14 · Tu configuración</div>
      <h2 class="step-title">Mi <em style="font-style:italic;color:var(--accent-rose)">Expresiograma</em></h2>
      <div class="snapshot" id="snapshot"></div>
    </section>
  `;
  mainSteps.innerHTML = html;
  renderBuilder();
  bindEvents();
  updateBodyPreview();
  showStep(0);
}

function renderBuilder() {
  const container = document.getElementById('builderAxes');
  container.innerHTML = bodyAxes.map(axis => `
    <div class="axis-section ${axis.open ? 'open' : ''}" data-axis="${axis.id}">
      <div class="axis-header"><div class="axis-title">${axis.title}</div><div class="axis-toggle">▾</div></div>
      <div class="axis-body">${axis.chips.map(chip => renderChip(chip)).join('')}</div>
    </div>
  `).join('');
  container.querySelectorAll('.axis-header').forEach(h => h.addEventListener('click', () => h.parentElement.classList.toggle('open')));
  container.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
    state.body[c.dataset.key] = c.dataset.value;
    c.parentElement.querySelectorAll('.chip').forEach(s => s.classList.remove('selected'));
    c.classList.add('selected');
    updateBodyPreview();
  }));
  container.querySelectorAll('.toggle-switch').forEach(t => t.addEventListener('click', () => {
    state.body[t.dataset.key] = !state.body[t.dataset.key];
    t.classList.toggle('on');
    updateBodyPreview();
  }));
  container.querySelectorAll('.skin-slider').forEach(s => s.addEventListener('input', () => {
    state.body['piel'] = parseInt(s.value);
    updateBodyPreview();
  }));
}

function renderChip(chip) {
  const tag = chip.textOnly ? '<span class="text-only-tag" title="Aparece en tu descripción textual, no en el avatar">solo texto</span>' : '';
  if (chip.type === 'single') {
    return `
      <div class="chip-group">
        <div class="chip-group-label">${chip.label} ${tag}</div>
        <div class="chips">
          ${chip.options.map(o => `<div class="chip ${state.body[chip.key] === o.v ? 'selected' : ''}" data-key="${chip.key}" data-value="${o.v}" title="${o.d || ''}">${o.l}</div>`).join('')}
        </div>
        ${chip.options.find(o => o.d) ? `<div class="chip-desc">Pasa el cursor sobre cada opción para leer su definición</div>` : ''}
      </div>
    `;
  }
  if (chip.type === 'toggle') {
    return `
      <div class="toggle-row">
        <div class="toggle-switch ${state.body[chip.key] ? 'on' : ''}" data-key="${chip.key}"></div>
        <div class="toggle-content">
          <div class="toggle-label">${chip.label} ${tag}</div>
          ${chip.desc ? `<div class="toggle-desc">${chip.desc}</div>` : ''}
        </div>
      </div>
    `;
  }
  if (chip.type === 'slider') {
    return `
      <div class="chip-group">
        <div class="chip-group-label">${chip.label}</div>
        <input type="range" class="skin-slider" min="0" max="100" value="${state.body[chip.key]}" data-key="${chip.key}">
        ${chip.desc ? `<div class="chip-desc">${chip.desc}</div>` : ''}
      </div>
    `;
  }
  return '';
}

function updateBodyPreview() {
  const svg = document.getElementById('bodyPreview');
  if (svg) svg.innerHTML = buildBody(state);
  const label = document.getElementById('bodyDescLabel');
  if (label) label.innerHTML = `<strong>Mi cuerpa/o:</strong><br>${generateBodyDescription()}`;
}

function renderDimensionForm(d) {
  if (d.subSections) {
    return d.subSections.map(sub => `
      <div class="sub-section">
        <h3 class="sub-section-title">${sub.title}</h3>
        <p class="sub-section-desc">${sub.desc}</p>
        ${sub.warning ? `<div class="tw-banner"><div class="tw-icon">!</div><div class="tw-text"><strong>Aviso de contenido:</strong> ${sub.warning}</div></div>` : ''}
        ${renderOptionsList(sub.options, d.key, sub.key, d.temporal, d.intensity)}
        <div class="dim-other">
          <label>Otra (${sub.title.toLowerCase().replace(/^[a-e] · /, '')})</label>
          <input type="text" class="other-input" data-other="${d.key}.${sub.key}" placeholder="Si tu manera de nombrarlo no aparece arriba, escríbela aquí">
        </div>
        <div class="sub-notes">
          <label>Notas sobre ${sub.title.toLowerCase().replace(/^[a-e] · /, '')} (opcional)</label>
          <textarea data-subnotes="${d.key}.${sub.key}" placeholder="Espacio para anotar específicamente sobre esta sub-sección"></textarea>
        </div>
      </div>
    `).join('') + renderDimensionExtras(d);
  }
  return renderOptionsList(d.options, d.key, null, d.temporal, d.intensity) + renderDimensionExtras(d);
}

function renderOptionsList(options, dimKey, subKey, temporal, intensity) {
  return `<div class="dim-options">${options.map(o => renderOption(o, dimKey, subKey, temporal, intensity)).join('')}</div>`;
}

function renderOption(option, dimKey, subKey, temporal, intensity) {
  const label = option.l;
  const desc = option.d || '';
  const aff = option.a || '';
  const flagKey = flagFor[label.toLowerCase()] || flagFor[label];
  const flagDesc = flagKey && flagGlossary[flagKey] ? flagGlossary[flagKey] : `Bandera de orgullo: ${label}`;
  const flagHTML = flagKey && flagLib[flagKey] ? `<span class="option-flag" role="img" aria-label="${flagDesc}" title="${flagDesc}">${flagLib[flagKey]}</span>` : '';
  const affHTML = aff ? `
    <div class="option-aff-wrap">
      <button type="button" class="option-aff-trigger" aria-expanded="false">
        <span>Una palabra más</span>
      </button>
      <div class="option-aff" role="region">${aff}</div>
    </div>` : '';
  const dataKey = subKey ? `${dimKey}.${subKey}.${label}` : `${dimKey}.${label}`;
  let timeHTML = '';
  if (temporal) {
    timeHTML = `
      <div class="control-group">
        <span class="control-label">Cuándo</span>
        <div class="time-toggles" role="group" aria-label="Marcadores temporales">
          <button class="time-pill" data-time="pasado" data-key="${dataKey}" aria-pressed="false">Pasado</button>
          <button class="time-pill" data-time="presente" data-key="${dataKey}" aria-pressed="false">Presente</button>
          <button class="time-pill" data-time="ideal" data-key="${dataKey}" aria-pressed="false">Ideal</button>
        </div>
      </div>`;
  }
  let intensityHTML = '';
  if (intensity) {
    intensityHTML = `
      <div class="control-group">
        <span class="control-label">Intensidad</span>
        <div class="intensity-bar" data-key="${dataKey}">
          <div class="intensity-pip" data-level="1" title="mínima"></div>
          <div class="intensity-pip" data-level="2" title="preferente"></div>
          <div class="intensity-pip" data-level="3" title="predominante"></div>
          <div class="intensity-pip" data-level="4" title="exclusiva"></div>
        </div>
        <span class="intensity-labels">mínima → exclusiva</span>
      </div>`;
  }
  const fluidHTML = `
    <div class="control-group">
      <label class="change-toggle">
        <input type="checkbox" data-fluid="${dataKey}">
        <span>Esto puede cambiar / siento que fluye</span>
      </label>
    </div>`;
  return `
    <div class="dim-option" data-option="${dataKey}">
      <div class="dim-option-head">
        <div class="dim-option-check"></div>
        <div class="dim-option-body">
          <div class="dim-option-name-row">${flagHTML}<span class="dim-option-name">${label}</span></div>
          ${desc ? `<div class="dim-option-desc">${desc}</div>` : ''}
          ${affHTML}
        </div>
      </div>
      <div class="dim-option-controls">${timeHTML}${intensityHTML}${fluidHTML}</div>
    </div>`;
}

function renderDimensionExtras(d) {
  let html = '';
  if (d.allowOther && !d.subSections) {
    html += `<div class="dim-other"><label>Otra (que no aparece arriba)</label><input type="text" class="other-input" data-other="${d.key}" placeholder="Escribe aquí lo que no esté en la lista"></div>`;
  }
  if (d.notes) {
    html += `<div class="dim-notes"><label>Notas o reflexiones (opcional)</label><textarea data-notes="${d.key}" placeholder="Lo que quieras anotar sobre esta dimensión —descubrimientos, dudas, preguntas para tu próxima revisión—"></textarea></div>`;
  }
  return html;
}

function bindEvents() {
  const consentCheck = document.getElementById('consentCheck');
  if (consentCheck) consentCheck.addEventListener('change', () => { state.consented = consentCheck.checked; });

  // Modo express vs completo
  document.querySelectorAll('.mode-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      state.mode = mode;
      document.querySelectorAll('.mode-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Aplicar saltos automáticos
      if (mode === 'express') {
        EXPRESS_SKIPPED.forEach(key => {
          state.skipped[key] = true;
          const step = document.querySelector(`.step[data-dim="${key}"]`);
          if (step) step.classList.add('skipped');
        });
      } else {
        EXPRESS_SKIPPED.forEach(key => {
          state.skipped[key] = false;
          const step = document.querySelector(`.step[data-dim="${key}"]`);
          if (step) step.classList.remove('skipped');
        });
      }
    });
  });

  const nameInput = document.getElementById('bodyNameInput');
  if (nameInput) nameInput.addEventListener('input', () => { state.bodyName = nameInput.value; });

  const skipBodyBtn = document.getElementById('skipBodyBtn');
  if (skipBodyBtn) skipBodyBtn.addEventListener('click', () => {
    state.bodySkipped = true;
    document.querySelector('.step[data-step="1"]').classList.add('body-skipped');
    navigate(1);
  });

  const unskipBodyBtn = document.getElementById('unskipBodyBtn');
  if (unskipBodyBtn) unskipBodyBtn.addEventListener('click', () => {
    state.bodySkipped = false;
    document.querySelector('.step[data-step="1"]').classList.remove('body-skipped');
  });

  document.querySelectorAll('.dim-option-head').forEach(head => {
    head.addEventListener('click', (e) => {
      // No togglear selección si el click vino del trigger de afirmación
      if (e.target.closest('.option-aff-trigger')) return;
      const option = head.parentElement;
      const dataKey = option.dataset.option;
      option.classList.toggle('selected');
      if (option.classList.contains('selected')) ensureSelection(dataKey);
      else removeSelection(dataKey);
    });
  });

  // Acompañamiento: expandir/contraer afirmaciones de manera no-agresiva
  document.querySelectorAll('.option-aff-trigger').forEach(trigger => {
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = trigger.classList.toggle('open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      const aff = trigger.parentElement.querySelector('.option-aff');
      if (aff) aff.classList.toggle('expanded', isOpen);
    });
  });

  document.querySelectorAll('.time-pill').forEach(pill => {
    pill.addEventListener('click', e => {
      e.stopPropagation();
      const time = pill.dataset.time;
      const key = pill.dataset.key;
      pill.classList.toggle('active');
      pill.setAttribute('aria-pressed', pill.classList.contains('active') ? 'true' : 'false');
      ensureSelection(key);
      const sel = getSelection(key);
      if (pill.classList.contains('active')) {
        if (!sel.times) sel.times = [];
        if (!sel.times.includes(time)) sel.times.push(time);
      } else sel.times = (sel.times || []).filter(t => t !== time);
    });
  });

  document.querySelectorAll('.intensity-bar').forEach(bar => {
    const key = bar.dataset.key;
    bar.querySelectorAll('.intensity-pip').forEach(pip => {
      pip.addEventListener('click', e => {
        e.stopPropagation();
        const level = parseInt(pip.dataset.level);
        ensureSelection(key);
        const sel = getSelection(key);
        sel.intensity = sel.intensity === level ? 0 : level;
        bar.querySelectorAll('.intensity-pip').forEach(p => p.classList.toggle('active', parseInt(p.dataset.level) <= sel.intensity));
      });
    });
  });

  document.querySelectorAll('input[data-fluid]').forEach(cb => {
    cb.addEventListener('change', e => { e.stopPropagation(); const key = cb.dataset.fluid; ensureSelection(key); getSelection(key).fluid = cb.checked; });
    cb.addEventListener('click', e => e.stopPropagation());
  });

  document.querySelectorAll('textarea[data-subnotes]').forEach(input => {
    input.addEventListener('click', e => e.stopPropagation());
    input.addEventListener('input', () => {
      const key = input.dataset.subnotes;
      const parts = key.split('.');
      if (!state.selections[parts[0]][parts[1]]) state.selections[parts[0]][parts[1]] = {};
      state.selections[parts[0]][parts[1]]._notes = input.value;
      saveToLocal();
    });
  });

  document.querySelectorAll('input[data-other], textarea[data-notes]').forEach(input => {
    input.addEventListener('click', e => e.stopPropagation());
    input.addEventListener('input', () => {
      const otherKey = input.dataset.other;
      const notesKey = input.dataset.notes;
      if (otherKey) {
        const parts = otherKey.split('.');
        if (parts.length === 1) state.selections[parts[0]]._other = input.value;
        else { if (!state.selections[parts[0]][parts[1]]) state.selections[parts[0]][parts[1]] = {}; state.selections[parts[0]][parts[1]]._other = input.value; }
      }
      if (notesKey) state.selections[notesKey]._notes = input.value;
    });
  });

  document.querySelectorAll('[data-skip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.skip;
      state.skipped[key] = true;
      const step = btn.closest('.step');
      if (step) step.classList.add('skipped');
      navigate(1);
    });
  });

  document.querySelectorAll('[data-unskip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.unskip;
      state.skipped[key] = false;
      const step = btn.closest('.step');
      if (step) step.classList.remove('skipped');
    });
  });

  document.getElementById('prevBtn').addEventListener('click', () => navigate(-1));
  document.getElementById('nextBtn').addEventListener('click', () => navigate(1));
  document.querySelectorAll('.progress-dot').forEach(dot => dot.addEventListener('click', () => showStep(parseInt(dot.dataset.step))));
}

function ensureSelection(dataKey) {
  const parts = dataKey.split('.');
  if (parts.length === 2) { if (!state.selections[parts[0]][parts[1]]) state.selections[parts[0]][parts[1]] = { times: [], intensity: 0, fluid: false }; }
  else if (parts.length === 3) { if (!state.selections[parts[0]][parts[1]]) state.selections[parts[0]][parts[1]] = {}; if (!state.selections[parts[0]][parts[1]][parts[2]]) state.selections[parts[0]][parts[1]][parts[2]] = { times: [], intensity: 0, fluid: false }; }
}
function getSelection(dataKey) {
  const parts = dataKey.split('.');
  if (parts.length === 2) return state.selections[parts[0]][parts[1]];
  if (parts.length === 3) return state.selections[parts[0]][parts[1]][parts[2]];
}
function removeSelection(dataKey) {
  const parts = dataKey.split('.');
  if (parts.length === 2) delete state.selections[parts[0]][parts[1]];
  if (parts.length === 3) delete state.selections[parts[0]][parts[1]][parts[2]];
}

function showStep(n) {
  state.currentStep = n;
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const step = document.querySelector(`.step[data-step="${n}"]`);
  if (step) step.classList.add('active');
  document.getElementById('progressLabel').textContent = `Paso ${n + 1} de ${state.totalSteps}`;
  document.getElementById('progressFill').style.width = `${((n + 1) / state.totalSteps) * 100}%`;
  document.querySelectorAll('.progress-dot').forEach((dot, i) => {
    dot.classList.remove('current', 'completed');
    if (i === n) dot.classList.add('current');
    else if (i < n) dot.classList.add('completed');
  });
  document.getElementById('prevBtn').disabled = n === 0;
  const nextBtn = document.getElementById('nextBtn');
  if (n === state.totalSteps - 1) nextBtn.textContent = 'Imprimir / guardar PDF';
  else if (n === state.totalSteps - 2) nextBtn.textContent = 'Ver mi expresiograma →';
  else nextBtn.textContent = 'Siguiente →';
  if (n === state.totalSteps - 1) renderSnapshot();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigate(delta) {
  if (state.currentStep === state.totalSteps - 1 && delta > 0) { window.print(); return; }
  if (state.currentStep === 0 && delta > 0 && !state.consented) {
    const box = document.getElementById('consentBox');
    if (box) {
      box.style.animation = 'none';
      box.offsetHeight;
      box.style.boxShadow = '0 0 0 4px rgba(177, 76, 102, 0.35)';
      setTimeout(() => { box.style.boxShadow = ''; }, 1200);
    }
    return;
  }
  const next = state.currentStep + delta;
  if (next >= 0 && next < state.totalSteps) showStep(next);
}

function renderProgressDots() {
  const container = document.getElementById('progressSteps');
  container.innerHTML = '';
  for (let i = 0; i < state.totalSteps; i++) {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    dot.dataset.step = i;
    dot.title = `Paso ${i + 1}`;
    container.appendChild(dot);
  }
}

function renderSnapshot() {
  const today = new Date();
  const dateStr = today.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
  const bodySvg = `<svg viewBox="0 0 240 420" xmlns="http://www.w3.org/2000/svg">${buildBody(state)}</svg>`;
  const bodyDesc = generateBodyDescription();
  const bodyName = state.bodyName || '';
  let summaryHTML = '';
  dimensions.forEach(d => {
    if (state.skipped[d.key]) {
      summaryHTML += `<div class="summary-card" style="border-left-color:var(--accent-rose);"><div class="summary-card-title">${d.title}</div><div class="summary-item" style="font-style:italic;color:var(--accent-rose);">Saltada por elección. Decisión legítima — la puedes llenar en otro momento si lo deseas, o nunca.</div></div>`;
      return;
    }
    const sel = state.selections[d.key];
    let items = [];
    if (d.subSections) {
      d.subSections.forEach(sub => {
        const subSel = sel[sub.key] || {};
        const subItems = [];
        Object.keys(subSel).forEach(opt => {
          if (opt.startsWith('_')) return;
          const item = subSel[opt];
          if (item.times && item.times.length > 0) {
            const times = item.times.map(t => `<span class="summary-time ${t}">${t}</span>`).join('');
            const intensity = item.intensity ? ` · ${['mínima','preferente','predominante','exclusiva'][item.intensity-1]}` : '';
            const fluid = item.fluid ? ' <span class="summary-fluid">⟲ fluye</span>' : '';
            subItems.push(`<div class="summary-item"><strong>${opt}</strong>${times}${intensity}${fluid}</div>`);
          }
        });
        if (subItems.length > 0 || subSel._other) {
          items.push(`<div style="margin-top:10px;"><div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.12em;color:var(--text-muted);margin-bottom:5px;">${sub.title}</div>${subItems.join('') || '<div class="summary-empty">sin marcas</div>'}${subSel._other ? `<div class="summary-item">otra: <em>${subSel._other}</em></div>` : ''}</div>`);
        }
      });
    } else {
      Object.keys(sel).forEach(opt => {
        if (opt.startsWith('_')) return;
        const item = sel[opt];
        if (item.times && item.times.length > 0) {
          const times = item.times.map(t => `<span class="summary-time ${t}">${t}</span>`).join('');
          const intensity = item.intensity ? ` · ${['mínima','preferente','predominante','exclusiva'][item.intensity-1]}` : '';
          const fluid = item.fluid ? ' <span class="summary-fluid">⟲ fluye</span>' : '';
          items.push(`<div class="summary-item"><strong>${opt}</strong>${times}${intensity}${fluid}</div>`);
        } else if (item.times === undefined && Object.keys(item).length > 0) items.push(`<div class="summary-item"><strong>${opt}</strong></div>`);
      });
    }
    if (sel._other) items.push(`<div class="summary-item">otra: <em>${sel._other}</em></div>`);
    if (sel._notes) items.push(`<div class="summary-item" style="margin-top:8px;font-style:italic;color:var(--text-muted);">— ${sel._notes}</div>`);
    summaryHTML += `<div class="summary-card"><div class="summary-card-title">${d.title}</div>${items.length > 0 ? items.join('') : '<div class="summary-empty">No marcaste opciones aquí. <em>Eso también es información válida</em> — tal vez esta dimensión no aplica para ti ahora, tal vez no encontraste tu palabra. Está bien.</div>'}</div>`;
  });
  const bodyBlock = state.bodySkipped
    ? `<div class="snapshot-body-text" style="font-style:italic;color:var(--text-muted);">Cuerpo: prefiero no graficar.<br><span style="font-size:11px;color:var(--accent-jade);">Decisión legítima respetada por el instrumento.</span></div>`
    : `<div class="snapshot-body-wrap">${bodySvg}</div>
       <div class="snapshot-body-text"><strong>Mi cuerpa/o:</strong> ${bodyDesc}${bodyName ? `<br><em>"${bodyName}"</em>` : ''}</div>`;

  // Cierre rotativo: una de varias voces feministas elegida al azar
  const closingVoices = [
    { quote: "Lo erótico es una fuente de poder dentro de nosotras.", author: "Audre Lorde", source: "Uses of the Erotic (1978)" },
    { quote: "El cuerpo no miente.", author: "Gloria Anzaldúa", source: "Borderlands / La Frontera (1987)" },
    { quote: "El amor es una práctica, no un sentimiento.", author: "bell hooks", source: "All About Love (2000)" },
    { quote: "Lo personal es político —y también lo erótico—.", author: "Carol Hanisch / herencia feminista", source: "1969" },
    { quote: "Mi sexualidad es mía, y es derecho, no premio.", author: "herencia de la sexología feminista latinoamericana", source: "Marta Lamas, Esther Corona, Marina Castañeda" },
    { quote: "El placer femenino y disidente fue silenciado por siglos. Nombrarlo es restitución.", author: "tradición de Anne Koedt", source: "El mito del orgasmo vaginal (1970)" },
    { quote: "La sexualidad no se descubre, se construye.", author: "tradición foucaultiana feminista", source: "diálogo entre Foucault y la sexología feminista" },
    { quote: "Acompañar a otra persona en su sexualidad nunca es dirigirla.", author: "principio humanista de la sexología afirmativa", source: "tradición clínica" }
  ];
  const closing = closingVoices[Math.floor(Math.random() * closingVoices.length)];

  document.getElementById('snapshot').innerHTML = `
    <div class="snapshot-date">Mi expresiograma del ${dateStr}</div>

    <div class="snapshot-opening">
      <p>Lo que acabas de hacer es un <strong>acto de auto-reconocimiento</strong>.</p>
      <p>Tu sexualidad —tal como aparece aquí— es válida, completa, en flujo. No tiene que parecerse a la de nadie más para ser verdadera.</p>
    </div>

    <div class="discovery-section">
      <label for="discoveryNotes" class="discovery-label">¿Qué descubriste durante este recorrido?</label>
      <p class="discovery-hint">Lo que te sorprendió, lo que te incomodó, lo que sentiste por primera vez nombrado. Espacio libre.</p>
      <textarea id="discoveryNotes" class="discovery-textarea" placeholder="Lo que quieras dejar acá para vos misme cuando vuelvas a este expresiograma...">${state.discovery || ''}</textarea>
    </div>

    <div class="snapshot-view-toggle">
      <span class="view-toggle-label">Vista del expresiograma:</span>
      <button class="view-btn ${state.snapshotView === 'detallada' ? 'active' : ''}" data-view="detallada">Detallada</button>
      <button class="view-btn ${state.snapshotView === 'resumen' ? 'active' : ''}" data-view="resumen">Resumen</button>
    </div>

    <div class="save-reminder">
      <strong>Para guardar este momento:</strong> usa el botón <em>"Imprimir / guardar PDF"</em> al pie del instrumento, o el botón <em>"Exportar mi expresiograma"</em> abajo. <strong>Este instrumento NO se guarda automáticamente</strong> —si cierras el navegador, se pierde—.
    </div>

    <div class="data-actions">
      <button class="data-btn export" id="exportBtn">⬇ Exportar mi expresiograma (JSON)</button>
      <button class="data-btn import" id="importBtn">⬆ Importar expresiograma anterior</button>
      <input type="file" id="importFile" accept="application/json" style="display:none">
    </div>

    ${bodyBlock}
    <div class="snapshot-summary">${summaryHTML}</div>

    <div class="snapshot-closing-affirm">
      <p>La sexualidad no es un examen que apruebas o repruebas. No es una verdad oculta a descubrir. No es una conducta a corregir.</p>
      <p>Es un territorio que habitas, que nombras, que cambia contigo.</p>
      <p>Lo que hoy escribiste aquí es tu mapa de este momento. Válido. Completo. Suficiente.</p>
      <p>Vuelve cuando quieras leer la dirección de tu trayectoria.</p>
    </div>

    <div class="snapshot-bibliography">
      <h3>Lecturas para seguir</h3>
      <p class="biblio-intro">Una bibliografía curada para profundizar en cada dimensión —seleccionada de la sexología feminista, queer y decolonial—.</p>

      <div class="biblio-group-title">Sexología base · Modelo del Expresiograma</div>
      <ul>
        <li><strong>Álvarez-Gayou, J.L.</strong> (1986). <em>Sexoterapia integral</em>. México: Manual Moderno.</li>
        <li><strong>Rubio Aurioles, E.</strong> (1994). "Introducción al estudio de la sexualidad humana." En <em>Antología de la sexualidad humana</em>. México: CONAPO.</li>
        <li><strong>Klein, F.</strong> (1978). <em>The Bisexual Option</em>.</li>
        <li><strong>Kinsey, A.</strong> (1948). <em>Sexual Behavior in the Human Male</em>.</li>
      </ul>

      <div class="biblio-group-title">Feminismo y sexualidad</div>
      <ul>
        <li><strong>Lorde, A.</strong> (1978). <em>Uses of the Erotic: The Erotic as Power</em>.</li>
        <li><strong>Koedt, A.</strong> (1970). <em>The Myth of the Vaginal Orgasm</em>.</li>
        <li><strong>Hite, S.</strong> (1976). <em>The Hite Report</em>.</li>
        <li><strong>Dodson, B.</strong> (1974). <em>Liberating Masturbation</em>.</li>
        <li><strong>Perel, E.</strong> (2006). <em>Mating in Captivity</em>.</li>
        <li><strong>Nagoski, E.</strong> (2015). <em>Come As You Are</em>.</li>
        <li><strong>Herrera Gómez, C.</strong> (2010). <em>La construcción sociocultural del amor romántico</em>.</li>
        <li><strong>Castañeda, M.</strong> (1999). <em>La experiencia homosexual</em>. México: Paidós.</li>
        <li><strong>Lamas, M.</strong> (2002). <em>Cuerpo: diferencia sexual y género</em>. México: Taurus.</li>
      </ul>

      <div class="biblio-group-title">Teoría queer y feminismo crítico</div>
      <ul>
        <li><strong>Butler, J.</strong> (1990). <em>Gender Trouble</em>.</li>
        <li><strong>Beauvoir, S. de</strong> (1949). <em>El segundo sexo</em>.</li>
        <li><strong>Rubin, G.</strong> (1984). "Thinking Sex: Notes for a Radical Theory of the Politics of Sexuality."</li>
        <li><strong>Foucault, M.</strong> (1976). <em>Histoire de la sexualité</em>.</li>
        <li><strong>Rich, A.</strong> (1980). "Compulsory Heterosexuality and Lesbian Existence."</li>
        <li><strong>Ahmed, S.</strong> (2006). <em>Queer Phenomenology</em>.</li>
      </ul>

      <div class="biblio-group-title">Decolonial e interseccional</div>
      <ul>
        <li><strong>Anzaldúa, G.</strong> (1987). <em>Borderlands / La Frontera: The New Mestiza</em>.</li>
        <li><strong>Lugones, M.</strong> (2008). "Colonialidad y género."</li>
        <li><strong>Espinosa Miñoso, Y.</strong> (ed.) (2014). <em>Tejiendo de otro modo: Feminismo, epistemología y apuestas decoloniales en Abya Yala</em>.</li>
        <li><strong>hooks, b.</strong> (2000). <em>All About Love</em>.</li>
        <li><strong>Cabnal, L.</strong> (2010). "Acercamiento a la construcción de la propuesta de pensamiento epistémico de las mujeres indígenas feministas comunitarias."</li>
        <li><strong>Valencia, S.</strong> (2010). <em>Capitalismo gore</em>.</li>
      </ul>

      <div class="biblio-group-title">Cuerpo, gordura, edad, discapacidad</div>
      <ul>
        <li><strong>Piñeyro, M.</strong> (2016). <em>Stop gordofobia</em>.</li>
        <li><strong>Álvarez Castillo, C.</strong> (2014). <em>La cerda punk</em>.</li>
        <li><strong>Clare, E.</strong> (1999). <em>Exile and Pride: Disability, Queerness, and Liberation</em>.</li>
        <li><strong>Pasquinelli, L.</strong> (2018). <em>Mujeres que ya no sufren por amor</em>.</li>
      </ul>

      <div class="biblio-group-title">No-monogamia, kink, sexualidades disidentes</div>
      <ul>
        <li><strong>Vasallo, B.</strong> (2018). <em>Pensamiento monógamo, terror poliamoroso</em>.</li>
        <li><strong>Easton, D. & Hardy, J.</strong> (1997). <em>The Ethical Slut</em>.</li>
        <li><strong>Califia, P.</strong> (2000). <em>Public Sex: The Culture of Radical Sex</em>.</li>
        <li><strong>Queen, C.</strong> (1997). <em>Real Live Nude Girl: Chronicles of Sex-Positive Culture</em>.</li>
      </ul>
    </div>

    <div class="snapshot-final-phrase">
      <p>"${closing.quote}"</p>
      <div class="lorde-cite">— ${closing.author}${closing.source ? `, <em>${closing.source}</em>` : ''}</div>
    </div>

    <div class="colophon">
      <strong>Mi Expresiograma</strong>
      <span class="divider-cf">·</span>
      Herramienta clínica humanista, interseccional y con enfoque de género
      <br>
      Recopilada y configurada por <strong>Dra. Abigail Canales Ibarra</strong> · Médica y Sexóloga
      <br>
      <span style="font-style:italic; color:var(--accent-gold-deep);">Esta es una fotografía. La sexualidad fluye.</span>
    </div>
  `;

  // Wire export/import buttons
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) exportBtn.addEventListener('click', exportExpresiograma);
  const importBtn = document.getElementById('importBtn');
  const importFile = document.getElementById('importFile');
  if (importBtn) importBtn.addEventListener('click', () => importFile.click());
  if (importFile) importFile.addEventListener('change', importExpresiograma);

  // Wire discovery textarea
  const discovery = document.getElementById('discoveryNotes');
  if (discovery) discovery.addEventListener('input', () => { state.discovery = discovery.value; saveToLocal(); });

  // Wire view toggle (Resumen vs Detallada)
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.snapshotView = btn.dataset.view;
      renderSnapshot();
    });
  });

  // Aplicar vista resumen si está activa: ocultar items con baja intensidad
  if (state.snapshotView === 'resumen') {
    document.querySelectorAll('.summary-card').forEach(card => {
      const items = card.querySelectorAll('.summary-item');
      items.forEach(item => {
        const txt = item.textContent;
        // Ocultar si NO tiene presente Y no tiene intensidad alta
        const hasPresente = item.querySelector('.summary-time.presente');
        const hasHighIntensity = txt.includes('predominante') || txt.includes('exclusiva');
        if (!hasPresente && !hasHighIntensity) item.style.display = 'none';
      });
    });
  }
}

// ============= EXPORT / IMPORT =============
function exportExpresiograma() {
  // Modal de advertencia antes de descargar
  const overlay = document.createElement('div');
  overlay.className = 'export-modal-overlay';
  overlay.innerHTML = `
    <div class="export-modal">
      <div class="export-modal-icon">🔒</div>
      <h3>Antes de descargar tu archivo</h3>
      <p>El archivo JSON que vas a descargar contiene <strong>toda tu información sensible</strong>: identidad de género, configuración corporal íntima, prácticas sexuales, kinks, antecedentes de salud sexual y reproductiva, antecedentes de violencia, contexto social.</p>
      <p>Trátalo con la <strong>misma privacidad que un diario íntimo</strong>:</p>
      <ul class="export-modal-list">
        <li>No lo guardes en almacenamiento compartido (Drive familiar, computadora del trabajo, equipo prestado)</li>
        <li>Considera cifrarlo con contraseña si lo guardas a largo plazo</li>
        <li>Bórralo cuando ya no lo necesites</li>
        <li>Solo subelo a este instrumento (ningún otro lugar) cuando quieras retomar</li>
      </ul>
      <div class="export-modal-actions">
        <button class="btn export-modal-cancel">Cancelar</button>
        <button class="btn btn-primary export-modal-confirm">Entiendo, descargar</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.querySelector('.export-modal-cancel').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  overlay.querySelector('.export-modal-confirm').addEventListener('click', () => {
    overlay.remove();
    doExport();
  });
}

function doExport() {
  const data = {
    version: 2,
    date: new Date().toISOString(),
    body: state.body,
    bodyName: state.bodyName,
    bodySkipped: state.bodySkipped,
    selections: state.selections,
    skipped: state.skipped,
    discovery: state.discovery
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const dateStr = new Date().toISOString().split('T')[0];
  a.download = `mi-expresiograma-${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// ============= LOCAL STORAGE (opcional) =============
function saveToLocal() {
  if (!state.useLocalStorage) return;
  try {
    const data = {
      body: state.body, bodyName: state.bodyName, bodySkipped: state.bodySkipped,
      selections: state.selections, skipped: state.skipped, discovery: state.discovery
    };
    localStorage.setItem('miExpresiograma', JSON.stringify(data));
  } catch (e) { /* fallar silenciosamente si localStorage no disponible */ }
}

function loadFromLocal() {
  try {
    const raw = localStorage.getItem('miExpresiograma');
    if (!raw) return false;
    const data = JSON.parse(raw);
    Object.assign(state, data);
    return true;
  } catch (e) { return false; }
}

function clearLocal() {
  try { localStorage.removeItem('miExpresiograma'); } catch (e) {}
}

function importExpresiograma(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      if (data.body) state.body = data.body;
      if (data.bodyName !== undefined) state.bodyName = data.bodyName;
      if (data.bodySkipped !== undefined) state.bodySkipped = data.bodySkipped;
      if (data.selections) state.selections = data.selections;
      if (data.skipped) state.skipped = data.skipped;
      // Re-render
      renderAllSteps();
      alert('Expresiograma importado correctamente. Te llevamos al snapshot.');
      showStep(state.totalSteps - 1);
    } catch (err) {
      alert('No se pudo importar el archivo. Verifica que sea un JSON exportado por este instrumento.');
    }
  };
  reader.readAsText(file);
}

renderProgressDots();
renderAllSteps();

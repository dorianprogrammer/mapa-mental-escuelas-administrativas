const datos = [
  {
    titulo: "Escuela Empírica", autor: "Ernest Dale",
    color: "#1D9E75", bg: "#0d2018",
    contexto: "Surge como la forma más primitiva de administración, antes de cualquier teoría formal. Se basa en líderes empresariales que aprendieron por ensayo y error.",
    desc: "Sostiene que la experiencia es la única fuente válida de conocimiento administrativo. Estudia casos reales para extraer lecciones generales.",
    puntos: ["Aprendizaje basado en práctica directa", "Análisis de casos exitosos y fracasos", "Generalizaciones a partir de experiencias"],
    criticas: ["No hay dos situaciones administrativas idénticas", "La experiencia sola no sustituye la teoría", "Ignora principios científicos comprobables"]
  },
  {
    titulo: "Escuela Científica", autor: "Frederick W. Taylor · 1911",
    color: "#1D9E75", bg: "#0d2018",
    contexto: "Nace a fines del siglo XIX en la industria estadounidense. Taylor trabajó desde aprendiz hasta ingeniero jefe, lo que le permitió observar directamente los problemas de producción.",
    desc: "Primera corriente en aplicar el método científico a la producción industrial. Su meta fue aumentar la productividad del obrero.",
    puntos: ["Estudio de tiempos y movimientos (Gilbreth)", "Selección y capacitación del personal", "Incentivos económicos y castigos", "División del trabajo especializado"],
    criticas: ["Trabajo mecanicista: el hombre opera como robot", "Visión negativa del ser humano: perezoso por naturaleza", "Los mayores beneficios quedaban para los empresarios", "Crítica en la película 'Tiempos Modernos' de Chaplin"]
  },
  {
    titulo: "Escuela Clásica", autor: "Henry Fayol · 1916",
    color: "#1D9E75", bg: "#0d2018",
    contexto: "Desarrollada en Francia en 1916, en plena expansión industrial europea. Fayol fue director general de una empresa minera y escribió desde la perspectiva de la alta dirección.",
    desc: "Identifica funciones universales del administrador y principios aplicables a cualquier organización. También llamada escuela tradicional o del proceso administrativo.",
    puntos: ["Planeación · Organización · Dirección · Control", "6 funciones básicas de la empresa", "14 principios administrativos universales", "Visión desde la alta dirección"],
    criticas: ["Sus principios son demasiado generales y rígidos", "Ignora el factor humano y los grupos informales", "No considera el entorno externo de la organización"]
  },
  {
    titulo: "Escuela Humano-Relacionista", autor: "Elton Mayo · 1927",
    color: "#D85A30", bg: "#1f0e08",
    contexto: "Sus estudios más importantes se desarrollaron entre 1927 y 1932, en plena Gran Depresión de EE.UU. Mayo trabajó como consultor en la Western Electric Company cerca de Chicago.",
    desc: "Demostró que las relaciones humanas y factores sociales impactan más la productividad que las condiciones físicas del trabajo.",
    puntos: ["Estudios de Hawthorne (Western Electric, Chicago)", "Grupos informales como factor clave de productividad", "Comunicación y participación del trabajador", "Motivación social supera al incentivo económico"],
    criticas: ["Concibe la empresa como unidad aislada sin contexto histórico", "Ignora la influencia de sindicatos y legislación laboral", "Reduce el conflicto industrial a solo un problema de comunicación", "Da poca importancia al factor económico"]
  },
  {
    titulo: "Escuela Estructuralista", autor: "Max Weber · Etzioni · Dahrendorf",
    color: "#D85A30", bg: "#1f0e08",
    contexto: "Tiene raíces en la sociología alemana del siglo XX. Max Weber analizó la burocracia como modelo racional. Chester Barnard (1938) fue el padre espiritual de esta escuela.",
    desc: "Analiza las organizaciones como sistemas sociales complejos, estudiando estructura formal, autoridad, comunicación y conflictos internos y externos.",
    puntos: ["Burocracia como modelo racional de organización", "Estructuras: funcional, autoridad, comunicación", "Org. coercitivas, utilitarias y normativas (Etzioni)", "Conflicto informal y desviado como termómetro de la empresa"],
    criticas: ["La burocracia puede volverse rígida e ineficiente", "Excesivo peso en la estructura formal sobre la informal", "Dificultad para aplicar sus conceptos en organizaciones pequeñas"]
  },
  {
    titulo: "Escuela Humano-Conductista", autor: "Kurt Lewin · Douglas McGregor · 1960",
    color: "#D85A30", bg: "#1f0e08",
    contexto: "Kurt Lewin fue su fundador con su técnica de dinámica de grupos. McGregor publicó 'El aspecto humano de las empresas' en 1960, en plena posguerra y auge de la psicología organizacional.",
    desc: "Basada en la jerarquía de necesidades de Maslow, propone que el ser humano busca autorrealización y que el estilo de dirección define su comportamiento.",
    puntos: ["Teoría X: hombre perezoso, necesita control externo", "Teoría Y: hombre creativo, busca responsabilidad", "Administración por objetivos (APO)", "Desarrollo organizacional · Dinámica de grupos"],
    criticas: ["Difícil aplicar la Teoría Y en culturas autoritarias", "Idealiza la naturaleza humana en contextos laborales reales", "La APO puede volverse burocrática si no se gestiona bien"]
  },
  {
    titulo: "Teoría Decisional", autor: "Herbert Simon · James March · Chester Barnard",
    color: "#378ADD", bg: "#071628",
    contexto: "Toma auge durante la Segunda Guerra Mundial, cuando decisiones militares complejas impulsaron técnicas como PERT, programación lineal y teoría de juegos.",
    desc: "El núcleo de la administración es la toma de decisiones. Usa modelos matemáticos e investigación de operaciones para elegir la mejor solución.",
    puntos: ["Bajo certeza: programación lineal", "Bajo riesgo: árbol de decisión", "Bajo incertidumbre: matrices · Maxmax · Maxmin", "PERT · Ruta crítica · Teoría de colas · Simulación"],
    criticas: ["Reduce la administración a aspectos solo cuantitativos", "Ignora factores humanos y culturales en las decisiones", "Los modelos asumen condiciones ideales que rara vez existen"]
  },
  {
    titulo: "Teoría de Sistemas", autor: "Ludwig von Bertalanffy · Kenneth Boulding · 1951",
    color: "#378ADD", bg: "#071628",
    contexto: "Bertalanffy la desarrolló desde la biología en 1951. En los años 70 fue adoptada en administración. Su enfoque interdisciplinario unificó conceptos de diversas ciencias.",
    desc: "Concibe la organización como un sistema abierto en constante interacción con su entorno, compuesto por partes interdependientes orientadas a un objetivo común.",
    puntos: ["Entrada · Proceso · Salida · Retroalimentación", "Sistema abierto (interactúa con entorno) vs cerrado", "Subsistemas y suprasistemas interdependientes", "Sinergia: el todo es mayor que la suma de sus partes"],
    criticas: ["Tan general que puede aplicarse a casi cualquier cosa", "No ofrece técnicas concretas de gestión", "Su abstracción dificulta la aplicación práctica directa"]
  }
];

const nodos      = document.querySelectorAll('#ramas rect');
const lineas     = document.querySelectorAll('#lineas path');
const panel      = document.getElementById('panel');
const modalTabla = document.getElementById('modal-tabla');
const tablaWrap  = document.getElementById('tabla-wrap');
let   activo     = -1;

const strokesOriginales = [...nodos].map(r => r.getAttribute('stroke'));

function resetEstado() {
  activo = -1;
  nodos.forEach((r, i) => {
    r.style.opacity     = '1';
    r.style.strokeWidth = '1.5';
    r.setAttribute('stroke', strokesOriginales[i]);
  });
  lineas.forEach(l => l.style.opacity = '1');
}

function aplicarFocus(i) {
  activo = i;
  nodos.forEach((r, j) => {
    r.style.opacity     = j === i ? '1'   : '0.1';
    r.style.strokeWidth = j === i ? '2.5' : '1.5';
  });
  lineas.forEach((l, j) => l.style.opacity = j === i ? '1' : '0.05');
}

function abrirPanel(i, rect) {
  const d        = datos[i];
  const wrapRect = document.querySelector('.canvas-wrap').getBoundingClientRect();
  const nRect    = rect.getBoundingClientRect();
  let   top      = nRect.top  - wrapRect.top  + nRect.height / 2 - 80;
  let   left     = nRect.right - wrapRect.left + 16;

  panel.style.top   = top  + 'px';
  panel.style.left  = left + 'px';
  panel.style.right = 'auto';

  const panelW = 300;
  if (left + panelW > wrapRect.width) {
    panel.style.left  = 'auto';
    panel.style.right = (wrapRect.width - nRect.left + wrapRect.left + 16) + 'px';
  }

  document.getElementById('panel-badge').textContent   = `Escuela ${i + 1} de 8`;
  document.getElementById('panel-badge').style.cssText  = `background:${d.bg};color:${d.color};border:1px solid ${d.color}55`;
  document.getElementById('panel-titulo').textContent  = d.titulo;
  document.getElementById('panel-titulo').style.color   = d.color;
  document.getElementById('panel-autor').textContent    = d.autor;
  document.getElementById('panel-desc').textContent     = d.contexto;
  document.getElementById('panel-lista').innerHTML      =
    `<li style="font-weight:600;color:${d.color};list-style:none;margin-left:-1rem;margin-bottom:4px">Aportaciones</li>` +
    d.puntos.map(p => `<li>${p}</li>`).join('') +
    `<li style="font-weight:600;color:#e05252;list-style:none;margin-left:-1rem;margin-top:10px;margin-bottom:4px">Críticas</li>` +
    d.criticas.map(p => `<li style="color:#c17070">${p}</li>`).join('');

  panel.classList.add('visible');
}

function cerrar() {
  panel.classList.remove('visible');
  resetEstado();
}

nodos.forEach((rect, i) => {
  rect.style.cursor     = 'pointer';
  rect.style.transition = 'opacity .2s, stroke-width .15s';

  rect.addEventListener('mouseenter', () => {
    if (activo === i) return;
    rect.style.strokeWidth = '2.5';
  });
  rect.addEventListener('mouseleave', () => {
    if (activo === i) return;
    rect.style.strokeWidth = '1.5';
  });
  rect.addEventListener('click', e => {
    e.stopPropagation();
    aplicarFocus(i);
    abrirPanel(i, rect);
  });
});

document.getElementById('panel-close').addEventListener('click', cerrar);
document.getElementById('mapa').addEventListener('click', e => {
  if (!e.target.closest('#ramas')) cerrar();
});

const tbody = document.getElementById('tabla-body');
datos.forEach((d, i) => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td class="td-num" style="color:${d.color}">${i + 1}</td>
    <td class="td-titulo" style="color:${d.color}">${d.titulo}</td>
    <td style="color:#888">${d.autor}</td>
    <td>${d.contexto}</td>
    <td>${d.desc}</td>
    <td><ul class="td-puntos">${d.puntos.map(p => `<li>${p}</li>`).join('')}</ul></td>
    <td><ul class="td-puntos" style="color:#c17070">${d.criticas.map(p => `<li>${p}</li>`).join('')}</ul></td>
  `;
  tbody.appendChild(tr);
});

const hint = document.createElement('p');
hint.className   = 'drag-hint';
hint.textContent = '← arrastra para ver más →';
tablaWrap.after(hint);

document.getElementById('btn-tabla-svg').addEventListener('click', () => {
  modalTabla.classList.add('visible');
});
document.getElementById('modal-close').addEventListener('click', () => {
  modalTabla.classList.remove('visible');
});
modalTabla.addEventListener('click', e => {
  if (e.target === modalTabla) modalTabla.classList.remove('visible');
});

let isDown = false, startX, scrollLeft;

tablaWrap.addEventListener('mousedown', e => {
  isDown     = true;
  tablaWrap.classList.add('grabbing');
  startX     = e.pageX - tablaWrap.offsetLeft;
  scrollLeft = tablaWrap.scrollLeft;
});
tablaWrap.addEventListener('mouseleave', () => {
  isDown = false;
  tablaWrap.classList.remove('grabbing');
});
tablaWrap.addEventListener('mouseup', () => {
  isDown = false;
  tablaWrap.classList.remove('grabbing');
});
tablaWrap.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x    = e.pageX - tablaWrap.offsetLeft;
  const walk = (x - startX) * 1.5;
  tablaWrap.scrollLeft = scrollLeft - walk;
});

// scroll de rueda del mouse dentro del modal
// tablaWrap.addEventListener('wheel', e => {
//   e.preventDefault();
//   tablaWrap.scrollLeft += e.deltaY * 1.5;
// }, { passive: false });

// evita que el scroll de la rueda se propague al body
document.getElementById('modal-inner').addEventListener('wheel', e => {
  e.stopPropagation();
});
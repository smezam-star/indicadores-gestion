/* ===== Versión práctica: reto y tarjeta clave de cada práctica =====
   Cada práctica abre con lo esencial (ideas, fórmulas y fuentes) y pasa directo a las herramientas.
   La lectura completa queda como consulta opcional. */
const Practice = {};

Practice.NAME = {
  m1: 'Medir resultados y recursos',
  m2: 'Redactar OKR',
  m3: 'Conversar con datos (CFR)',
  m4: 'Diseñar un KPI',
  m5: 'Calcular métricas',
  m6: 'Evitar efectos no deseados',
  m7: 'Leer datos y decidir',
};

Practice.KEY = {
  m1: {
    reto: 'Calcula la eficacia y la eficiencia de un proceso (tuyo o del ejemplo) y explica qué significa cada resultado.',
    ideas: [
      'Un indicador relaciona un resultado con una referencia: una meta, una línea base o el período anterior. Un dato suelto no es un indicador.',
      '<b>Eficacia</b>: ¿se logró lo programado? <b>Eficiencia</b>: ¿con qué recursos y en cuánto tiempo? <b>Efectividad</b>: ¿se produjo el efecto buscado?',
      'Sin línea base no se puede saber si una mejora es real.',
    ],
    formulas: ['Eficacia = Logrado ÷ Programado × 100', 'Eficiencia = [Logrado ÷ (Costo real × Tiempo real)] ÷ [Programado ÷ (Costo programado × Tiempo programado)]'],
    src: 'Función Pública (2018); Beltrán Jaramillo (2000).',
  },
  m2: {
    reto: 'Redacta una OKR de tu área con 2 a 5 resultados clave medibles y calcula su avance.',
    ideas: [
      'El <b>objetivo</b> es cualitativo, breve e inspirador: dice qué se quiere lograr.',
      'Cada <b>resultado clave</b> es medible: tiene valor inicial, valor objetivo y fecha. Las tareas (lo que se hará) no son resultados clave.',
      'En una OKR aspiracional, terminar entre 0,6 y 0,7 es un buen resultado; en una comprometida se espera 1,0.',
    ],
    formulas: ['Avance del KR = (Valor actual − Valor inicial) ÷ (Valor objetivo − Valor inicial)'],
    src: 'Doerr (2018); Niven y Lamorte (2016).',
  },
  m3: {
    reto: 'Prepara una conversación de seguimiento apoyada en un indicador y alinea una OKR de equipo con la de la empresa.',
    ideas: [
      'Antes de medir, define para qué: evaluar, controlar, presupuestar, motivar, promover, celebrar, aprender o mejorar. Cada propósito pide indicadores distintos.',
      '<b>CFR</b> = conversaciones, retroalimentación y reconocimiento: frecuentes, breves y basadas en datos.',
      'Los resultados de cada equipo deben mover los de su área y los de la empresa.',
    ],
    formulas: [],
    src: 'Behn (2003); Doerr (2018).',
  },
  m4: {
    reto: 'Diseña un KPI completo y documenta su ficha técnica en el Diseñador de KPI.',
    ideas: [
      '<b>Adelantado</b>: anticipa el resultado y el equipo puede moverlo pronto. <b>Rezagado</b>: confirma lo que ya pasó.',
      'Parmenter distingue KRI, RI, PI y KPI: no todo indicador es “clave”.',
      'Un buen KPI cumple <b>SMART</b> (específico, medible, alcanzable, relevante, con plazo) y <b>CREMA</b> (claro, relevante, económico, monitoreable, adecuado).',
      'La ficha técnica lleva: nombre, objetivo, fórmula, unidad, fuente, frecuencia, línea base, meta, umbrales del semáforo y responsable.',
    ],
    formulas: [],
    src: 'Parmenter (2019); Doran (1981); Kusek y Rist (2004); Función Pública (2018).',
  },
  m5: {
    reto: 'Calcula al menos tres métricas de familias distintas y compáralas con su meta.',
    ideas: [
      'Cubre varias perspectivas: finanzas, clientes, procesos y personas.',
      'Una métrica sin meta ni tendencia no dice si va bien o mal: léela con su semáforo.',
    ],
    formulas: ['ROE = Margen neto × Rotación de activos × Apalancamiento', 'OEE = Disponibilidad × Rendimiento × Calidad', 'NPS = % Promotores − % Detractores'],
    src: 'Gitman y Zutter (2016); Nakajima (1988); Reichheld (2003); Marr (2012).',
  },
  m6: {
    reto: 'Detecta cómo podría “maquillarse” un indicador, propón uno que lo equilibre y redacta un feedback basado en datos.',
    ideas: [
      'Cuando un indicador se vuelve meta, se puede cumplir sin lograr el resultado (Ley de Goodhart).',
      'Equilíbralo con un indicador pareado: por ejemplo, velocidad con calidad.',
      'El feedback <b>SCI</b> describe la situación, el comportamiento observable y su impacto, sin juzgar a la persona.',
    ],
    formulas: [],
    src: 'Goodhart (1975); Strathern (1997); Center for Creative Leadership (s. f.).',
  },
  m7: {
    reto: 'Analiza una serie de datos con la carta XmR, simula escenarios y arma el índice de desempeño de un equipo.',
    ideas: [
      'No reacciones a cada dato: la carta XmR separa la variación normal (ruido) de un cambio real (señal).',
      'El simulador muestra qué variable mueve más la utilidad.',
      'Un índice compuesto pondera varios indicadores; revisa también cada componente por separado.',
    ],
    formulas: ['Límites XmR = Promedio ± 2,66 × Promedio de rangos móviles', 'Índice = Σ (peso × mín(cumplimiento, tope))'],
    src: 'Shewhart (1931); Wheeler (2000); Marr (2012).',
  },
};

Practice.card = (id) => {
  const k = Practice.KEY[id]; if (!k) return '';
  return `<section class="key-card">
    <div class="key-reto"><span class="key-lbl">🎯 Reto</span><p>${k.reto}</p></div>
    <div class="key-body"><span class="key-lbl">📌 Lo esencial</span>
      <ul>${k.ideas.map(i => `<li>${i}</li>`).join('')}</ul>
      ${k.formulas.length ? `<div class="key-fx">${k.formulas.map(f => `<span class="formula">${f}</span>`).join('')}</div>` : ''}
      <p class="cite">Fuentes: ${k.src} <a href="#/${id}/lectura">Ver teoría completa →</a></p>
    </div></section>`;
};

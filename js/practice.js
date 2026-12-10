/* ===== Versión práctica: reto y tarjeta clave de cada práctica =====
   Cada práctica abre con lo esencial (ideas, fórmulas y fuentes) y pasa directo a las herramientas.
   La lectura completa queda como consulta opcional. */
const Practice = {};

/* Ruta principal (alineada con la clase) y complementos opcionales */
Practice.ROUTE = ['lean', 'm1', 'smart', 'm4', 'qpc', 'visual', 'desp'];
Practice.COMP = ['m2', 'm3', 'm6', 'm7', 'm5'];
Practice.ALL = Practice.ROUTE.concat(Practice.COMP);
Practice.isComp = (id) => Practice.COMP.includes(id);
Practice.label = (id) => Practice.isComp(id) ? 'Complemento ' + (Practice.COMP.indexOf(id) + 1) : 'Práctica ' + (Practice.ROUTE.indexOf(id) + 1);
Practice.ROUTE.forEach((k, i) => { if (MODULES[k]) MODULES[k].num = i + 1; });
Practice.COMP.forEach((k, i) => { if (MODULES[k]) MODULES[k].num = 'C' + (i + 1); });

Practice.NAME = {
  lean: 'Productividad y desperdicios',
  m1: 'Fundamentos de la medición',
  smart: 'Metas SMART',
  m4: 'Sistema de medición y ficha técnica',
  qpc: 'Familias de indicadores Q-P-C-E-S-M',
  visual: 'Gestión visual',
  desp: 'Despliegue de metas',
  m2: 'OKR',
  m3: 'Conversaciones de seguimiento (CFR)',
  m6: 'Efectos no deseados de la medición',
  m7: 'Lectura estadística y escenarios',
  m5: 'Métricas financieras y comerciales',
};

Practice.TOPIC = {
  lean: 'Lean, valor agregado y los siete desperdicios',
  m1: 'Eficacia, eficiencia, elementos y pasos de la medición',
  smart: 'Metas específicas, medibles, alcanzables, relevantes y con plazo',
  m4: 'Sistema de medición, características del indicador y ficha técnica',
  qpc: 'Calidad, productividad, costo, entrega, seguridad y motivación',
  visual: 'Gráficos de intervalo corto y largo, hoja de recolección y tablero visual',
  desp: 'De la estrategia al puesto de trabajo',
  m2: 'Objetivos y resultados clave',
  m3: 'Conversaciones, retroalimentación y reconocimiento',
  m6: 'Ley de Goodhart, indicadores pareados y retroalimentación SCI',
  m7: 'Carta XmR, análisis de escenarios e índice compuesto',
  m5: 'Indicadores financieros, de clientes y de tecnología',
};

Practice.KEY = {
  lean: {
    reto: 'Distinguir las actividades que agregan valor, identificar los siete desperdicios y medir el efecto de eliminarlos en la productividad.',
    ideas: [
      'Lean busca entregar al cliente exactamente lo que pide, con el mínimo de recursos y tiempo.',
      'Una actividad <b>agrega valor</b> si transforma el producto en algo por lo que el cliente paga; si no, es una oportunidad de mejora.',
      'Los siete desperdicios: esperas, transporte, sobreproducción, procesos innecesarios, movimientos, inventarios y defectos.',
    ],
    formulas: ['Productividad = Resultados ÷ Recursos utilizados', 'Proporción de valor agregado = Tiempo que agrega valor ÷ Tiempo total'],
    src: 'Escobar (s. f.); Womack y Jones (1996); Ohno (1988).',
  },
  smart: {
    reto: 'Identificar qué criterio incumplen metas mal redactadas y construir una meta de equipo que cumpla los cinco criterios SMART.',
    ideas: [
      '<b>Específica</b>: qué, quién y dónde. <b>Medible</b>: de cuánto a cuánto.',
      '<b>Alcanzable</b>: exigente pero realista. <b>Relevante</b>: aporta a la estrategia. <b>Con plazo</b>: tiene fecha límite.',
      'Las metas se acuerdan con el equipo comparando el desempeño actual con el deseado.',
    ],
    formulas: ['Meta SMART = Verbo + indicador + valor inicial → valor objetivo + alcance + responsable + fecha'],
    src: 'Doran (1981); Escobar (s. f.).',
  },
  qpc: {
    reto: 'Clasificar indicadores en las seis familias y calcular los más usados de cada una frente a su meta.',
    ideas: [
      'Seis familias: <b>Calidad</b>, <b>Productividad</b>, <b>Costo</b>, <b>Entrega</b>, <b>Seguridad</b> y <b>Motivación</b>.',
      'Un tablero equilibrado tiene al menos un indicador de cada familia relevante para el equipo.',
      'Algunas fórmulas de uso común se corrigieron para que midan lo que su nombre indica.',
    ],
    formulas: ['Entregas perfectas = Unidades conformes entregadas ÷ Unidades despachadas × 100', 'Ausentismo = Horas de ausencia ÷ Horas programadas × 100'],
    src: 'Escobar (s. f.); Liker (2004).',
  },
  visual: {
    reto: 'Construir los gráficos de intervalo corto y largo de un indicador, diseñar su hoja de recolección y evaluar un tablero visual.',
    ideas: [
      'La gestión visual publica los resultados donde trabaja el equipo para que actúe sobre ellos.',
      'Un gráfico eficaz muestra la meta y la dirección deseada, y se lee a distancia.',
      'Intervalo corto: resultados diarios para reaccionar. Intervalo largo: tendencia mensual.',
      'Primero se registra a mano para entender los datos; después se automatiza.',
    ],
    formulas: [],
    src: 'Escobar (s. f.); Greif (1991); Liker (2004).',
  },
  desp: {
    reto: 'Ubicar herramientas de seguimiento en su nivel y desplegar un objetivo estratégico hasta un puesto de trabajo, con indicador y meta en cada nivel.',
    ideas: [
      'Tres niveles: estrategia (CMI y mapa estratégico), operación (planes de mejora) y puesto de trabajo (problemas del día a día).',
      'Cada nivel necesita un indicador que aporte al del nivel superior.',
      'El despliegue termina en las personas: los objetivos se aterrizan a nivel individual.',
    ],
    formulas: [],
    src: 'Escobar (s. f.); Kaplan y Norton (2004); Akao (1991).',
  },
  m1: {
    reto: 'Calcular la eficacia y la eficiencia de un proceso, interpretar los resultados y ordenar los pasos de la medición.',
    ideas: [
      'Un indicador relaciona un resultado con una referencia: una meta, una línea base o el período anterior. Un dato suelto no es un indicador.',
      '<b>Eficacia</b>: ¿se logró lo programado? <b>Eficiencia</b>: ¿con qué recursos y en cuánto tiempo? <b>Efectividad</b>: ¿se produjo el efecto buscado?',
      'Sin línea base no se puede saber si una mejora es real.',
      'Elementos de la medición: objetivo, indicador, datos, instrumento y proceso.',
    ],
    formulas: ['Eficacia = Logrado ÷ Programado × 100', 'Eficiencia = [Logrado ÷ (Costo real × Tiempo real)] ÷ [Programado ÷ (Costo programado × Tiempo programado)]'],
    src: 'Función Pública (2018); Beltrán Jaramillo (2000); Escobar (s. f.).',
  },
  m2: {
    reto: 'Formular una OKR con dos a cinco resultados clave medibles y calcular su avance.',
    ideas: [
      'El <b>objetivo</b> es cualitativo, breve e inspirador: dice qué se quiere lograr.',
      'Cada <b>resultado clave</b> es medible: tiene valor inicial, valor objetivo y fecha. Las tareas (lo que se hará) no son resultados clave.',
      'En una OKR aspiracional, terminar entre 0,6 y 0,7 es un buen resultado; en una comprometida se espera 1,0.',
    ],
    formulas: ['Avance del KR = (Valor actual − Valor inicial) ÷ (Valor objetivo − Valor inicial)'],
    src: 'Doerr (2018); Niven y Lamorte (2016).',
  },
  m3: {
    reto: 'Preparar una conversación de seguimiento basada en un indicador y alinear una OKR de equipo con la de la organización.',
    ideas: [
      'Antes de medir, define para qué: evaluar, controlar, presupuestar, motivar, promover, celebrar, aprender o mejorar. Cada propósito pide indicadores distintos.',
      '<b>CFR</b> = conversaciones, retroalimentación y reconocimiento: frecuentes, breves y basadas en datos.',
      'Los resultados de cada equipo deben mover los de su área y los de la empresa.',
    ],
    formulas: [],
    src: 'Behn (2003); Doerr (2018).',
  },
  m4: {
    reto: 'Diseñar un KPI y documentar su ficha técnica en el Diseñador de KPI.',
    ideas: [
      '<b>Adelantado</b>: anticipa el resultado y el equipo puede moverlo pronto. <b>Rezagado</b>: confirma lo que ya pasó.',
      'Parmenter distingue KRI, RI, PI y KPI: no todo indicador es “clave”.',
      'Un buen KPI cumple <b>SMART</b> (específico, medible, alcanzable, relevante, con plazo) y <b>CREMA</b> (claro, relevante, económico, monitoreable, adecuado).',
      'El sistema de medición define: indicador, fórmula, fuente de datos, procesamiento, frecuencia, responsable, exhibición y meta.',
      'Un buen indicador es determinante, pertinente, entendible y mensurable.',
    ],
    formulas: [],
    src: 'Escobar (s. f.); Parmenter (2019); Doran (1981); Kusek y Rist (2004).',
  },
  m5: {
    reto: 'Calcular al menos tres métricas de familias distintas y compararlas con su meta.',
    ideas: [
      'Conviene cubrir varias perspectivas: finanzas, clientes, procesos y personas.',
      'Una métrica sin meta ni tendencia no indica si el desempeño es adecuado; se interpreta con su semáforo.',
    ],
    formulas: ['ROE = Margen neto × Rotación de activos × Apalancamiento', 'OEE = Disponibilidad × Rendimiento × Calidad', 'NPS = % Promotores − % Detractores'],
    src: 'Gitman y Zutter (2016); Nakajima (1988); Reichheld (2003); Marr (2012).',
  },
  m6: {
    reto: 'Identificar cómo puede distorsionarse un indicador, proponer un indicador pareado y redactar una retroalimentación basada en datos.',
    ideas: [
      'Cuando un indicador se vuelve meta, se puede cumplir sin lograr el resultado (Ley de Goodhart).',
      'Se equilibra con un indicador pareado: por ejemplo, velocidad con calidad.',
      'El feedback <b>SCI</b> describe la situación, el comportamiento observable y su impacto, sin juzgar a la persona.',
    ],
    formulas: [],
    src: 'Goodhart (1975); Strathern (1997); Center for Creative Leadership (s. f.).',
  },
  m7: {
    reto: 'Analizar una serie de datos con la carta XmR, simular escenarios y construir el índice de desempeño de un equipo.',
    ideas: [
      'No se debe reaccionar a cada dato: la carta XmR separa la variación normal (ruido) de un cambio real (señal).',
      'El simulador muestra qué variable mueve más la utilidad.',
      'Un índice compuesto pondera varios indicadores; cada componente también se revisa por separado.',
    ],
    formulas: ['Límites XmR = Promedio ± 2,66 × Promedio de rangos móviles', 'Índice = Σ (peso × mín(cumplimiento, tope))'],
    src: 'Shewhart (1931); Wheeler (2000); Marr (2012).',
  },
};

Practice.card = (id) => {
  const k = Practice.KEY[id]; if (!k) return '';
  return `<section class="key-card">
    <div class="key-reto"><span class="key-lbl">${Practice.isComp(id) ? 'Objetivo del complemento' : 'Objetivo de la práctica'}</span><p>${k.reto}</p></div>
    <div class="key-body"><span class="key-lbl">Conceptos clave</span>
      <ul>${k.ideas.map(i => `<li>${i}</li>`).join('')}</ul>
      ${k.formulas.length ? `<div class="key-fx">${k.formulas.map(f => `<span class="formula">${f}</span>`).join('')}</div>` : ''}
      <p class="cite">Fuentes: ${k.src} <a href="#/${id}/lectura">Teoría completa</a></p>
    </div></section>`;
};

/* ===== Contenido alineado con la clase: Lean, SMART, familias Q-P-C-E-S-M, gestión visual y despliegue de metas =====
   Redacción propia del curso. Base temática: Escobar (s. f.), presentación de clase "Indicadores de gestión",
   Especialización en Gestión Gerencial, Universidad de Cartagena; y las fuentes originales citadas en cada paso. */

Object.assign(MODULES, {
lean: {
  num: 1, title: 'Productividad, valor agregado y desperdicios',
  sub: 'La filosofía Lean como punto de partida de los indicadores de gestión.',
  outcomes: ['Distinguir actividades que agregan valor de las que no, e identificar los siete desperdicios en un proceso.'],
  lectura: `
<h2>Productividad y competitividad</h2>
<p>La <strong>productividad</strong> es la capacidad de una organización para obtener más resultados con los mismos recursos, o los mismos resultados con menos. La <strong>competitividad</strong> es la capacidad de convertir esa productividad en una ventaja sostenible frente a los competidores. Krugman (1994) lo resumió así: la productividad no lo es todo, pero en el largo plazo es casi todo.</p>
<p>Una empresa puede competir bajando precios a costa de su margen, de la calidad o del personal, o puede hacerlo reduciendo costos mediante la mejora continua: eliminando reprocesos, esperas y defectos, y disminuyendo la variabilidad. Solo la segunda vía es sostenible.</p>

<h2>Qué significa Lean</h2>
<p>Lean (“esbelto”) significa entregar al cliente exactamente lo que pidió, con el máximo ajuste a sus especificaciones (calidad), el mínimo consumo de recursos (costo) y la máxima rapidez de respuesta (tiempo). Womack y Jones (1996) proponen cinco principios:</p>
<ol>
<li>Definir el <strong>valor</strong> desde la perspectiva del cliente.</li>
<li>Identificar la <strong>cadena de valor</strong> y eliminar lo que no aporta.</li>
<li>Lograr que el trabajo <strong>fluya</strong> sin interrupciones.</li>
<li>Producir al ritmo que <strong>hala</strong> la demanda del cliente.</li>
<li>Buscar la <strong>perfección</strong> de manera permanente.</li>
</ol>

<h2>Actividades que agregan y que no agregan valor</h2>
<p>Una actividad <strong>agrega valor</strong> cuando consume tiempo y recursos y transforma el producto o servicio en algo por lo que el cliente está dispuesto a pagar. <strong>No agrega valor</strong> cuando consume tiempo y recursos sin transformarlo: esperar, mover, revisar dos veces, almacenar. No todas pueden eliminarse de inmediato (algunas inspecciones son obligatorias), pero todas deben reducirse.</p>
<span class="formula">Proporción de valor agregado = Tiempo que agrega valor ÷ Tiempo total del proceso</span>

<h2>Los siete desperdicios</h2>
<p>Desperdicio es toda actividad que absorbe recursos pero no crea valor (Womack y Jones, 1996). La clasificación clásica, que proviene del Sistema de Producción Toyota (Ohno, 1988), reconoce siete tipos:</p>
<ul>
<li><strong>Esperas:</strong> tiempo muerto entre un paso del proceso y el siguiente.</li>
<li><strong>Transporte:</strong> traslados innecesarios de materiales, productos o información.</li>
<li><strong>Sobreproducción:</strong> producir más, o antes, de lo que pide la demanda.</li>
<li><strong>Procesos innecesarios:</strong> pasos o esfuerzos que el cliente no percibe ni necesita.</li>
<li><strong>Movimientos:</strong> desplazamientos de las personas que no agregan valor.</li>
<li><strong>Inventarios:</strong> materiales o productos por encima de lo que se necesita.</li>
<li><strong>Defectos:</strong> errores que obligan a repetir, corregir o desechar.</li>
</ul>
<p>Los indicadores de gestión permiten ver estos desperdicios y comprobar si las mejoras los reducen.</p>
<p class="cite">Fuentes: Escobar (s. f.); Krugman (1994); Womack y Jones (1996); Ohno (1988).</p>`,
  quiz: [
    { q: 'Según el enfoque Lean, ¿cuál es la forma sostenible de competir?', o: ['Bajar precios reduciendo el margen', 'Reducir la calidad del producto', 'Eliminar desperdicios mediante la mejora continua', 'Disminuir el presupuesto de capacitación'], a: 2, e: 'Bajar precios a costa de margen, calidad o personas no se sostiene; eliminar desperdicios sí reduce costos de forma duradera.' },
    { q: 'Una actividad agrega valor cuando:', o: ['Consume tiempo y recursos', 'Transforma el producto en algo por lo que el cliente paga', 'La exige el jefe del área', 'Se registra en el sistema'], a: 1, e: 'Consumir recursos no basta: la actividad debe transformar el producto o servicio desde la perspectiva del cliente.' },
    { q: 'Tostar café “por si acaso” por encima de los pedidos de la semana es un desperdicio de:', o: ['Transporte', 'Sobreproducción', 'Movimientos', 'Esperas'], a: 1, e: 'Producir más, o antes, de lo que pide la demanda es sobreproducción, y además genera inventario.' },
    { q: 'Un proceso dura 40 horas y solo 6 agregan valor. La proporción de valor agregado es:', o: ['6,7 %', '15 %', '34 %', '85 %'], a: 1, e: '6 ÷ 40 = 0,15, es decir, 15 %. El 85 % restante son oportunidades de mejora.' },
    { q: '¿Qué principio Lean propone producir al ritmo de la demanda del cliente?', o: ['Flujo', 'Halar (pull)', 'Perfección', 'Cadena de valor'], a: 1, e: 'En un sistema “halado”, el cliente marca el ritmo; se produce lo que se pide, cuando se pide.' },
  ],
},
smart: {
  num: 3, title: 'Metas SMART para los equipos',
  sub: 'Cómo redactar metas específicas, medibles, alcanzables, relevantes y con plazo.',
  outcomes: ['Redactar metas de equipo que cumplan los cinco criterios SMART y se puedan seguir con un indicador.'],
  lectura: `
<h2>Por qué las metas deben ser SMART</h2>
<p>Un indicador sin meta no dice si el desempeño es bueno o malo, y una meta mal redactada no se puede seguir. El acrónimo SMART, propuesto por Doran (1981), resume cinco condiciones para que una meta oriente al equipo: <strong>S</strong>pecific (específica), <strong>M</strong>easurable (medible), <strong>A</strong>chievable (alcanzable), <strong>R</strong>elevant (relevante) y <strong>T</strong>ime-bound (con plazo).</p>

<h2>Específica y medible</h2>
<p><strong>Específica:</strong> dice qué se quiere lograr, quién es responsable y dónde aplica. “Mejorar las ventas” no lo es; “Aumentar las ventas de la línea de café de origen en el canal en línea” sí.</p>
<p><strong>Medible:</strong> responde cuánto y cómo se sabrá que se cumplió. Incluye el valor de partida y el valor objetivo: “del 12 % al 18 % de participación”.</p>

<h2>Alcanzable y relevante</h2>
<p><strong>Alcanzable:</strong> es exigente pero realista con las capacidades, los recursos y el historial del equipo. Una meta imposible desanima; una demasiado fácil no moviliza.</p>
<p><strong>Relevante:</strong> se conecta con la estrategia de la organización. Conviene preguntarse para qué sirve, si es el momento adecuado y si la persona asignada es la correcta.</p>

<h2>Con plazo y acordada con el equipo</h2>
<p><strong>Con plazo:</strong> tiene una fecha límite que evita que se posponga ante urgencias del día a día.</p>
<p>Las metas de corto plazo de cada indicador se acuerdan con el equipo a partir de la comparación entre el desempeño actual y el deseado. El líder usa los datos para negociar la meta, no para imponerla.</p>
<span class="formula">Meta SMART = Verbo + indicador + valor inicial → valor objetivo + alcance + responsable + fecha</span>
<p class="cite">Fuentes: Doran (1981); Escobar (s. f.).</p>`,
  quiz: [
    { q: '“Mejorar la calidad del servicio” no es una meta SMART principalmente porque:', o: ['No tiene responsable ni cifra ni fecha', 'Es demasiado ambiciosa', 'No usa un verbo', 'Es demasiado corta'], a: 0, e: 'No dice qué indicador, cuánto, quién ni cuándo: falla en específica, medible y con plazo.' },
    { q: '¿Qué criterio falla en “Reducir los reprocesos de empaque del 6 % al 3 %”?', o: ['Específica', 'Medible', 'Con plazo', 'Relevante'], a: 2, e: 'Tiene indicador, valores y alcance, pero no fecha límite.' },
    { q: 'Una meta es alcanzable cuando:', o: ['Se cumple sin esfuerzo', 'Es exigente pero realista con los recursos y el historial', 'La define la gerencia', 'Duplica el resultado anterior'], a: 1, e: 'Alcanzable no significa fácil: reta al equipo sin desanimarlo.' },
    { q: 'La “R” de SMART pide que la meta:', o: ['Sea registrada', 'Se relacione con la estrategia de la organización', 'Sea revisada cada día', 'Tenga recursos ilimitados'], a: 1, e: 'Relevante: la meta debe aportar a los objetivos de la organización.' },
    { q: '¿Quién propuso el acrónimo SMART en 1981?', o: ['George T. Doran', 'Peter Drucker', 'Robert Kaplan', 'Taiichi Ohno'], a: 0, e: 'Doran lo publicó en 1981 en Management Review.' },
  ],
},
qpc: {
  num: 5, title: 'Familias de indicadores: calidad, productividad, costo, entrega, seguridad y motivación',
  sub: 'Los seis grupos de indicadores clave de desempeño y cómo se calculan.',
  outcomes: ['Clasificar indicadores en las familias Q, P, C, E, S y M y calcular los más usados.'],
  lectura: `
<h2>Seis familias de indicadores clave</h2>
<p>Los modelos de mejora continua agrupan los indicadores clave de desempeño en seis familias, que juntas describen la salud de un proceso: <strong>Calidad (Q)</strong>, <strong>Productividad (P)</strong>, <strong>Costo (C)</strong>, <strong>Entrega (E)</strong>, <strong>Seguridad (S)</strong> y <strong>Motivación (M)</strong>. Un tablero equilibrado incluye al menos un indicador de cada familia relevante para el equipo.</p>

<h2>Calidad y productividad</h2>
<p><strong>Calidad:</strong> productos no conformes, costos de no calidad, satisfacción del cliente y nivel de control de los procesos.</p>
<p><strong>Productividad:</strong> relación entre lo producido o vendido y los recursos usados: productividad total (ventas ÷ costos de producción), productividad de los activos, tiempo de ciclo y reducción del tiempo que no agrega valor.</p>
<span class="formula">Reducción del tiempo sin valor agregado = (Tiempo inicial − Tiempo final) ÷ Tiempo inicial × 100</span>

<h2>Costo y entrega</h2>
<p><strong>Costo:</strong> costo de producción por empleado, costo de calidad interna (desperdicio, reprocesos y retrabajos) y costo de calidad externa (devoluciones, garantías y posventa).</p>
<p><strong>Entrega:</strong> entregas a tiempo, entregas perfectas (a tiempo, completas y sin defectos), plazo de aprovisionamiento y peso del costo logístico sobre las ventas.</p>

<h2>Seguridad y motivación</h2>
<p><strong>Seguridad y salud en el trabajo:</strong> ausentismo, variación del ausentismo y accidentalidad.</p>
<p><strong>Motivación:</strong> ventas por empleado, productividad laboral en valor, participación en ideas de mejora y proporción de personal capacitado en su puesto (trabajo estandarizado).</p>
<p>Cada indicador necesita su ficha técnica: fórmula, unidad, fuente, frecuencia, meta y responsable.</p>
<p class="cite">Fuentes: Escobar (s. f.); Liker (2004); Parmenter (2019).</p>`,
  quiz: [
    { q: 'El ausentismo pertenece a la familia de:', o: ['Calidad', 'Costo', 'Seguridad y salud en el trabajo', 'Entrega'], a: 2, e: 'Ausentismo y accidentalidad son indicadores de seguridad y salud en el trabajo.' },
    { q: 'Se despacharon 2.000 unidades y 1.940 llegaron completas, a tiempo y sin defectos. Las entregas perfectas son:', o: ['94 %', '97 %', '3 %', '103 %'], a: 1, e: '1.940 ÷ 2.000 = 97 %.' },
    { q: 'El costo de las devoluciones y garantías se registra como:', o: ['Costo de calidad interna', 'Costo de calidad externa', 'Costo logístico', 'Productividad de los activos'], a: 1, e: 'Las fallas que llegan al cliente generan costos de calidad externa.' },
    { q: 'El tiempo sin valor agregado bajó de 50 a 35 minutos. La reducción es:', o: ['15 %', '30 %', '43 %', '70 %'], a: 1, e: '(50 − 35) ÷ 50 = 0,30, es decir, 30 %.' },
    { q: 'El número de ideas de mejora por trabajador es un indicador de:', o: ['Motivación', 'Calidad', 'Costo', 'Entrega'], a: 0, e: 'La participación del personal en la mejora es un indicador de motivación.' },
  ],
},
visual: {
  num: 6, title: 'Gestión visual del desempeño',
  sub: 'Cómo registrar, graficar y exhibir los indicadores para que el equipo actúe.',
  outcomes: ['Construir gráficos de intervalo corto y largo y diseñar una hoja de recolección de datos para un tablero visual.'],
  lectura: `
<h2>Qué es la medición visual</h2>
<p>La medición visual del desempeño consiste en publicar y revisar los resultados en el lugar de trabajo de cada equipo, para dar seguimiento, recibir retroalimentación y validar si los planes de acción funcionan. Buena parte de la información que procesamos llega por la vista, por eso un gráfico bien hecho comunica más rápido que una tabla (Greif, 1991).</p>

<h2>Gráficos eficaces</h2>
<ul>
<li>Usan un <strong>formato estándar</strong> en todo el tablero.</li>
<li>Muestran la <strong>meta</strong> y la <strong>dirección deseada</strong> (hacia arriba o hacia abajo).</li>
<li>Se pueden <strong>actualizar a mano</strong> y se leen a distancia: trazos gruesos, colores claros.</li>
</ul>
<p>El <strong>gráfico de intervalo corto</strong> muestra los resultados diarios o por turno y sirve para reaccionar rápido. El <strong>gráfico de intervalo largo</strong> muestra la tendencia mensual y sirve para ver la evolución del proceso.</p>

<h2>Recolección y registro de datos</h2>
<p>Recolectar es medir: requiere un plan que defina qué dato, quién lo toma, cuándo y con qué instrumento. La <strong>hoja de recolección de datos</strong> es el formato donde el equipo registra cada medición. Conviene que el equipo recolecte, calcule y actualice a mano al comienzo para entender sus datos; después se automatiza la captura (Escobar, s. f.).</p>

<h2>Características de un tablero visual</h2>
<ul>
<li>Diferencia el resultado de corto plazo de la tendencia de largo plazo.</li>
<li>Es visual, llamativo y está siempre actualizado.</li>
<li>Está orientado a la acción: incluye problemas detectados y planes de acción.</li>
<li>Contiene información relevante del equipo: estándares, competencias y novedades.</li>
<li>El equipo lo siente propio.</li>
</ul>
<p class="cite">Fuentes: Escobar (s. f.); Greif (1991); Liker (2004).</p>`,
  quiz: [
    { q: 'El gráfico de intervalo corto sirve principalmente para:', o: ['Ver la tendencia anual', 'Reaccionar rápido a los resultados diarios o por turno', 'Reemplazar la ficha técnica', 'Presentar a la junta directiva'], a: 1, e: 'El intervalo corto apoya la retroalimentación inmediata; el largo muestra la tendencia.' },
    { q: 'Un gráfico eficaz debe mostrar:', o: ['Solo los datos sin meta', 'La meta y la dirección deseada', 'Muchos colores decorativos', 'Únicamente el último dato'], a: 1, e: 'La meta y la dirección deseada permiten saber de un vistazo si el resultado es bueno.' },
    { q: '¿Por qué conviene que el equipo actualice los datos a mano al comienzo?', o: ['Porque el software es costoso', 'Para que entienda sus datos antes de automatizar', 'Porque la norma lo exige', 'Para evitar usar gráficos'], a: 1, e: 'Registrar y calcular a mano crea comprensión; luego se automatiza para ganar precisión.' },
    { q: 'La hoja de recolección de datos define:', o: ['Solo el nombre del indicador', 'Qué dato se toma, quién, cuándo y cómo se registra', 'El salario del responsable', 'El color del tablero'], a: 1, e: 'Es el instrumento del plan de recolección.' },
    { q: 'Un tablero orientado a la acción incluye:', o: ['Problemas detectados y planes de acción', 'Solo indicadores financieros', 'Datos de hace un año', 'Información de otras empresas'], a: 0, e: 'El tablero no solo informa: muestra qué se está haciendo para corregir.' },
  ],
},
desp: {
  num: 7, title: 'Despliegue de metas: de la estrategia al puesto de trabajo',
  sub: 'Cómo los objetivos estratégicos se convierten en indicadores y metas de cada equipo.',
  outcomes: ['Desplegar un objetivo estratégico hasta las metas y acciones de un equipo, con indicadores en cada nivel.'],
  lectura: `
<h2>Tres niveles de seguimiento</h2>
<ul>
<li><strong>Estrategia:</strong> seguimiento de planes con el Cuadro de Mando Integral y el mapa estratégico (Kaplan y Norton, 1996; 2004).</li>
<li><strong>Operación:</strong> planes de mejora con indicadores de dirección de corto plazo por área.</li>
<li><strong>Piso o puesto de trabajo:</strong> problemas del día a día y soluciones para eliminar desperdicios.</li>
</ul>

<h2>Herramientas del despliegue</h2>
<ul>
<li><strong>Mapa estratégico:</strong> muestra las relaciones de causa y efecto entre objetivos y procesos.</li>
<li><strong>Cuadro de seguimiento:</strong> registra hitos, responsables y fechas de cada objetivo.</li>
<li><strong>Tablero:</strong> reúne los indicadores y metas de cada objetivo y muestra los resultados.</li>
<li><strong>Programas de trabajo:</strong> acciones que se ejecutan antes de que lleguen los resultados finales.</li>
</ul>

<h2>Cada nivel con su indicador</h2>
<p>El despliegue funciona cuando cada nivel tiene un indicador que aporta al del nivel superior. Por ejemplo: objetivo estratégico “fidelizar clientes” → indicador de área “entregas perfectas” → meta del equipo de despacho “97 % este trimestre” → acción del puesto “verificar el pedido antes de sellar”. Esta lógica de despliegue se conoce también como <em>hoshin kanri</em> (Akao, 1991).</p>
<p>El despliegue termina en las personas: los objetivos se aterrizan a nivel individual y requieren el compromiso de todos los colaboradores. Lean no es un programa con fecha de cierre; es una forma permanente de trabajar (Womack y Jones, 1996).</p>
<p class="cite">Fuentes: Escobar (s. f.); Kaplan y Norton (1996; 2004); Akao (1991); Womack y Jones (1996).</p>`,
  quiz: [
    { q: 'Un tablero diario del turno con defectos por hora corresponde al nivel de:', o: ['Estrategia', 'Operación', 'Piso o puesto de trabajo', 'Junta directiva'], a: 2, e: 'El seguimiento por hora o turno pertenece al puesto de trabajo.' },
    { q: 'El mapa estratégico sirve para:', o: ['Registrar asistencias', 'Mostrar relaciones de causa y efecto entre objetivos', 'Calcular la nómina', 'Reemplazar los indicadores'], a: 1, e: 'Kaplan y Norton lo proponen para hacer visible cómo se conectan los objetivos.' },
    { q: 'El despliegue funciona cuando:', o: ['Solo la gerencia tiene indicadores', 'Cada nivel tiene un indicador que aporta al del nivel superior', 'Todos los equipos usan el mismo indicador', 'No hay metas de corto plazo'], a: 1, e: 'La alineación vertical exige un indicador por nivel conectado con el siguiente.' },
    { q: 'El cuadro de seguimiento registra:', o: ['Hitos, responsables y fechas de cada objetivo', 'Solo los resultados financieros', 'Las quejas de los clientes', 'Los desperdicios del turno'], a: 0, e: 'Es la herramienta de control de avance del plan.' },
    { q: 'El enfoque japonés de despliegue de objetivos se conoce como:', o: ['Kaizen', 'Hoshin kanri', 'Kanban', 'Poka-yoke'], a: 1, e: 'Hoshin kanri despliega los objetivos de la dirección a todos los niveles (Akao, 1991).' },
  ],
},
});

/* Secciones nuevas en prácticas existentes */
MODULES.m1.lectura += `
<h2>Elementos y pasos de la medición</h2>
<p>Medir sirve para alinear el objetivo del equipo con el de la organización, ofrecer información oportuna, identificar oportunidades de mejora, definir planes de acción, retroalimentar lo implementado y dar transparencia a los resultados.</p>
<p>Toda medición tiene cinco <strong>elementos</strong>: objetivo, indicador, datos, instrumento y proceso. Sus <strong>pasos</strong> son: decidir qué proceso controlar, determinar quién necesita la información y qué mejoras se buscan, definir el sistema de control visual, determinar los indicadores, recolectar los datos, procesarlos, exhibirlos y analizar la información.</p>
<p class="cite">Fuente: Escobar (s. f.).</p>`;
MODULES.m4.lectura += `
<h2>Sistema de medición y características del indicador</h2>
<p>El <strong>sistema de medición</strong> de cada indicador define: indicador, fórmula, fuente de datos, procesamiento, frecuencia, responsable, exhibición (dónde y cómo se muestra) y meta.</p>
<p>Un buen indicador es <strong>determinante</strong> (relaciona los objetivos estratégicos con las mayores oportunidades de mejora), <strong>pertinente</strong> (mide el desempeño del equipo y no el de toda la organización), <strong>entendible</strong> (usa unidades apropiadas) y <strong>mensurable</strong> (se basa en datos y cifras). Además, el número de indicadores debe ser suficiente para informar, pero manejable.</p>
<p class="cite">Fuente: Escobar (s. f.).</p>`;

BIBLIO.unshift({ g: 'Base de la clase: Lean, gestión visual y despliegue de metas', items: [
  { r: 'Escobar, A. (s. f.). <em>Indicadores de gestión</em> [presentación de clase]. Especialización en Gestión Gerencial, Facultad de Ciencias Económicas, Universidad de Cartagena.', w: 'Material de clase que orienta la ruta práctica: Lean, medición visual, metas SMART, familias Q-P-C-E-S-M y despliegue de metas.' },
  { r: 'Womack, J. P. y Jones, D. T. (1996). <em>Lean Thinking: Banish Waste and Create Wealth in Your Corporation</em>. Simon & Schuster.', w: 'Define el valor, la cadena de valor, el flujo, el sistema halado y la búsqueda de la perfección.' },
  { r: 'Ohno, T. (1988). <em>Toyota Production System: Beyond Large-Scale Production</em>. Productivity Press.', w: 'Origen de la clasificación de los siete desperdicios.' },
  { r: 'Liker, J. K. (2004). <em>The Toyota Way: 14 Management Principles from the World’s Greatest Manufacturer</em>. McGraw-Hill.', w: 'Principios Lean, gestión visual y estandarización del trabajo.' },
  { r: 'Greif, M. (1991). <em>The Visual Factory: Building Participation Through Shared Information</em>. Productivity Press.', w: 'Fundamentos de la gestión visual y de los tableros en el lugar de trabajo.' },
  { r: 'Krugman, P. (1994). <em>The Age of Diminished Expectations</em> (3.ª ed.). MIT Press.', w: 'Relación entre productividad y nivel de vida en el largo plazo.' },
]});

GLOSARIO.push(
  ['Valor agregado', 'Actividad que transforma el producto o servicio en algo por lo que el cliente está dispuesto a pagar.'],
  ['Desperdicio (muda)', 'Actividad que consume recursos sin crear valor. Lean reconoce siete tipos: esperas, transporte, sobreproducción, procesos innecesarios, movimientos, inventarios y defectos.'],
  ['Lean', 'Enfoque de gestión que busca entregar al cliente exactamente lo que necesita con el mínimo de recursos y tiempo, eliminando desperdicios.'],
  ['Gestión visual', 'Práctica de publicar y revisar los resultados en el lugar de trabajo para que el equipo actúe sobre ellos.'],
  ['Gráfico de intervalo corto', 'Gráfico de resultados diarios o por turno, con meta y dirección deseada, para reaccionar rápido.'],
  ['Gráfico de intervalo largo', 'Gráfico de la tendencia mensual de un indicador, para ver la evolución del proceso.'],
  ['Hoja de recolección de datos', 'Formato donde el equipo registra cada medición: fecha, dato, responsable y observaciones.'],
  ['Familias Q-P-C-E-S-M', 'Agrupación de indicadores clave en calidad, productividad, costo, entrega, seguridad y motivación.'],
  ['Despliegue de metas', 'Proceso de convertir los objetivos estratégicos en indicadores y metas de cada área, equipo y puesto.'],
  ['Meta SMART', 'Meta específica, medible, alcanzable, relevante y con plazo (Doran, 1981).'],
);
GLOSARIO.sort((a, b) => a[0].localeCompare(b[0], 'es'));

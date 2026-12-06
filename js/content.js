/* ===== Contenido académico de los módulos ===== */
const MODULES = {
m1: {
  num: 1, title: 'El sentido de medir: origen y naturaleza de los indicadores',
  sub: 'Por qué las empresas miden, cómo evolucionó la medición y qué se necesita para usarla bien.',
  outcomes: ['Explicar qué es un indicador, para qué sirve y en qué se diferencia de un dato o de una meta.'],
  lectura: `
<h2>1.1 Por qué una empresa necesita indicadores</h2>
<p>Toda organización privada persigue resultados —rentabilidad, crecimiento, clientes leales, operación confiable— en un entorno que cambia rápido. Sin mediciones, la dirección decide con base en percepciones, anécdotas o en el último dato que llegó a la mesa. Un <strong>indicador de gestión</strong> es una expresión cuantitativa (o cualitativa estructurada) del comportamiento de una variable de un proceso que, <em>al compararse con un referente</em> (meta, línea base, estándar o competidor), permite detectar desviaciones y orientar decisiones.</p>
<div class="callout"><strong>Idea clave</strong>Beltrán Jaramillo describe los indicadores como los “signos vitales” de la organización: su seguimiento continuo permite reconocer síntomas antes de que se conviertan en crisis.</div>
<p>Medir cumple, al menos, cinco funciones en la empresa privada:</p>
<ol>
<li><strong>Traducir la estrategia</strong> en algo observable: “ser la marca preferida” se vuelve “participación de mercado” o “tasa de recompra”.</li>
<li><strong>Alinear</strong> a personas y equipos alrededor de pocas prioridades.</li>
<li><strong>Controlar y corregir</strong>: detectar desviaciones a tiempo.</li>
<li><strong>Aprender</strong>: probar hipótesis sobre qué acciones mueven los resultados.</li>
<li><strong>Rendir cuentas</strong> ante socios, juntas directivas, financiadores y clientes.</li>
</ol>

<h2>1.2 Conceptos básicos: del dato a la decisión</h2>
<div class="table-wrap"><table>
<tr><th>Concepto</th><th>Qué es</th><th>Ejemplo (empresa de alimentos)</th></tr>
<tr><td>Dato</td><td>Registro aislado de un hecho.</td><td>Se despacharon 1.240 pedidos en marzo.</td></tr>
<tr><td>Medida / métrica</td><td>Cuantificación de un atributo, sin juicio.</td><td>1.178 pedidos llegaron completos y a tiempo.</td></tr>
<tr><td>Indicador</td><td>Relación entre variables que se compara con un referente para valorar el desempeño.</td><td>OTIF = 1.178 / 1.240 = 95 %.</td></tr>
<tr><td>Línea base</td><td>Valor inicial a partir del cual se mide el avance.</td><td>OTIF promedio 2025: 91 %.</td></tr>
<tr><td>Meta</td><td>Valor esperado en un plazo.</td><td>OTIF ≥ 97 % a diciembre de 2026.</td></tr>
<tr><td>Umbral / tolerancia</td><td>Rangos que activan alertas (semáforo).</td><td>Verde ≥ 97 %, amarillo 93–96,9 %, rojo &lt; 93 %.</td></tr>
<tr><td>Índice</td><td>Combinación ponderada de varios indicadores.</td><td>Índice de servicio = 50 % OTIF + 30 % NPS + 20 % reclamos.</td></tr>
</table></div>

<h2>1.3 Un siglo de medición: de la administración científica a los datos en tiempo real</h2>
<p>La medición del desempeño no nació con los tableros digitales. A comienzos del siglo XX, <strong>Frederick W. Taylor</strong> (1911) propuso estudiar científicamente tiempos y movimientos para estandarizar el trabajo y pagar por productividad. Le siguieron Fayol con la función de control, el modelo de rentabilidad de DuPont (descomposición del ROI), las cartas de control de <strong>Shewhart</strong> y la gestión de calidad de <strong>Deming</strong> y <strong>Juran</strong>. En 1954, <strong>Peter Drucker</strong> popularizó la dirección por objetivos (APO/MBO); en Francia se difundía el <em>tableau de bord</em>; y en Intel, <strong>Andy Grove</strong> adaptó la APO en lo que hoy conocemos como OKR. En 1992 <strong>Kaplan y Norton</strong> presentaron el Cuadro de Mando Integral (Balanced Scorecard), que equilibra indicadores financieros con indicadores de clientes, procesos y aprendizaje. Hoy, en la llamada <strong>cuarta revolución industrial</strong>, sensores, plataformas en la nube, inteligencia de negocios e inteligencia artificial permiten medir casi en tiempo real; el reto ya no es conseguir datos, sino elegir pocos indicadores que importen y usarlos bien.</p>
<p class="small muted">👉 Explora la línea de tiempo interactiva en la pestaña <em>Práctica</em>.</p>

<h2>1.4 Eficiencia, eficacia, efectividad y productividad</h2>
<ul>
<li><strong>Eficacia</strong>: grado en que se logran los resultados programados. <code>Logrado / Programado</code>.</li>
<li><strong>Eficiencia</strong>: relación entre resultados y recursos usados. Ej.: costo por unidad, horas por pedido.</li>
<li><strong>Efectividad</strong>: lograr el resultado correcto, con buen uso de recursos y generando el impacto esperado (combina eficacia, eficiencia y satisfacción/impacto).</li>
<li><strong>Productividad</strong>: salidas / entradas (unidades por hora-hombre, ventas por empleado).</li>
</ul>
<span class="formula">Eficiencia = [Logrado ÷ (Costo real × Tiempo real)] ÷ [Programado ÷ (Costo programado × Tiempo programado)]</span>
<p>Un resultado mayor que 1 indica que el dinero y el tiempo rindieron más de lo planeado (Función Pública, 2018).</p>

<h2>1.5 Habilidades para trabajar con indicadores</h2>
<div class="grid g3">
<div class="card"><h3>🧠 Pensamiento sistémico</h3><p class="small">Ver relaciones causa-efecto entre procesos, áreas y resultados; evitar optimizar una parte a costa del todo.</p></div>
<div class="card"><h3>📊 Alfabetización de datos</h3><p class="small">Saber de dónde viene un dato, su calidad, cómo se calcula y qué limitaciones tiene.</p></div>
<div class="card"><h3>📈 Pensamiento estadístico</h3><p class="small">Distinguir variación normal de señales reales; no reaccionar a cada subida o bajada.</p></div>
<div class="card"><h3>🎯 Conocimiento del negocio</h3><p class="small">Entender la estrategia, el modelo de ingresos y los factores críticos de éxito.</p></div>
<div class="card"><h3>🗣️ Comunicación y visualización</h3><p class="small">Contar lo que dicen los datos con claridad y provocar conversaciones útiles.</p></div>
<div class="card"><h3>⚖️ Juicio ético</h3><p class="small">Anticipar efectos perversos, manipulación de cifras y uso indebido de datos personales.</p></div>
</div>
<p class="cite">Referencias: Beltrán Jaramillo (2000/2010); Función Pública (2018); Taylor (1911); Drucker (1954); Kaplan y Norton (1992); Schwab (2016). Ver <a href="#/biblioteca">Literatura base</a>.</p>`,
  quiz: [
    { q: '¿Qué convierte una simple medida en un indicador de gestión?', o: ['Que se calcule en Excel', 'Que se compare con un referente (meta, línea base o estándar) para valorar el desempeño', 'Que sea un valor monetario', 'Que lo apruebe la gerencia'], a: 1, e: 'Una medida describe; el indicador valora al compararse con un referente y orientar decisiones.' },
    { q: 'Una empresa programó 1.000 unidades y produjo 900 con un costo 5 % menor al presupuestado. Su eficacia es:', o: ['90 %', '95 %', '105 %', '85,5 %'], a: 0, e: 'Eficacia = logrado / programado = 900/1.000 = 90 %. El ahorro de costos habla de eficiencia, no de eficacia.' },
    { q: '¿Quién introdujo en 1992, junto con David Norton, el Cuadro de Mando Integral?', o: ['Peter Drucker', 'Robert Kaplan', 'Andy Grove', 'Frederick Taylor'], a: 1, e: 'Kaplan y Norton publicaron “The Balanced Scorecard—Measures that Drive Performance” en Harvard Business Review (1992).' },
    { q: 'La “dirección por objetivos” (APO/MBO), antecedente de las OKR, fue popularizada por:', o: ['Peter Drucker', 'W. Edwards Deming', 'Henri Fayol', 'Bernard Marr'], a: 0, e: 'Drucker la difundió en “The Practice of Management” (1954); Grove la adaptó en Intel.' },
    { q: '¿Cuál competencia ayuda a NO reaccionar ante cada pequeña variación de un indicador?', o: ['Comunicación', 'Pensamiento estadístico', 'Conocimiento del negocio', 'Liderazgo carismático'], a: 1, e: 'El pensamiento estadístico permite distinguir variación común de señales reales (Shewhart, Deming).' },
    { q: 'En la Industria 4.0, el principal desafío de la medición es:', o: ['Conseguir datos', 'Elegir pocos indicadores relevantes y usarlos bien para decidir', 'Comprar más sensores', 'Eliminar los indicadores financieros'], a: 1, e: 'Hoy abundan los datos; el reto es la relevancia, la calidad y el uso para decidir.' },
  ]
},

m2: {
  num: 2, title: 'OKR: objetivos que movilizan a la organización',
  sub: 'Cómo se redactan, se califican y se combinan los objetivos y resultados clave.',
  outcomes: ['Redactar y calificar OKR, y distinguirlas de los KPI.'],
  lectura: `
<h2>2.1 Definición</h2>
<p>Las <strong>OKR</strong> (<em>Objectives and Key Results</em>) son un método de definición y seguimiento de metas creado por Andy Grove en Intel en los años setenta y llevado a Google por John Doerr en 1999. Una OKR tiene dos partes:</p>
<div class="grid g2">
<div class="card"><h3>🎯 Objetivo (O)</h3><p><strong>Qué</strong> queremos lograr. Es cualitativo, inspirador, significativo y orientado a la acción. Debe entenderse sin explicación.</p><p class="small muted">Ej.: “Convertirnos en la opción favorita de café de especialidad en Medellín”.</p></div>
<div class="card"><h3>📏 Resultados clave (KR)</h3><p><strong>Cómo sabremos</strong> que lo logramos. Son 2 a 5 resultados medibles, con valor de partida, valor objetivo y fecha. Describen resultados, no tareas.</p><p class="small muted">Ej.: “Aumentar la tasa de recompra a 90 días de 22 % a 35 % al 31 de marzo”.</p></div>
</div>
<div class="callout amber"><strong>Regla de oro</strong>Si un “resultado clave” se puede marcar como hecho sin que nada cambie para el cliente o el negocio, probablemente es una <em>tarea</em> (iniciativa), no un KR.</div>

<h2>2.2 Los cuatro “superpoderes” según Doerr</h2>
<ol>
<li><strong>Foco y compromiso</strong> con pocas prioridades (3–5 objetivos por ciclo).</li>
<li><strong>Alineación</strong> y conexión del trabajo de equipos con la estrategia, de forma transparente.</li>
<li><strong>Seguimiento</strong> de la responsabilidad mediante revisiones frecuentes.</li>
<li><strong>Estiramiento</strong> (stretch) para lograr lo que parecía imposible.</li>
</ol>

<h2>2.3 OKR comprometidas vs. aspiracionales</h2>
<div class="table-wrap"><table>
<tr><th></th><th>Comprometidas</th><th>Aspiracionales</th></tr>
<tr><td>Expectativa</td><td>Cumplir al 100 %.</td><td>Logro parcial esperado; ~0,6–0,7 se considera buen desempeño.</td></tr>
<tr><td>Uso</td><td>Compromisos con clientes, regulatorios, operación crítica.</td><td>Innovación, crecimiento, transformación.</td></tr>
<tr><td>Si no se logra</td><td>Requiere explicación y plan de recuperación.</td><td>Se aprende y se ajusta el siguiente ciclo.</td></tr>
</table></div>

<h2>2.4 Calificación de OKR</h2>
<p>Al cierre del ciclo (usualmente trimestral) cada KR se califica entre 0,0 y 1,0 y el objetivo toma el promedio. Una convención frecuente:</p>
<p><span class="sem r"><i></i>0,0–0,3</span> no hubo avance real · <span class="sem y"><i></i>0,4–0,6</span> avance, pero sin llegar · <span class="sem g"><i></i>0,7–1,0</span> se logró.</p>
<span class="formula">Avance KR = (Valor actual − Valor inicial) / (Valor objetivo − Valor inicial)</span>

<h2>2.5 OKR y KPI: ¿en qué se diferencian?</h2>
<div class="table-wrap"><table>
<tr><th>KPI</th><th>OKR</th></tr>
<tr><td>Monitorea la <strong>salud</strong> permanente del negocio (el “tablero del carro”).</td><td>Impulsa un <strong>cambio</strong> o mejora deliberada en un período (el “GPS” hacia un nuevo destino).</td></tr>
<tr><td>Continuo, sin fecha de fin.</td><td>Ciclos definidos (trimestre, semestre).</td></tr>
<tr><td>Se espera mantenerlo en rango.</td><td>Se espera mover la aguja.</td></tr>
</table></div>
<p>Son complementarios: cuando un KPI sale de rango o la estrategia exige mejorarlo, se convierte en un <strong>resultado clave</strong> de una OKR.</p>

<h2>2.6 Errores frecuentes</h2>
<ul>
<li>Demasiadas OKR (más de 5 objetivos diluyen el foco).</li>
<li>KR redactados como tareas (“lanzar la app”, “hacer 3 capacitaciones”).</li>
<li>Metas conservadoras (<em>sandbagging</em>) para asegurar el bono.</li>
<li>Atar directamente la remuneración a la calificación de OKR: desincentiva la ambición. Doerr recomienda separarlas.</li>
<li>Definirlas y olvidarlas hasta el cierre: sin revisiones semanales no hay aprendizaje.</li>
</ul>
<p class="cite">Referencias: Grove (1983); Doerr (2018); Niven y Lamorte (2016); Wodtke (2016).</p>`,
  quiz: [
    { q: '¿Cuál es la estructura correcta de una OKR?', o: ['Un KPI con su meta', 'Un objetivo cualitativo y 2–5 resultados clave medibles', 'Una lista de tareas con responsables', 'Un presupuesto trimestral'], a: 1, e: 'El objetivo dice qué; los KR dicen cómo sabremos que lo logramos.' },
    { q: '¿Cuál de estos es un buen resultado clave?', o: ['Lanzar la nueva tienda virtual', 'Hacer 4 reuniones con clientes', 'Aumentar la conversión de la tienda virtual de 1,2 % a 2,0 % al 30 de junio', 'Mejorar la experiencia del cliente'], a: 2, e: 'Es medible, tiene punto de partida, objetivo y fecha, y describe un resultado, no una actividad.' },
    { q: 'En una OKR aspiracional, una calificación de 0,7 se interpreta como:', o: ['Fracaso', 'Buen desempeño', 'Meta demasiado fácil', 'Error de medición'], a: 1, e: 'En OKR aspiracionales se espera un logro parcial; 0,6–0,7 suele considerarse éxito.' },
    { q: 'Un KR partió en 40, el objetivo es 60 y hoy vale 52. Su avance es:', o: ['0,87', '0,60', '0,52', '0,80'], a: 1, e: '(52 − 40) / (60 − 40) = 12 / 20 = 0,60.' },
    { q: 'La principal diferencia entre KPI y OKR es que:', o: ['Los KPI son cualitativos', 'Los KPI monitorean la salud continua; las OKR impulsan cambios en ciclos definidos', 'Las OKR solo sirven en tecnología', 'No hay diferencia'], a: 1, e: 'Son complementarias: un KPI puede volverse KR cuando se decide mejorarlo.' },
    { q: '¿Por qué se recomienda no atar la remuneración directamente a la calificación de OKR?', o: ['Porque es ilegal', 'Porque incentiva metas conservadoras y reduce la ambición', 'Porque las OKR no se pueden medir', 'Porque lo prohíbe la norma ISO'], a: 1, e: 'El vínculo directo empuja a las personas a proponer metas fáciles (sandbagging).' },
  ]
},

m3: {
  num: 3, title: 'Propósitos de la medición y conversaciones de desempeño',
  sub: 'Para qué medir, qué priorizar y cómo convertir los datos en conversaciones útiles (CFR).',
  outcomes: ['Elegir qué medir según el propósito y planear conversaciones de seguimiento.'],
  lectura: `
<h2>3.1 Propósitos distintos, indicadores distintos</h2>
<p>Robert Behn (2003) advirtió que no existe “el” indicador perfecto: cada propósito exige medidas diferentes. Adaptado al sector privado:</p>
<div class="table-wrap"><table>
<tr><th>Propósito</th><th>Pregunta que responde</th><th>Ejemplo</th></tr>
<tr><td>Evaluar</td><td>¿Qué tan bien lo estamos haciendo?</td><td>Margen EBITDA vs. sector</td></tr>
<tr><td>Controlar</td><td>¿Se cumple el estándar?</td><td>% pedidos con error</td></tr>
<tr><td>Presupuestar</td><td>¿Dónde invertir el próximo peso?</td><td>ROI por canal de marketing</td></tr>
<tr><td>Motivar</td><td>¿Qué reto nos moviliza?</td><td>KR aspiracional de ventas</td></tr>
<tr><td>Comunicar / promover</td><td>¿Qué contamos a socios y clientes?</td><td>NPS, huella de carbono</td></tr>
<tr><td>Celebrar</td><td>¿Qué logro merece reconocimiento?</td><td>Hito de 100 días sin accidentes</td></tr>
<tr><td>Aprender</td><td>¿Qué funciona y qué no?</td><td>Prueba A/B de precios</td></tr>
<tr><td>Mejorar</td><td>¿Qué acción cambia el resultado?</td><td>Tiempo de ciclo por etapa del proceso</td></tr>
</table></div>

<h2>3.2 De la estrategia a los factores críticos de éxito</h2>
<p>La metodología clásica para el contexto latinoamericano (Beltrán Jaramillo) parte de los <strong>objetivos y estrategias</strong>, identifica los <strong>factores críticos de éxito</strong> (aquello que, si sale bien, asegura el resultado) y solo entonces define indicadores para cada factor. Medir “lo que es fácil de medir” en lugar de lo que importa es el error más común.</p>
<ol>
<li>Contar con objetivos y estrategias claras.</li>
<li>Identificar factores críticos de éxito.</li>
<li>Establecer indicadores para cada factor.</li>
<li>Determinar, para cada indicador, estado, umbral y rango de gestión.</li>
<li>Diseñar la medición: fuentes, frecuencia, presentación, responsables.</li>
<li>Determinar y asignar recursos.</li>
<li>Medir, probar y ajustar el sistema.</li>
<li>Estandarizar y formalizar.</li>
<li>Mantener y mejorar continuamente.</li>
</ol>

<h2>3.3 Diseño de OKR paso a paso</h2>
<ol>
<li><strong>Parte de la estrategia</strong>: misión, visión y prioridades del año.</li>
<li><strong>Elige 3–5 objetivos</strong> para el ciclo. Pregunta: “¿qué es lo más importante en los próximos 90 días?”.</li>
<li><strong>Redacta 2–5 KR por objetivo</strong> con verbo de resultado (aumentar, reducir, alcanzar), métrica, valor inicial → valor objetivo y fecha.</li>
<li><strong>Combina KR de resultado y de calidad</strong> (pareados) para evitar efectos indeseados: “+ ventas” junto a “devoluciones ≤ 3 %”.</li>
<li><strong>Alinea en ambas direcciones</strong>: cerca del 50–60 % de las OKR de equipos puede surgir de abajo hacia arriba; el resto se despliega desde la dirección.</li>
<li><strong>Define iniciativas</strong> (tareas y proyectos) separadas de los KR.</li>
<li><strong>Agenda las revisiones</strong>: check-in semanal, revisión de mitad de ciclo, cierre y retrospectiva.</li>
</ol>

<h2>3.4 CFR: Conversaciones, Feedback y Reconocimiento</h2>
<p>Doerr presenta las CFR como la “voz humana” de las OKR. Los números dicen <em>qué</em> pasa; las conversaciones explican <em>por qué</em> y <em>qué hacer</em>.</p>
<div class="grid g3">
<div class="card"><h3>💬 Conversaciones</h3><p class="small">Diálogos frecuentes entre líder y colaborador (1:1) sobre metas, avance, obstáculos, desarrollo y bienestar. Mínimo mensuales, idealmente semanales o quincenales.</p></div>
<div class="card"><h3>🔁 Feedback</h3><p class="small">Comunicación bidireccional y entre pares, específica y oportuna, para evaluar avances y orientar mejoras. Se apoya en datos, no en juicios sobre la persona.</p></div>
<div class="card"><h3>🏅 Reconocimiento</h3><p class="small">Expresión de aprecio por contribuciones grandes y pequeñas, específica, frecuente y vinculada a los objetivos y valores.</p></div>
</div>
<div class="callout"><strong>De la evaluación anual a la gestión continua del desempeño</strong>Las CFR reemplazan (o complementan) la evaluación anual por ciclos cortos de conversación apoyados en indicadores. Así, el tablero de semáforos se convierte en un punto de partida para conversar, no en un instrumento de castigo.</div>
<p class="cite">Referencias: Behn (2003); Beltrán Jaramillo (2000); Doerr (2018); Niven y Lamorte (2016).</p>`,
  quiz: [
    { q: 'Según Behn, ¿por qué no existe un único indicador “perfecto”?', o: ['Porque los datos siempre tienen errores', 'Porque cada propósito de medición (controlar, aprender, motivar…) requiere medidas distintas', 'Porque los indicadores cambian cada año', 'Porque solo los KPI financieros son válidos'], a: 1, e: 'Different purposes require different measures (Behn, 2003).' },
    { q: 'En la metodología de Beltrán, ¿qué se identifica ANTES de definir los indicadores?', o: ['El software de BI', 'Los factores críticos de éxito', 'El salario variable', 'El formato del tablero'], a: 1, e: 'Objetivos → factores críticos de éxito → indicadores.' },
    { q: '¿Qué representan las CFR en el sistema de Doerr?', o: ['Un tipo de KPI financiero', 'La dimensión humana: conversaciones, feedback y reconocimiento que dan vida a las OKR', 'Un software de gestión', 'Un formato de ficha técnica'], a: 1, e: 'Las CFR son el mecanismo de gestión continua del desempeño.' },
    { q: 'Para evitar que “aumentar ventas” deteriore la calidad, conviene:', o: ['Eliminar el KR de ventas', 'Parear el KR con otro de calidad, como devoluciones ≤ 3 %', 'Medir solo trimestralmente', 'Subir la comisión'], a: 1, e: 'Los indicadores pareados (Grove) equilibran efectos y contraefectos.' },
    { q: 'Un feedback efectivo basado en indicadores debe ser:', o: ['Anual y general', 'Específico, oportuno y apoyado en datos observables', 'Anónimo siempre', 'Centrado en la personalidad'], a: 1, e: 'El feedback se centra en hechos y comportamientos, no en juicios sobre la persona.' },
  ]
},

m4: {
  num: 4, title: 'KPI: tipos, criterios de calidad y ficha técnica',
  sub: 'Cómo seleccionar, clasificar y documentar los indicadores clave.',
  outcomes: ['Diseñar KPI con criterios SMART y CREMA y documentarlos en una ficha técnica.'],
  lectura: `
<h2>4.1 ¿Qué es un KPI?</h2>
<p>Un <strong>KPI</strong> (<em>Key Performance Indicator</em>) es un indicador que se considera <strong>clave</strong> porque refleja el desempeño en un factor crítico de éxito para la estrategia. No todo indicador es KPI: la palabra “clave” exige escasez. David Parmenter sugiere que una organización necesita alrededor de 10 KPI, 10 indicadores clave de resultado y hasta 80 indicadores de resultado y de desempeño.</p>

<h2>4.2 Las cuatro familias de Parmenter</h2>
<div class="table-wrap"><table>
<tr><th>Tipo</th><th>Qué dice</th><th>Ejemplo</th><th>Audiencia</th></tr>
<tr><td><strong>KRI</strong> · Indicador clave de resultado</td><td>Cómo nos fue en una perspectiva (resumen de muchos equipos).</td><td>Rentabilidad neta, satisfacción de clientes, ROCE.</td><td>Junta directiva</td></tr>
<tr><td><strong>RI</strong> · Indicador de resultado</td><td>Qué se logró (a menudo financiero).</td><td>Ventas de ayer de un canal.</td><td>Gerencias</td></tr>
<tr><td><strong>PI</strong> · Indicador de desempeño</td><td>Qué hacer (actividad no financiera de un equipo).</td><td>% llamadas atendidas en &lt; 30 s.</td><td>Equipos</td></tr>
<tr><td><strong>KPI</strong></td><td>Qué hacer para aumentar el desempeño de forma drástica.</td><td>Vuelos con retraso de más de 2 h (caso British Airways).</td><td>Dirección y equipos, con alta frecuencia</td></tr>
</table></div>
<p>Para Parmenter, un KPI “ganador” suele ser no financiero, medido con frecuencia (diaria/semanal), seguido por la alta dirección, entendible por todo el personal sobre qué acción tomar, atribuible a un equipo, con impacto significativo y que incentiva la acción adecuada.</p>

<h2>4.3 Indicadores adelantados y rezagados</h2>
<div class="grid g2">
<div class="card"><h3>⏪ Rezagados (lagging)</h3><p class="small">Miden el resultado al final del período; confirman lo que ya pasó. Ej.: utilidad neta, rotación de personal anual, ventas del trimestre.</p></div>
<div class="card"><h3>⏩ Adelantados (leading)</h3><p class="small">Miden impulsores que anticipan el resultado futuro y se pueden influir hoy. Ej.: oportunidades calificadas en el embudo, horas de capacitación, mantenimiento preventivo cumplido.</p></div>
</div>
<div class="callout amber"><strong>Buena práctica</strong>Combina en tu tablero indicadores rezagados (resultados) con adelantados (impulsores). Un tablero solo con rezagados es como conducir mirando por el retrovisor.</div>

<h2>4.4 Otras clasificaciones útiles</h2>
<ul>
<li><strong>Por la dimensión del desempeño</strong>: eficacia, eficiencia, efectividad, calidad, productividad, economía.</li>
<li><strong>Por nivel</strong>: estratégicos (dirección), tácticos (áreas), operativos (procesos y equipos).</li>
<li><strong>Por perspectiva del CMI</strong>: financiera, clientes, procesos internos, aprendizaje y crecimiento.</li>
<li><strong>Por forma de cálculo</strong>: valor absoluto, porcentaje, razón, tasa, promedio, índice compuesto.</li>
<li><strong>Por sentido</strong>: creciente (más es mejor), decreciente (menos es mejor) o de rango (ni mucho ni poco, como inventario).</li>
</ul>

<h2>4.5 Diseño de KPI: criterios de calidad</h2>
<div class="grid g2">
<div class="card"><h3>SMART (Doran, 1981)</h3><ul class="small"><li><b>S</b>pecific – Específico</li><li><b>M</b>easurable – Medible</li><li><b>A</b>chievable – Alcanzable</li><li><b>R</b>elevant – Relevante</li><li><b>T</b>ime-bound – Con plazo</li></ul></div>
<div class="card"><h3>CREMA (Kusek y Rist, Banco Mundial, 2004)</h3><ul class="small"><li><b>C</b>laro – preciso e inequívoco</li><li><b>R</b>elevante – apropiado al objetivo</li><li><b>E</b>conómico – costo razonable de obtención</li><li><b>M</b>onitoreable – verificable por terceros</li><li><b>A</b>decuado – base suficiente para valorar el desempeño</li></ul></div>
</div>

<h2>4.6 La ficha técnica del indicador</h2>
<p>La ficha técnica (u “hoja de vida”) documenta el indicador para que cualquiera lo calcule igual y lo interprete igual. Componentes mínimos:</p>
<div class="table-wrap"><table>
<tr><th>Bloque</th><th>Campos</th></tr>
<tr><td>Identificación</td><td>Código, nombre, objetivo estratégico / factor crítico al que responde, perspectiva, proceso.</td></tr>
<tr><td>Definición</td><td>Descripción, qué mide y para qué, tipo (eficacia/eficiencia…; adelantado/rezagado).</td></tr>
<tr><td>Cálculo</td><td>Fórmula, variables (numerador, denominador), unidad de medida, sentido.</td></tr>
<tr><td>Referentes</td><td>Línea base (valor y fecha), meta (valor y fecha), umbrales del semáforo.</td></tr>
<tr><td>Operación</td><td>Frecuencia de medición y de reporte, fuente de datos, responsable de medir, responsable de analizar, usuarios.</td></tr>
<tr><td>Análisis</td><td>Interpretación, limitaciones, posibles efectos no deseados, indicador pareado.</td></tr>
</table></div>
<p>👉 Practica con el <a href="#/disenador">Diseñador de KPI</a>, que genera la ficha automáticamente y la evalúa con SMART y CREMA.</p>
<p class="cite">Referencias: Parmenter (2019); Marr (2012); Doran (1981); Kusek y Rist (2004); DNP – Instructivo ficha técnica de indicadores.</p>`,
  quiz: [
    { q: 'Según Parmenter, ¿cuál es una característica típica de un KPI “ganador”?', o: ['Siempre es financiero', 'Se mide una vez al año', 'Es no financiero, se mide con frecuencia y deja claro qué acción tomar', 'Solo lo entiende el área financiera'], a: 2, e: 'Los KPI ganadores son frecuentes, accionables y atribuibles a un equipo.' },
    { q: '“Número de oportunidades calificadas en el embudo de ventas” es un indicador:', o: ['Rezagado', 'Adelantado', 'Financiero de resultado', 'De rango'], a: 1, e: 'Anticipa las ventas futuras y se puede influir hoy.' },
    { q: 'En CREMA, la “E” significa:', o: ['Específico', 'Eficaz', 'Económico', 'Estratégico'], a: 2, e: 'Económico: el costo de obtener el dato debe ser razonable frente a su utilidad.' },
    { q: 'El “nivel de inventario en días” suele ser un indicador de sentido:', o: ['Creciente', 'Decreciente', 'De rango (ni muy alto ni muy bajo)', 'Neutro'], a: 2, e: 'Demasiado inventario inmoviliza capital; muy poco causa quiebres de stock.' },
    { q: '¿Qué campo de la ficha técnica evita que dos personas calculen distinto el mismo indicador?', o: ['El nombre', 'La fórmula con definición precisa de variables y fuente', 'El color del semáforo', 'El usuario'], a: 1, e: 'La fórmula, las variables y la fuente estandarizan el cálculo.' },
    { q: 'Una KRI (indicador clave de resultado) es especialmente útil para:', o: ['Gestionar el trabajo diario del equipo', 'Informar a la junta directiva cómo le fue a la organización en una perspectiva', 'Medir la productividad individual', 'Reemplazar los KPI'], a: 1, e: 'Las KRI resumen el resultado de muchos equipos; no dicen qué hacer.' },
  ]
},

m5: {
  num: 5, title: 'Métricas esenciales de la empresa',
  sub: 'Indicadores financieros, operativos, comerciales, de clientes y de tecnología.',
  outcomes: ['Calcular e interpretar métricas de uso frecuente en la empresa.'],
  lectura: `
<h2>5.1 Antes de calcular: tres preguntas</h2>
<ol>
<li><strong>¿Qué decisión va a apoyar este número?</strong> Si nadie hará nada distinto según el resultado, no vale la pena calcularlo.</li>
<li><strong>¿Con qué lo comparo?</strong> Meta, línea base, período anterior, presupuesto o referente del sector.</li>
<li><strong>¿El dato es confiable?</strong> Fuente única, definición estable, corte de fechas claro.</li>
</ol>

<h2>5.2 Rentabilidad, liquidez y endeudamiento</h2>
<p>Miden la capacidad de la empresa para generar valor y mantenerse solvente. Se agrupan en rentabilidad (márgenes, ROA, ROE), liquidez (razón corriente, prueba ácida), endeudamiento y actividad (rotación de cartera e inventario). El <strong>modelo DuPont</strong> descompone el ROE en tres palancas:</p>
<span class="formula">ROE = Margen neto × Rotación de activos × Apalancamiento = (UN/Ventas) × (Ventas/Activos) × (Activos/Patrimonio)</span>
<p>Así, una gerencia puede saber si su rentabilidad depende del precio, de la eficiencia en el uso de activos o de la deuda.</p>

<h2>5.3 Operación y logística</h2>
<p>Miden eficiencia, calidad y confiabilidad de los procesos: <strong>OEE</strong> (eficiencia global de equipos = disponibilidad × rendimiento × calidad), <strong>OTIF</strong> (entregas a tiempo y completas), rotación de inventarios, tasa de defectos, tiempo de ciclo y productividad laboral.</p>

<h2>5.4 Ventas</h2>
<p>Cumplimiento de cuota, crecimiento de ventas, ticket promedio, tasa de conversión del embudo, tasa de cierre, ciclo de venta, participación de mercado.</p>

<h2>5.5 Clientes y mercadeo</h2>
<p>Costo de adquisición de clientes (<strong>CAC</strong>), valor del ciclo de vida (<strong>LTV/CLV</strong>), relación LTV/CAC (referencia frecuente: ≥ 3), <strong>churn</strong> o tasa de abandono, <strong>NPS</strong> (Net Promoter Score, Reichheld 2003) y retorno de la inversión en marketing (ROMI).</p>

<h2>5.6 Tecnología</h2>
<p>Disponibilidad de servicios, tiempo medio de recuperación (MTTR), tiempo medio entre fallas (MTBF), cumplimiento de ANS/SLA, y las métricas DORA para equipos de software: frecuencia de despliegue, tiempo de entrega de cambios, tasa de fallas en cambios y tiempo de restauración.</p>

<div class="callout amber"><strong>Cuidado con la “métrica de vanidad”</strong>Seguidores en redes, visitas al sitio o número de reuniones suenan bien pero rara vez se traducen en decisiones. Prefiere métricas que conecten con ingresos, costos, riesgo o experiencia del cliente.</div>
<p>👉 En la pestaña <em>Práctica</em> encontrarás una calculadora con más de 25 métricas, su fórmula, interpretación y semáforo.</p>
<p class="cite">Referencias: Marr (2012); Parmenter (2019); Nakajima (1988); Reichheld (2003); Forsgren, Humble y Kim (2018).</p>`,
  quiz: [
    { q: 'Una empresa tiene ventas por $1.000 millones y utilidad neta de $80 millones. Su margen neto es:', o: ['8 %', '12,5 %', '80 %', '0,8 %'], a: 0, e: 'Margen neto = UN / Ventas = 80/1.000 = 8 %.' },
    { q: 'El OEE se calcula como:', o: ['Disponibilidad + rendimiento + calidad', 'Disponibilidad × rendimiento × calidad', 'Unidades buenas / horas', 'Ventas / activos'], a: 1, e: 'OEE = D × R × C. Un OEE de 85 % suele citarse como clase mundial.' },
    { q: 'Si el LTV de un cliente es $900.000 y el CAC es $450.000, la relación LTV/CAC es 2. Esto sugiere:', o: ['Un modelo muy rentable', 'Que la adquisición es costosa frente al valor del cliente; conviene revisarla (referencia ≥ 3)', 'Que hay que duplicar el gasto en publicidad', 'Nada, es irrelevante'], a: 1, e: 'Una relación menor a 3 suele indicar que se paga demasiado por cada cliente o que se retiene poco.' },
    { q: 'El modelo DuPont descompone el ROE en:', o: ['Liquidez, solvencia y actividad', 'Margen neto, rotación de activos y apalancamiento', 'Ventas, costos y gastos', 'EBITDA, impuestos e intereses'], a: 1, e: 'ROE = margen × rotación × apalancamiento.' },
    { q: '¿Cuál de estas es más probablemente una “métrica de vanidad”?', o: ['Tasa de recompra', 'Número de seguidores en redes sociales', 'Margen bruto por producto', 'Días de cartera'], a: 1, e: 'Los seguidores rara vez se conectan directamente con decisiones de negocio.' },
    { q: 'NPS = % promotores − % detractores. Si hay 55 % promotores, 30 % pasivos y 15 % detractores, el NPS es:', o: ['55', '40', '70', '25'], a: 1, e: '55 − 15 = 40. Los pasivos no se restan ni se suman.' },
  ]
},

m6: {
  num: 6, title: 'Personas, contexto y efectos de la medición',
  sub: 'Tendencias del entorno, efectos no deseados de las métricas y feedback apoyado en datos.',
  outcomes: ['Anticipar efectos no deseados de un indicador y dar feedback apoyado en datos.'],
  lectura: `
<h2>6.1 Tendencias que cambian lo que medimos</h2>
<ul>
<li><strong>Entornos VUCA/BANI</strong>: volatilidad e incertidumbre obligan a revisar metas con más frecuencia y a usar escenarios.</li>
<li><strong>Sostenibilidad y ESG</strong>: inversionistas, bancos y grandes clientes piden datos ambientales, sociales y de gobierno corporativo; las normas NIIF S1 y S2 del ISSB (2023) impulsan reportes de sostenibilidad y clima comparables.</li>
<li><strong>Transformación digital e IA</strong>: más datos en tiempo real, pero también riesgo de “infoxicación” y de automatizar malas métricas.</li>
<li><strong>Trabajo híbrido</strong>: medir resultados, no horas de conexión.</li>
<li><strong>Protección de datos</strong>: en Colombia, la Ley 1581 de 2012 (habeas data) limita el uso de datos personales en mediciones de clientes y colaboradores.</li>
</ul>

<h2>6.2 Los indicadores se interpretan entre personas</h2>
<p>Un indicador no habla solo; lo interpretan personas con intereses, emociones y relaciones de poder. El mismo 92 % puede leerse como éxito (subió) o fracaso (no llegó a 95 %). Por eso la medición necesita un <strong>contexto de confianza</strong>: <em>seguridad psicológica</em> (Edmondson, 1999) para reportar malas noticias sin miedo, criterios conocidos de antemano y espacios para discutir causas.</p>

<h2>6.3 Ley de Goodhart y efectos perversos</h2>
<div class="callout red"><strong>Ley de Goodhart (versión de Strathern)</strong>Cuando una medida se convierte en objetivo, deja de ser una buena medida.</div>
<p>Si las personas son evaluadas o premiadas por un número, buscarán mover el número… no necesariamente el resultado. Ejemplos en empresas: “tiempo de primera respuesta” que se cumple con mensajes automáticos sin resolver el caso; “tickets cerrados” que se cumplen eligiendo los fáciles; “ventas del mes” que se logran adelantando pedidos del mes siguiente.</p>
<p><strong>Antídotos</strong>:</p>
<ol>
<li><strong>Indicadores pareados</strong> (Grove): mide el efecto y su contraefecto (velocidad + calidad; ventas + devoluciones).</li>
<li>Pregunta antes de lanzar el KPI: <em>¿podría un equipo cumplir este número sin lograr el resultado que buscamos?</em></li>
<li>Combina medidas cuantitativas con conversación y juicio cualitativo.</li>
<li>Revisa periódicamente si el indicador sigue siendo relevante.</li>
<li>Separa los indicadores de aprendizaje de los de compensación.</li>
</ol>

<h2>6.4 Feedback apoyado en datos</h2>
<p>El modelo <strong>SCI</strong> (Situación – Comportamiento – Impacto, del Center for Creative Leadership) ayuda a dar feedback específico y basado en hechos:</p>
<ol>
<li><strong>Situación</strong>: cuándo y dónde, con el dato del indicador.</li>
<li><strong>Comportamiento</strong>: qué se hizo (observable, no un juicio sobre la persona).</li>
<li><strong>Impacto</strong>: qué efecto tuvo en el indicador, el cliente o el equipo.</li>
<li><strong>Pregunta y acuerdo</strong>: abre la conversación y define el siguiente paso.</li>
</ol>
<p class="small">Ej.: “En la revisión del martes (S), vi que el OTIF de la zona norte bajó de 96 % a 89 % y que los despachos se programaron sin confirmar inventario (C). Eso generó 14 pedidos incompletos y 3 reclamos de clientes clave (I). ¿Qué ves tú que esté causando esto y cómo lo resolvemos?”</p>
<p class="cite">Referencias: Goodhart (1975); Strathern (1997); Manheim (2018); Grove (1983); Edmondson (1999); Center for Creative Leadership (modelo SBI).</p>`,
  quiz: [
    { q: 'La Ley de Goodhart advierte que:', o: ['Los datos siempre son imprecisos', 'Cuando una medida se convierte en objetivo, deja de ser una buena medida', 'Hay que medir todo', 'Los indicadores no financieros son inútiles'], a: 1, e: 'Las personas optimizan el número en lugar del resultado que el número debía reflejar.' },
    { q: 'Un indicador pareado para “velocidad de atención en el call center” podría ser:', o: ['Número de llamadas', 'Tasa de resolución en primer contacto', 'Horas trabajadas', 'Número de agentes'], a: 1, e: 'Equilibra rapidez con calidad de la solución.' },
    { q: 'En el modelo SCI de feedback, la “C” se refiere a:', o: ['El carácter de la persona', 'El comportamiento observable', 'La compensación', 'El cliente'], a: 1, e: 'Se describe la conducta observable, no un juicio sobre la persona.' },
    { q: '¿Por qué importa la seguridad psicológica en un sistema de indicadores?', o: ['Porque reduce el costo de medir', 'Porque permite reportar malas noticias y discutir causas sin miedo', 'Porque elimina la necesidad de metas', 'Porque la exige la norma ISO 9001'], a: 1, e: 'Sin confianza, los equipos ocultan o maquillan los datos.' },
    { q: 'En Colombia, ¿qué norma regula la protección de datos personales que pueden usarse en indicadores de clientes o empleados?', o: ['Ley 1581 de 2012', 'Ley 100 de 1993', 'Decreto 1072 de 2015', 'Ley 80 de 1993'], a: 0, e: 'La Ley 1581 de 2012 establece el régimen general de protección de datos personales.' },
  ]
},

m7: {
  num: 7, title: 'Interpretar, desplegar y decidir con indicadores',
  sub: 'Variación, despliegue, escenarios, mapas estratégicos y medición de equipos.',
  outcomes: ['Interpretar series de datos, simular escenarios y alinear indicadores con la estrategia.'],
  lectura: `
<h2>7.1 Del dato a la acción: el ciclo de mejora</h2>
<p>Medir sin interpretar es acumular datos; interpretar sin actuar es hacer informes. El ciclo PHVA de Deming —y el numeral 9.1 de la norma ISO 9001:2015 sobre seguimiento, medición, análisis y evaluación— ordenan el proceso:</p>
<ol>
<li><strong>Planear</strong>: qué medir, cómo, cuándo y quién (ficha técnica).</li>
<li><strong>Hacer</strong>: recolectar datos de forma confiable.</li>
<li><strong>Verificar</strong>: comparar con meta y tendencia; distinguir ruido de señal.</li>
<li><strong>Actuar</strong>: decidir, corregir, estandarizar o ajustar la meta.</li>
</ol>
<h3>Ruido vs. señal: la carta de comportamiento XmR</h3>
<p>Todo proceso varía. Shewhart distinguió la <strong>variación por causas comunes</strong> (propia del sistema) de la <strong>variación por causas especiales</strong> (algo cambió). La carta XmR (valores individuales y rango móvil), divulgada por Donald Wheeler, calcula límites naturales del proceso:</p>
<span class="formula">Límites = Promedio ± 2,66 × (Promedio de rangos móviles)</span>
<p>Señales típicas: un punto fuera de los límites; 8 puntos seguidos del mismo lado del promedio; 6 puntos seguidos subiendo o bajando. Si no hay señales, reaccionar a cada variación (“¡bajó 2 puntos, hay que hacer algo!”) solo agrega ruido.</p>

<h2>7.2 Llevar la estrategia a cada equipo</h2>
<p>El despliegue (o “cascada”) conecta los indicadores estratégicos con los de áreas, procesos y equipos, de modo que cada persona vea cómo su trabajo mueve la aguja. En la tradición japonesa se llama <em>hoshin kanri</em>. Ejemplo:</p>
<ul>
<li><strong>Empresa</strong>: Margen EBITDA ≥ 18 %.</li>
<li><strong>Operaciones</strong>: costo por kilo producido ≤ $X; OEE ≥ 75 %.</li>
<li><strong>Planta – turno A</strong>: tiempo de alistamiento ≤ 25 min; merma ≤ 2 %.</li>
</ul>
<p>Un buen despliegue mantiene la lógica causa-efecto y evita que cada nivel invente indicadores desconectados.</p>

<h2>7.3 Sensibilidad y escenarios</h2>
<p>El análisis de sensibilidad pregunta: <em>si cambio una variable un X %, ¿cuánto cambia el resultado?</em> Ayuda a identificar las palancas más poderosas (por lo general precio, volumen y costo variable) y a construir escenarios pesimista, base y optimista. El gráfico de tornado ordena las variables según su impacto.</p>

<h2>7.4 Mapas estratégicos</h2>
<p>El mapa estratégico (Kaplan y Norton, 2000, 2004) representa en una página los objetivos estratégicos organizados en cuatro perspectivas y unidos por relaciones causa-efecto, de abajo hacia arriba:</p>
<ol>
<li><strong>Aprendizaje y crecimiento</strong>: personas, sistemas y cultura.</li>
<li><strong>Procesos internos</strong>: en qué debemos ser excelentes.</li>
<li><strong>Clientes</strong>: propuesta de valor que nos hace preferidos.</li>
<li><strong>Financiera</strong>: cómo creamos valor para los accionistas.</li>
</ol>
<p>Cada objetivo del mapa tiene uno o dos indicadores, metas e iniciativas: esto es el Cuadro de Mando Integral.</p>

<h2>7.5 Medir el desempeño de equipos</h2>
<ul>
<li>Mide <strong>resultados del equipo</strong> (no solo individuales) para promover colaboración.</li>
<li>Usa <strong>índices compuestos ponderados</strong> cuando un equipo tiene varios objetivos; normaliza cada indicador (cumplimiento frente a meta) antes de ponderar.</li>
<li>Incluye indicadores de <strong>salud del equipo</strong>: clima, rotación, ausentismo, cumplimiento de 1:1.</li>
<li>Para equipos de tecnología, las métricas DORA miden desempeño del flujo de entrega.</li>
</ul>
<span class="formula">Índice del equipo = Σ (peso<sub>i</sub> × min(cumplimiento<sub>i</sub>, tope))</span>
<p class="cite">Referencias: Deming (1986); Shewhart (1931); Wheeler (2000); ISO 9001:2015; Kaplan y Norton (2000, 2004); Akao (1991); Forsgren et al. (2018).</p>`,
  quiz: [
    { q: 'En una carta XmR, los límites naturales del proceso se calculan como:', o: ['Promedio ± 3 × desviación de los datos', 'Promedio ± 2,66 × promedio de rangos móviles', 'Meta ± 10 %', 'Máximo y mínimo históricos'], a: 1, e: 'La constante 2,66 convierte el rango móvil promedio en límites aproximados de 3 sigma.' },
    { q: 'Ocho puntos seguidos por encima del promedio en una carta de control indican:', o: ['Variación común', 'Una señal: probablemente algo cambió en el proceso', 'Un error de cálculo', 'Que hay que bajar la meta'], a: 1, e: 'Es una regla clásica de detección de causas especiales.' },
    { q: 'En el mapa estratégico, la lógica causa-efecto suele ir:', o: ['De la perspectiva financiera hacia aprendizaje', 'De aprendizaje y crecimiento → procesos → clientes → financiera', 'De clientes a proveedores', 'No tiene dirección'], a: 1, e: 'Las capacidades habilitan procesos excelentes que satisfacen clientes y generan resultados financieros.' },
    { q: 'El análisis de sensibilidad sirve principalmente para:', o: ['Calcular impuestos', 'Identificar qué variables tienen mayor impacto en el resultado', 'Diseñar el logo del tablero', 'Reemplazar la ficha técnica'], a: 1, e: 'Muestra las palancas más poderosas y ayuda a construir escenarios.' },
    { q: 'Antes de ponderar indicadores en un índice compuesto de equipo se debe:', o: ['Sumar los valores brutos', 'Normalizarlos (p. ej., % de cumplimiento frente a la meta)', 'Eliminar los no financieros', 'Elevarlos al cuadrado'], a: 1, e: 'Sin normalizar, se mezclarían unidades distintas (%, días, pesos).' },
    { q: 'El despliegue de indicadores (hoshin kanri) busca:', o: ['Que cada área invente sus métricas', 'Conectar los indicadores estratégicos con los de áreas y equipos manteniendo la lógica causa-efecto', 'Tener más indicadores', 'Reemplazar las OKR'], a: 1, e: 'Cada persona debe ver cómo su trabajo contribuye a la estrategia.' },
  ]
}
};

/* ===== Literatura base ===== */
const BIBLIO = [
  { g: 'Fundamentos de indicadores de gestión', items: [
    { r: 'Beltrán Jaramillo, J. M. (2000; 2.ª ed. 2010). <em>Indicadores de gestión: herramientas para lograr la competitividad</em>. 3R Editores.', w: 'Referente latinoamericano. Propone una metodología de 9 etapas que parte de objetivos y factores críticos de éxito.' },
    { r: 'Uribe Macías, M. E. y Reinoso Lastra, J. F. (2013). <em>Sistema de indicadores de gestión</em>. Ediciones de la U.', w: 'Texto colombiano con enfoque práctico de sistemas de indicadores y perspectivas del CMI.' },
    { r: 'Taylor, F. W. (1911). <em>The Principles of Scientific Management</em>. Harper & Brothers.', w: 'Origen de la medición sistemática del trabajo (tiempos, movimientos, estándares).' },
    { r: 'Drucker, P. F. (1954). <em>The Practice of Management</em>. Harper & Row.', w: 'Introduce la dirección por objetivos (APO/MBO), antecedente directo de las OKR.' },
    { r: 'Schwab, K. (2016). <em>The Fourth Industrial Revolution</em>. World Economic Forum.', w: 'Marco para entender la medición en tiempo real, IoT, IA y datos masivos.' },
    { r: 'Departamento Administrativo de la Función Pública (2018). <em>Guía para la construcción y análisis de indicadores de gestión</em> (versión 4). Bogotá.', w: 'Guía colombiana con definiciones y fórmulas de eficiencia, eficacia y efectividad; útil también en la empresa privada.', u: 'https://funcionpublica.gov.co/eva/admon/files/empresas/ZW1wcmVzYV83Ng==/archivos/1525712077_6572b9cffc94df5d480a1977aded480c.pdf' },
    { r: 'Shewhart, W. A. (1931). <em>Economic Control of Quality of Manufactured Product</em>. Van Nostrand.', w: 'Origen de las cartas de control y de la distinción entre variación común y especial.' },
  ]},
  { g: 'OKR y gestión continua del desempeño (CFR)', items: [
    { r: 'Doerr, J. (2018). <em>Measure What Matters: How Google, Bono, and the Gates Foundation Rock the World with OKRs</em>. Portfolio/Penguin. (Ed. en español: <em>Mide lo que importa</em>, Conecta, 2019).', w: 'Texto central del curso: OKR, sus cuatro superpoderes y las CFR (Conversaciones, Feedback y Reconocimiento).', u: 'https://www.whatmatters.com/' },
    { r: 'Grove, A. S. (1983). <em>High Output Management</em>. Random House.', w: 'Origen de las OKR en Intel y de la idea de indicadores pareados.' },
    { r: 'Niven, P. R. y Lamorte, B. (2016). <em>Objectives and Key Results: Driving Focus, Alignment, and Engagement with OKRs</em>. Wiley.', w: 'Guía práctica de implementación: ciclos, redacción y errores comunes.' },
    { r: 'Wodtke, C. (2016). <em>Radical Focus: Achieving Your Most Important Goals with Objectives and Key Results</em>. Cucina Media.', w: 'Fábula de negocio muy útil para clase; propone rituales semanales de seguimiento.' },
  ]},
  { g: 'KPI y Cuadro de Mando Integral', items: [
    { r: 'Kaplan, R. S. y Norton, D. P. (1992). The Balanced Scorecard—Measures that drive performance. <em>Harvard Business Review, 70</em>(1), 71–79.', w: 'Artículo fundacional del CMI y sus cuatro perspectivas.', u: 'https://hbr.org/1992/01/the-balanced-scorecard-measures-that-drive-performance-2' },
    { r: 'Kaplan, R. S. y Norton, D. P. (1996). <em>The Balanced Scorecard: Translating Strategy into Action</em>. Harvard Business School Press.', w: 'Desarrolla el CMI como sistema de gestión estratégica.' },
    { r: 'Kaplan, R. S. y Norton, D. P. (2000). Having trouble with your strategy? Then map it. <em>Harvard Business Review, 78</em>(5), 167–176.', w: 'Introduce la plantilla del mapa estratégico.', u: 'https://hbr.org/2000/09/having-trouble-with-your-strategy-then-map-it' },
    { r: 'Kaplan, R. S. y Norton, D. P. (2004). <em>Strategy Maps: Converting Intangible Assets into Tangible Outcomes</em>. Harvard Business School Press.', w: 'Profundiza en relaciones causa-efecto y activos intangibles.' },
    { r: 'Parmenter, D. (2019). <em>Key Performance Indicators: Developing, Implementing, and Using Winning KPIs</em> (4.ª ed.). Wiley.', w: 'Distingue KRI, RI, PI y KPI; siete características de los KPI ganadores.' },
    { r: 'Marr, B. (2012). <em>Key Performance Indicators (KPI): The 75 Measures Every Manager Needs to Know</em>. FT Publishing.', w: 'Catálogo de métricas financieras, de clientes, procesos, personas y sostenibilidad con fórmulas.' },
    { r: 'Doran, G. T. (1981). There’s a S.M.A.R.T. way to write management’s goals and objectives. <em>Management Review, 70</em>(11), 35–36.', w: 'Origen del criterio SMART.' },
    { r: 'Kusek, J. Z. y Rist, R. C. (2004). <em>Ten Steps to a Results-Based Monitoring and Evaluation System</em>. Banco Mundial.', w: 'Criterios CREMA para seleccionar indicadores; aplicable también al sector privado.', u: 'https://openknowledge.worldbank.org/handle/10986/14926' },
    { r: 'Departamento Nacional de Planeación – DNP (s. f.). <em>Instructivo para el diligenciamiento de la ficha técnica de indicadores</em>. Bogotá.', w: 'Formato colombiano de ficha técnica: línea base, tipo de acumulación, metas, fuentes.', u: 'https://colaboracion.dnp.gov.co/CDT/Desarrollo%20Territorial/Portal%20Territorial/KitSeguimiento/unidad%203/Instructivo%20Ficha%20Tecnica.pdf' },
  ]},
  { g: 'Métricas especializadas', items: [
    { r: 'Gitman, L. J. y Zutter, C. J. (2016). <em>Principios de administración financiera</em> (14.ª ed.). Pearson.', w: 'Razones financieras de rentabilidad, liquidez, endeudamiento y actividad.' },
    { r: 'Nakajima, S. (1988). <em>Introduction to TPM: Total Productive Maintenance</em>. Productivity Press.', w: 'Origen del indicador OEE.' },
    { r: 'Reichheld, F. F. (2003). The one number you need to grow. <em>Harvard Business Review, 81</em>(12), 46–54.', w: 'Presenta el Net Promoter Score (NPS).' },
    { r: 'Forsgren, N., Humble, J. y Kim, G. (2018). <em>Accelerate: The Science of Lean Software and DevOps</em>. IT Revolution.', w: 'Métricas DORA para equipos de tecnología.' },
  ]},
  { g: 'Interpretación, contexto y liderazgo', items: [
    { r: 'Behn, R. D. (2003). Why measure performance? Different purposes require different measures. <em>Public Administration Review, 63</em>(5), 586–606.', w: 'Ocho propósitos de la medición; muy útil también en empresas.' },
    { r: 'Goodhart, C. A. E. (1975). Problems of monetary management: The U.K. experience. <em>Papers in Monetary Economics</em>, Reserve Bank of Australia.', w: 'Origen de la Ley de Goodhart.' },
    { r: 'Strathern, M. (1997). ‘Improving ratings’: Audit in the British university system. <em>European Review, 5</em>(3), 305–321.', w: 'Formulación popular de la Ley de Goodhart.' },
    { r: 'Manheim, D. (2018). <em>Building less flawed metrics: Dodging Goodhart and Campbell’s laws</em>. MPRA Paper 98288.', w: 'Estrategias para diseñar métricas menos manipulables.', u: 'https://mpra.ub.uni-muenchen.de/98288/' },
    { r: 'Edmondson, A. (1999). Psychological safety and learning behavior in work teams. <em>Administrative Science Quarterly, 44</em>(2), 350–383.', w: 'Seguridad psicológica: base para conversaciones honestas sobre indicadores.' },
    { r: 'Wheeler, D. J. (2000). <em>Understanding Variation: The Key to Managing Chaos</em> (2.ª ed.). SPC Press.', w: 'Carta XmR y lectura estadística de indicadores de gestión.' },
    { r: 'Deming, W. E. (1986). <em>Out of the Crisis</em>. MIT Press.', w: 'Ciclo PHVA, variación y críticas a la gestión por números.' },
    { r: 'ICONTEC (2015). <em>NTC-ISO 9001:2015 Sistemas de gestión de la calidad. Requisitos</em> (numeral 9.1).', w: 'Requisito de seguimiento, medición, análisis y evaluación.' },
    { r: 'Akao, Y. (Ed.). (1991). <em>Hoshin Kanri: Policy Deployment for Successful TQM</em>. Productivity Press.', w: 'Despliegue de objetivos e indicadores en cascada.' },
    { r: 'Center for Creative Leadership (s. f.). <em>Use Situation-Behavior-Impact (SBI) to understand intent</em>. CCL.', w: 'Modelo de feedback situación–comportamiento–impacto.' },
    { r: 'IFRS Foundation (2023). <em>NIIF S1 Requerimientos generales para la información financiera a revelar relacionada con la sostenibilidad</em> y <em>NIIF S2 Información a revelar relacionada con el clima</em>. ISSB.', w: 'Marco internacional de reportes de sostenibilidad.' },
    { r: 'Congreso de la República de Colombia (2012). <em>Ley Estatutaria 1581 de 2012</em>, por la cual se dictan disposiciones generales para la protección de datos personales.', w: 'Límites al uso de datos personales en mediciones de clientes y colaboradores.' },
  ]},
];

/* ===== Glosario ===== */
const GLOSARIO = [
  ['Análisis de sensibilidad', 'Técnica que estima cuánto cambia un resultado ante cambios en una variable de entrada.'],
  ['CAC', 'Costo de adquisición de clientes: inversión comercial y de marketing / nuevos clientes adquiridos.'],
  ['Carta XmR', 'Gráfico de valores individuales y rangos móviles que separa variación común de señales.'],
  ['CFR', 'Conversaciones, Feedback y Reconocimiento: componente humano del sistema OKR (Doerr).'],
  ['Churn', 'Tasa de abandono de clientes en un período.'],
  ['CMI / Balanced Scorecard', 'Sistema de gestión que traduce la estrategia en objetivos e indicadores en cuatro perspectivas.'],
  ['CREMA', 'Criterios de calidad de indicadores: Claro, Relevante, Económico, Monitoreable, Adecuado.'],
  ['Eficacia', 'Grado de cumplimiento de los resultados programados.'],
  ['Eficiencia', 'Relación entre resultados obtenidos y recursos utilizados.'],
  ['Efectividad', 'Logro de resultados con uso adecuado de recursos y generando el impacto esperado.'],
  ['Factor crítico de éxito', 'Aspecto que, si se gestiona bien, asegura el logro de un objetivo estratégico.'],
  ['Ficha técnica', 'Documento que describe un indicador: definición, fórmula, fuentes, metas, responsables.'],
  ['Indicador adelantado', 'Mide impulsores que anticipan resultados futuros (leading).'],
  ['Indicador rezagado', 'Mide resultados ya ocurridos (lagging).'],
  ['Indicadores pareados', 'Par de indicadores que equilibra un efecto con su posible contraefecto (Grove).'],
  ['Índice compuesto', 'Combinación ponderada de varios indicadores normalizados.'],
  ['KPI', 'Indicador clave de desempeño vinculado a un factor crítico de éxito.'],
  ['KR', 'Resultado clave: medida verificable del logro de un objetivo OKR.'],
  ['KRI', 'Indicador clave de resultado: resume el desempeño de una perspectiva para la junta directiva.'],
  ['Ley de Goodhart', 'Cuando una medida se convierte en objetivo, deja de ser una buena medida.'],
  ['Línea base', 'Valor del indicador al inicio, punto de partida para evaluar el avance.'],
  ['LTV / CLV', 'Valor del ciclo de vida del cliente: margen esperado durante la relación con el cliente.'],
  ['Mapa estratégico', 'Representación gráfica de objetivos estratégicos y sus relaciones causa-efecto.'],
  ['Meta', 'Valor esperado del indicador en un plazo determinado.'],
  ['MTTR / MTBF', 'Tiempo medio de reparación / tiempo medio entre fallas.'],
  ['NPS', 'Net Promoter Score: % promotores − % detractores.'],
  ['OEE', 'Eficiencia global de equipos: disponibilidad × rendimiento × calidad.'],
  ['OKR', 'Objetivos y Resultados Clave: método de fijación de metas ambiciosas y alineadas.'],
  ['OTIF', 'On Time In Full: % de pedidos entregados a tiempo y completos.'],
  ['PHVA', 'Planear, Hacer, Verificar, Actuar: ciclo de mejora continua (Deming).'],
  ['ROE / ROA', 'Rentabilidad sobre patrimonio / sobre activos.'],
  ['Semáforo', 'Convención de colores (verde, amarillo, rojo) según umbrales de desempeño.'],
  ['Sentido del indicador', 'Dirección deseable: creciente, decreciente o de rango.'],
  ['SMART', 'Específico, Medible, Alcanzable, Relevante, con Plazo (Doran, 1981).'],
  ['Umbral', 'Valor límite que separa niveles de desempeño y activa alertas.'],
  ['Variación común / especial', 'Variación propia del sistema / causada por un cambio identificable.'],
];

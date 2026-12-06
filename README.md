# Laboratorio de Indicadores de Gestión · Sector privado

Plataforma web interactiva para aprender a **formular indicadores para la gestión del desempeño** (OKR, KPI, CFR, Cuadro de Mando Integral) con enfoque en el sector privado.

- 7 módulos (lectura + práctica interactiva + autoevaluación) alineados con el programa del curso.
- Diseñador de KPI con ficha técnica automática y evaluación SMART/CREMA.
- Constructor de OKR, planificador CFR, calculadora de 28 métricas, carta XmR, simulador de sensibilidad, mapa estratégico e índice de equipo.
- Taller integrador (caso Café Andino S.A.S.), portafolio exportable (PDF/JSON/CSV), evaluación final con constancia.
- 100 % estática: sin servidor, sin base de datos y sin cuentas. El avance se guarda en el navegador de cada estudiante (localStorage).

## Publicar gratis en GitHub Pages

1. Crea una cuenta en https://github.com (si no la tienes).
2. Crea un repositorio nuevo y **público**, por ejemplo `indicadores-gestion`.
3. En el repositorio: **Add file → Upload files**, arrastra *todo el contenido* de esta carpeta (`index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `css/`, `js/`, `README.md`, `.nojekyll`) y pulsa **Commit changes**.
   - `index.html` debe quedar en la raíz del repositorio, no dentro de otra carpeta.
4. Ve a **Settings → Pages**. En *Build and deployment* elige **Source: Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guarda.
5. Espera 1–2 minutos. El enlace será: `https://TU-USUARIO.github.io/indicadores-gestion/`
6. Comparte ese enlace con los estudiantes.

## Editar contenido

| Qué | Archivo |
|---|---|
| Lecturas, quizzes, bibliografía, glosario | `js/content.js` |
| Prácticas de cada módulo | `js/tools.js` |
| Plantillas, autocompletado, tablero automático, alertas, calificación automática | `js/auto.js` |
| Diseñador de KPI, mapa estratégico, caso, taller, portafolio, evaluación final | `js/lab.js` |
| Página de inicio, guía docente, navegación | `js/app.js` |
| Estilos | `css/styles.css` |

Edita el archivo directamente en GitHub (ícono del lápiz) y haz *commit*; la página se actualiza sola.

## Probar localmente

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```
# indicadores-gestion
Laboratorio interactivo de indicadores de gestión (OKR, KPI, CFR) para el sector privado

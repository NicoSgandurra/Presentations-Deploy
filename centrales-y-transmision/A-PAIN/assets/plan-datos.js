/* Calendario del plan de estudio sprint (03/12 al 09/12/2026). Lo usan plan.html, A-PAIN/index.html y la portada raíz.
 * enlace: ruta relativa a A-PAIN (opcional)
 */
const PLAN = [
  { fecha: "2026-12-03", semana: 1, titulo: "Fase 1 · Arranque + Tema 1 + Hidroeléctricas", horas: "4–5 h", tareas: [
    "Tema 1 completo: partes del sistema, curva de carga, factor de carga, base/punta, costos del kWh, SADI/CAMMESA y los 11 pasos de consignación",
    "Tema 4 (Hidroeléctricas): saltos bruto/útil/neto, caudal instalado, tipos de embalse y bombeo (Los Reyunos), presas (4 familias) y turbinas Pelton/Francis/Kaplan",
    "Hoja en blanco: dibujar la curva de carga diaria, las 4 presas con sus esfuerzos y la fórmula P = 9,81·Q·H·η",
    "Flashcards del Tema 1 y repaso rápido de preguntas 4-01 a 4-06",
  ], enlace: "tema-1/index.html" },
  { fecha: "2026-12-04", semana: 1, titulo: "Fase 1 · Generación eléctrica, Eólica, Térmicas + Tema 5", horas: "5–6 h", tareas: [
    "Tema 4 (Turbinas y Generación): sincronismo n_s = 120f/p, gobernador (P/f) vs. AVR (Q/U), polos lisos vs. salientes, potencias (p(t), P, Q, S, P_máx = EU/X_s) y curva P–Q",
    "Tema 4 (Eólica, Térmicas y FV): HAWT vs. VAWT, SCIG/DFIG/PMSG, límite de Betz, curva P(v), velocidad cúbica eficaz, Rankine, Brayton, ciclo combinado y MPPT FV",
    "Tema 5 completo: tipos de ET, campo de línea, símbolos ANSI (52/89/89T) y dibujar de memoria las 6 configuraciones de barras con 2 ventajas y 2 desventajas",
    "Repaso Tema 1 (+1): recitar de memoria los 11 pasos de consignación + flashcards Tema 4",
  ], enlace: "tema-4/10-turbinas-generadores-potencias.html" },
  { fecha: "2026-12-05", semana: 2, titulo: "Fase 2 · Tema 2 completo: Cálculo Mecánico de LAT", horas: "6–7 h", tareas: [
    "Aisladores, vibraciones eólicas (Stockbridge), estados de cálculo AEA/AyEE y sobrecargas de hielo y viento",
    "Flecha, longitud del conductor, ecuación de cambio de estado, vano crítico (regla de estado base) y tabla de tendido",
    "Dimensionamiento (Kelvin, Häfner, altura libre, altura del soporte), esfuerzos sobre soportes y fundaciones por Sülzberger",
    "Resolver 2 ejercicios integradores completos del Tema 2 con calculadora y verificar unidades (kgf/mm² vs. MPa)",
  ], enlace: "tema-2/index.html" },
  { fecha: "2026-12-06", semana: 2, titulo: "Fase 2 · Tema 3 completo + Tema 6 (Aparatos)", horas: "6–7 h", tareas: [
    "Tema 3: parámetros unitarios r, x, b, g, efecto corona, clasificación por longitud, cuadripolos π y T nominales (AD − BC = 1)",
    "Tema 3: método exacto hiperbólico (cosh θ, sinh θ/θ), π/T equivalente y efecto Ferranti en vacío (U₂ = U₁/A)",
    "Resolver 1 ejercicio completo de cuadripolo π y Ferranti + repaso cruzado de cálculo Tema 2",
    "Tema 6 (primera mitad): interruptores (ciclo O-C-O, extinción SF6/vacío), seccionadores, enclavamientos y descargadores de ZnO",
  ], enlace: "tema-3/index.html" },
  { fecha: "2026-12-07", semana: 3, titulo: "Fase 3 · Tema 6 (Protecciones) + Simulacro 1 cronometrado", horas: "5–6 h", tareas: [
    "Tema 6 (segunda mitad): protección de distancia 21 (zonas Z1/Z2/Z3 y recierre 79), diferencial 87L/87T/87N (doble pendiente e inrush), sobrecorriente 50/51/67 y curvas IEC",
    "Conectar con Teoría Clase 4 (87L/87T, 62PD discordancia de polos, IEC 61850 / OPGW / OPLAT) y Clase 3 (baterías y TSACC 110/220 Vcc)",
    "Simulacro 1 cronometrado (90–120 min, sin apuntes) usando los simulacros integrados",
    "Corregir el simulacro y armar una lista priorizada de huecos graves",
  ], enlace: "tema-6/03-distancia-y-recierre.html" },
  { fecha: "2026-12-08", semana: 3, titulo: "Fase 3 · Huecos, Hoja en blanco y Repaso liviano", horas: "4–5 h", tareas: [
    "Atacar únicamente los huecos detectados en el Simulacro 1 y resolver las preguntas marcadas de desarrollo",
    "Prueba de hoja en blanco con el Formulario en modo tapado: escribir de memoria todas las ecuaciones y los 6 esquemas clave",
    "Simulacro 2 rápido o repaso oral de preguntas de desarrollo (T1–T6) + flashcards de los temas flojos",
    "Cortar estudio temprano (~20:00 h), preparar calculadora/DNI y dormir 7–8 horas",
  ], enlace: "formulario.html" },
  { fecha: "2026-12-09", semana: 3, titulo: "EXAMEN PARCIAL — Miércoles 09/12/2026", horas: "Día D", tareas: [
    "20 min de flashcards livianas por la mañana y repaso de unidades (kW vs. MW, kgf vs. N, MVA vs. MW)",
    "En el examen: leer todas las consignas los primeros 5 minutos y arrancar por las que mejor dominás",
    "Verificar siempre órdenes de magnitud (ej. P = 9,81·Q·H·η, cos φ, flecha f = p·l²/8T)",
  ], enlace: "repaso-global.html" },
];

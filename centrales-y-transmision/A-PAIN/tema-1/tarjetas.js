window.TARJETAS = window.TARJETAS || {};
window.TARJETAS["tema-1"] = [
  {
    "f": "¿Cuáles son las tres partes de un Sistema Eléctrico de Potencia?",
    "d": "Centrales generadoras, líneas de transmisión y redes de distribución."
  },
  {
    "f": "¿En qué tensiones se distribuye la energía en Argentina?",
    "d": "Distribución principal en MT (13,2 kV) y secundaria o de usuario en 380/220 V, 50 Hz."
  },
  {
    "f": "Tres ventajas de interconectar sistemas",
    "d": "Menos máquinas de reserva para las puntas (capacidad de reserva), menor reserva sincronizada necesaria con margen de generación (reserva en carga) y acceso a las fuentes más económicas."
  },
  {
    "f": "Dos problemas que trae la interconexión",
    "d": "Sube la corriente de cortocircuito (interruptores de mayor capacidad) y una falla puede propagarse a los sistemas vecinos si no hay protecciones en el punto de interconexión."
  },
  {
    "f": "Condiciones eléctricas para interconectar dos redes",
    "d": "Secuencia compatible y diferencias admisibles de módulo de tensión, frecuencia y ángulo en el punto de cierre. Sincronismo no significa ángulos idénticos en servicio."
  },
  {
    "f": "¿Qué tres estudios exige planificar y expandir una red?",
    "d": "Estudio de cargas, estudio de estabilidad y cálculo de fallas (cortocircuitos)."
  },
  {
    "f": "¿Qué diferencia a un Parque de Interconexión de una Estación Transformadora?",
    "d": "La ET tiene transformadores de potencia y maneja varios niveles de tensión; el PI solo maniobra LAT en un único nivel."
  },
  {
    "f": "Rangos de BT, MT, AT y EAT según el apunte",
    "d": "BT 0–1000 V · MT 1–33 kV · AT 33–220 kV · EAT más de 220 kV."
  },
  {
    "f": "¿Para qué se usa la AT y para qué la EAT?",
    "d": "AT: transporte dentro de las regiones (ej. Distrocuyo, EPEN). EAT: transporte entre regiones (ej. Transener, Transnoa)."
  },
  {
    "f": "Tensiones típicas de generación",
    "d": "13,2 kV; 13,8 kV; 6,5 kV. Generalmente MT; dependen de la máquina y de la fuente primaria."
  },
  {
    "f": "Forma de la curva de carga diaria del SADI",
    "d": "Valle de madrugada (≈ 1–6 h), un pico cerca del mediodía (≈ 10–12 h) y el pico principal a la noche (≈ 20–22 h)."
  },
  {
    "f": "¿Para qué sirve la potencia máxima?",
    "d": "Para proyectar el sistema: la potencia instalada debe superar la demanda máxima de los años siguientes (plan de inversiones)."
  },
  {
    "f": "¿Qué compone la potencia mínima?",
    "d": "Sobre todo alumbrado público e industrias continuas que no admiten interrupción (por ejemplo, siderurgias). Se da de noche."
  },
  {
    "f": "Energía diaria y potencia media",
    "d": "\\(E_d = \\int_0^{24} P\\,dt\\) [kWh] y \\(P_{med} = E_d / 24\\ \\text{h}\\) [kW]."
  },
  {
    "f": "Factor de carga: definición y fórmula",
    "d": "Energía demandada en un período sobre la que habría si la potencia fuera siempre la máxima: \\(FC = \\int_0^t P\\,dt / (P_{max}\\,t) = P_{med}/P_{max}\\)."
  },
  {
    "f": "¿Por qué conviene un factor de carga alto?",
    "d": "Un perfil más plano aprovecha mejor la capacidad que cubre la demanda; FC no usa potencia instalada como denominador: se aprovecha mejor la inversión y baja el costo del kWh."
  },
  {
    "f": "¿Qué centrales funcionan como base y por qué?",
    "d": "Grandes térmicas, nucleares y grandes hidráulicas de agua corriente. Rinden más a plena carga, tienen bajo costo variable y conviene evitarles arranques y paradas (vida útil, inercia del vapor)."
  },
  {
    "f": "¿En qué orden entran las centrales de punta?",
    "d": "Primero hidráulicas medianas y chicas (toman carga en minutos); al final turbinas de gas y motores diésel (pocas horas, alto costo de explotación)."
  },
  {
    "f": "¿Qué hace una central de bombeo en el valle y en el pico?",
    "d": "En el valle bombea agua usando energía barata; en el pico la turbina y vende esa energía más cara. Aplana la curva de carga."
  },
  {
    "f": "Costos fijos de una central: qué incluyen",
    "d": "Amortización del capital, intereses y gastos administrativos (seguros, impuestos). No dependen de la producción."
  },
  {
    "f": "Costos variables de una central: qué incluyen",
    "d": "Combustible sobre todo, lubricantes y mano de obra de explotación y mantenimiento. Dependen de la carga."
  },
  {
    "f": "Costo anual de una central",
    "d": "\\(C_A = P_i\\,(C_{kW}\\,p + t_u\\,C_c)\\), con \\(C_f = P_i C_{kW} p\\) y \\(C_v = P_i t_u C_c\\)."
  },
  {
    "f": "Costo del kWh en función del tiempo de utilización",
    "d": "\\(c_{kWh} = C_{kW}\\,p / t_u + C_c\\). Cuanto mayor es \\(t_u\\), menor es el costo del kWh."
  },
  {
    "f": "¿Qué representa el tiempo de utilización \\(t_u\\)?",
    "d": "Las horas anuales equivalentes a plena potencia instalada: \\(t_u = E_{anual}/P_i\\) (ampliación)."
  },
  {
    "f": "Subredes del SADI",
    "d": "500 kV principal; 220, 132, 66 y 33 kV de transmisión; 13,2 kV generación y distribución; 220/380 V a los usuarios."
  },
  {
    "f": "Las 9 regiones eléctricas",
    "d": "NOA, NEA, Centro, Litoral, Cuyo, GBA, Buenos Aires, Comahue y Patagonia."
  },
  {
    "f": "¿Cuándo se usa una representación trifilar?",
    "d": "Para representar conexiones por fase. El cálculo de fallas desequilibradas también puede hacerse con redes de secuencia; no exige exclusivamente un trifilar."
  },
  {
    "f": "Los tres CTZ de Cuyo",
    "d": "Norte: ET San Juan · Centro: ET Cruz de Piedra (Maipú) · Sur: Los Reyunos (San Rafael)."
  },
  {
    "f": "Cadena de centros de control del SADI",
    "d": "CTZ → CTR regional (Cuyo: Guaymallén, Distrocuyo) → Centro Nacional de Despacho en Rosario (CAMMESA)."
  },
  {
    "f": "¿Por qué el SADI se construyó en 500 kV?",
    "d": "Por las grandes distancias entre regiones y la extensión del país."
  },
  {
    "f": "¿Qué es una consignación?",
    "d": "La forma administrativa de intervenir en forma segura una instalación de alta tensión."
  },
  {
    "f": "Los tres documentos de una consignación",
    "d": "Orden de Trabajo con Análisis de Trabajo Seguro (días antes), Autorización de Trabajos (el día, con el CTR) y Planilla de maniobras (en tiempo real)."
  },
  {
    "f": "Los 11 pasos para consignar una LAT",
    "d": "1 Delimitar zona · 2 Abrir 52 en ambos extremos · 3 Abrir 89 barra y verificar el otro · 4 T/D en D · 5 Bloquear 89 barra · 6 Abrir y bloquear 89 línea · 7 Verificar ausencia de tensión · 8 Bloquear 89 barra de vecinos y acoplamiento · 9 Cerrar 89T · 10 Tierras portátiles · 11 Carteles “No operar”."
  },
  {
    "f": "¿Por qué se abre primero el interruptor y no el seccionador?",
    "d": "Solo el interruptor extingue el arco y corta corriente de carga; el seccionador no puede abrir bajo carga."
  },
  {
    "f": "¿Qué hace la llave T/D en posición D?",
    "d": "Bloquea el telecomando del campo desde el CTR; el telecontrol y las mediciones se siguen viendo."
  },
  {
    "f": "¿Cómo se bloquean los seccionadores de barra?",
    "d": "Mecánicamente con candados (llaves del jefe de maniobras) y eléctricamente extrayendo fusibles y cortando la alimentación de los motores."
  },
  {
    "f": "¿Con qué se verifica la ausencia de tensión?",
    "d": "Con un kilovoltímetro, que detecta la presencia de campo eléctrico."
  },
  {
    "f": "¿Qué es el “tensionado” y qué es el “cierre de anillo”?",
    "d": "Tensionado: el CTR cierra el interruptor de un extremo y la LAT queda con tensión. Cierre de anillo: cierra el otro extremo y la línea queda en servicio."
  },
  {
    "f": "¿Quién declara el cese de trabajos y qué pasa después?",
    "d": "El jefe de trabajos, ante el jefe de maniobras, que pide la desconsignación al CTR y repite los pasos en orden inverso."
  },
  {
    "f": "Las 5 reglas de oro (ampliación)",
    "d": "Corte efectivo · bloqueo · verificación de ausencia de tensión · puesta a tierra y en cortocircuito · señalización y delimitación."
  }
];

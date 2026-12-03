window.TARJETAS=window.TARJETAS||{};
window.TARJETAS["tema-4"] = [
  {
    "f": "¿Por qué fuente y servicio son clasificaciones distintas?",
    "d": "Una hidráulica describe la fuente; base o punta describe el uso y puede variar con recurso y restricciones."
  },
  {
    "f": "¿Qué diferencia salto bruto y neto?",
    "d": "El neto descuenta las pérdidas comprendidas entre las fronteras hidráulicas definidas; especificar puntos y niveles."
  },
  {
    "f": "¿Por qué P=QHη no alcanza en SI?",
    "d": "Faltan densidad y gravedad para convertir el flujo volumétrico y altura en potencia."
  },
  {
    "f": "¿Cómo distinguís Pelton, Francis y Kaplan?",
    "d": "Acción de chorro, reacción de flujo mixto y reacción axial, respectivamente; explicar distribuidor y regulación."
  },
  {
    "f": "¿Por qué no elegir Qinst=Qmáximo sin analizar?",
    "d": "Puede sobredimensionar y reducir uso; se compara hidrología, costos, restricciones y demanda."
  },
  {
    "f": "¿Cómo puede convenir el bombeo si pierde energía?",
    "d": "Desplaza energía y presta servicios cuando tienen mayor valor; la conveniencia debe cubrir pérdidas y costos."
  },
  {
    "f": "¿Qué sostiene una presa de arco?",
    "d": "Su geometría transmite esfuerzos hacia estribos y fundación; el terreno debe admitirlos."
  },
  {
    "f": "¿Por qué hay condensador en Rankine?",
    "d": "Cierra el circuito de agua, rechaza calor y establece la condición de salida de turbina; no recupera todo el calor."
  },
  {
    "f": "¿Qué consume trabajo en Brayton?",
    "d": "El compresor; el generador recibe el trabajo neto después de ese consumo y otras pérdidas."
  },
  {
    "f": "¿Regular una eólica permite generar sin viento?",
    "d": "No; permite controlar la conversión y limitar potencia dentro del recurso disponible."
  },
  {
    "f": "Potencia hidráulica",
    "d": "\\(P_h=\\rho gQH_n\\) [W]."
  },
  {
    "f": "Potencia eléctrica hidráulica",
    "d": "\\(P_e=\\rho gQH_n\\eta_t\\eta_m\\eta_g\\)."
  },
  {
    "f": "Unidad de caudal",
    "d": "m³/s, volumen por tiempo."
  },
  {
    "f": "Qué es el grupo",
    "d": "Motor primario y generador acoplados."
  },
  {
    "f": "Energía potencial de volumen",
    "d": "\\(E=\\rho gVH\\) [J] con H constante."
  },
  {
    "f": "Conversión de J a kWh",
    "d": "Dividir por 3,6×10⁶."
  },
  {
    "f": "Eficiencia del bombeo",
    "d": "\\(\\eta_{ciclo}=\\eta_b\\eta_t\\) con las fronteras declaradas."
  },
  {
    "f": "Presa de gravedad",
    "d": "Resiste principalmente mediante peso y reacción de fundación."
  },
  {
    "f": "Presa aligerada",
    "d": "Transmite cargas mediante elementos estructurales y apoyos."
  },
  {
    "f": "Elementos de Rankine",
    "d": "Bomba, generador de vapor, turbina y condensador."
  },
  {
    "f": "Trabajo neto térmico",
    "d": "\\(w_{net}=w_t-w_b\\) en Rankine; descontar compresor en Brayton."
  },
  {
    "f": "Fotovoltaica vs solar térmica",
    "d": "Conversión en células frente a calor que alimenta un ciclo."
  },
  {
    "f": "Central nuclear de fisión",
    "d": "Reactor aporta calor; no se confunde fisión con fusión."
  },
  {
    "f": "Reserva vs socorro",
    "d": "Sustitución de producción frente a fuente autónoma de emergencia según el apunte."
  },
  {
    "f": "Selección de turbina",
    "d": "Q,H, velocidad, cavitación y curva; rangos de altura no son fronteras absolutas."
  },
  {
    "f": "Velocidad síncrona en 50 Hz",
    "d": "\\(n_s = 120f/p = 6000/p\\) [rpm], con \\(p\\) número total de polos (siempre par)."
  },
  {
    "f": "¿Qué controla el gobernador y qué controla el AVR en un grupo síncrono?",
    "d": "Gobernador: admisión de turbina → potencia activa \\(P\\) y frecuencia \\(f\\). AVR: excitación \\(I_f\\) → tensión \\(U\\) y potencia reactiva \\(Q\\)."
  },
  {
    "f": "Rotor cilíndrico vs. rotor de polos salientes",
    "d": "Cilíndrico: 2–4 polos, entrehierro uniforme, 1500–3000 rpm (térmicas). Polos salientes: multipolo, gran diámetro, baja velocidad (hidráulicas)."
  },
  {
    "f": "Potencia instantánea en 1φ vs. 3φ equilibrada",
    "d": "En 1φ oscila a \\(2\\omega\\) alrededor de \\(P\\); en 3φ equilibrada \\(p_{3\\phi}(t) = P\\) es constante (par suave sin pulsación)."
  },
  {
    "f": "Valor máximo vs. valor eficaz (RMS)",
    "d": "\\(U_{\\max}=\\sqrt{2}\\,U_{\\text{ef}}\\); el pico dimensiona la aislación dieléctrica y el eficaz define calentamiento y transferencia de potencia."
  },
  {
    "f": "¿Por qué alternadores y trafos se especifican en MVA y no solo en MW?",
    "d": "Porque el calentamiento del cobre depende de \\(I_L\\) y el hierro/aislación de \\(U_L\\), es decir de \\(S = \\sqrt{3}U_L I_L\\), sin importar el \\(\\cos\\varphi\\)."
  },
  {
    "f": "Potencia máxima estática de un generador síncrono de polos lisos",
    "d": "\\(P(\\delta) = \\frac{EU}{X_s}\\sin\\delta\\); el máximo ocurre en \\(\\delta = 90^\\circ\\) con \\(P_{\\max} = EU/X_s\\). Para \\(\\delta > 90^\\circ\\) pierde sincronismo."
  },
  {
    "f": "Los 4 límites de la curva de capabilidad P–Q",
    "d": "1) Potencia máxima de turbina; 2) corriente de estator (\\(S_n\\)); 3) excitación máxima del rotor (\\(I_{f,\\max}\\)); 4) estabilidad y núcleo en subexcitación."
  },
  {
    "f": "HAWT vs. VAWT en aerogeneradores",
    "d": "HAWT: eje horizontal tripala a barlovento, usa sustentación, requiere yaw, mayor \\(C_p\\) (~0,45). VAWT: eje vertical (Darrieus/Savonius), omnidireccional, menor \\(C_p\\)."
  },
  {
    "f": "¿Por qué los parques eólicos usan rotores de 3 palas?",
    "d": "Equilibran el momento de inercia polar al orientar la góndola (evitan vibraciones cíclicas de bipalas) y optimizan costo/rendimiento."
  },
  {
    "f": "Topologías eólicas Tipo 1, Tipo 3 (DFIG) y Tipo 4",
    "d": "Tipo 1 (SCIG): velocidad fija, consume Q. Tipo 3 (DFIG): estator a red + convertidor ~30 % en rotor. Tipo 4: convertidor 100 % (permite direct-drive y LVRT)."
  },
  {
    "f": "Potencia del viento y límite de Betz",
    "d": "\\(P_v = \\frac{1}{2}\\rho A v^3\\), con \\(A=\\pi D^2/4\\). Un rotor ideal extrae como máximo \\(C_{p,\\max}=16/27 \\approx 0{,}593\\)."
  },
  {
    "f": "Trampa de la velocidad media vs. velocidad cúbica eficaz en eólica",
    "d": "Como \\(P\\propto v^3\\), evaluar en \\(\\bar{v}\\) subestima la energía: debe usarse \\(v_{\\text{ef}} = \\sqrt[3]{\\overline{v^3}}\\) (en Rayleigh \\(K_e \\approx 1{,}91\\))."
  },
  {
    "f": "Regiones de la curva de potencia eólica P(v)",
    "d": "I (<arranque): parado. II (arranque–nom): MPPT \\(\\propto v^3\\). III (nom–corte): pitch limita a \\(P_n\\). IV (>corte): parada de seguridad en bandera."
  },
  {
    "f": "Volúmenes característicos de un embalse",
    "d": "Volumen muerto (bajo toma, sedimentos), volumen útil (entre NAMINO y NAMO), volumen de atenuación de crecidas y resguardo libre."
  },
  {
    "f": "Bombeo puro vs. bombeo mixto",
    "d": "Puro: recicla solo agua bombeada entre dos vasos. Mixto: recibe aporte natural del río además de rebombear (ej. Los Reyunos–El Tigre)."
  },
  {
    "f": "Curvas de rendimiento a carga parcial: Pelton, Kaplan, Francis, Hélice",
    "d": "Pelton y Kaplan tienen curva plana (>85 % en amplio rango); Francis alcanza pico ~93 % pero cae bajo 50 %; hélice fija tiene pico estrecho."
  },
  {
    "f": "Cadena completa de rendimientos hidroeléctricos",
    "d": "\\(\\eta_{\\text{global}} = \\eta_{\\text{cond}}\\cdot\\eta_t\\cdot\\eta_g\\cdot\\eta_{\\text{tr}}\\) (~75–88 % real; tanteo cátedra 0,75), con \\(\\eta_t=\\eta_h\\eta_v\\eta_m\\)."
  },
  {
    "f": "Golpe de ariete y cavitación en centrales hidráulicas",
    "d": "Golpe de ariete (\\(\\Delta H = c\\Delta v/g\\)) se amortigua con chimenea o deflector Pelton. Cavitación se evita cumpliendo Thoma \\(\\sigma > \\sigma_{\\text{crít}}\\)."
  },
  {
    "f": "¿Por qué las centrales hidráulicas hacen arranque en negro (black start)?",
    "d": "Arrancan en minutos sin potencia de red externa (solo baterías CC/TSACC), regulan tensión/frecuencia y energizan auxiliares térmicos."
  }
];

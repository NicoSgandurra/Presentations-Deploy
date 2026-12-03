window.TARJETAS = window.TARJETAS || {};
window.TARJETAS["tema-2"] = [
  {
    "f": "Las 4 condiciones básicas de toda línea",
    "d": "Tensión aproximadamente constante en el consumo, funcionamiento continuo, sin peligro para las personas y con rendimiento satisfactorio."
  },
  {
    "f": "¿Cuáles son las dos variables de proyecto que más pesan en una línea?",
    "d": "Tensión y sección: definen la caída de tensión, las pérdidas y, aproximadamente, la inversión."
  },
  {
    "f": "Pérdidas y rendimiento de una línea",
    "d": "\\(\\Delta P_{3\\phi}=P_s-P_r=3R_\\phi|I|^2\\ [W]\\), \\(\\eta = P_r/P_s\\), \\(\\Delta E_{3\\phi}=3R_\\phi|I|^2h/1000\\) [kWh]."
  },
  {
    "f": "¿Qué es la curva monótona de carga?",
    "d": "El diagrama ordenado de duración de cargas: cada potencia con su duración anual, de mayor a menor. La potencia mínima dura 8760 h."
  },
  {
    "f": "Los 7 elementos de una LAT",
    "d": "Soportes, conductores, hilo de guardia, aisladores, morsetería, puesta a tierra y fundaciones."
  },
  {
    "f": "Tipos de soportes según su función",
    "d": "Suspensión, retención (anclaje), angular o esquinero, terminal (cabecero) y transposición."
  },
  {
    "f": "Ventaja clave del aislador de vidrio",
    "d": "La falla se ve a simple vista y permite armar la cadena en partes (útil en cruces y tendido)."
  },
  {
    "f": "Ventajas y desventaja principal del aislador polimérico",
    "d": "Muy liviano y excelente en contaminación; pero el daño se evalúa según fabricante y mantenimiento; la vida útil depende del material y del ambiente."
  },
  {
    "f": "¿Qué es la servidumbre de electroducto?",
    "d": "Una restricción al derecho real de dominio de un inmueble en mira al interés público, sobre la franja que ocupa la línea. En Mendoza, Ley 5518."
  },
  {
    "f": "¿Para qué sirve el mapa isoceráunico?",
    "d": "Indica la actividad de tormentas (rayos) de la zona; orienta el estudio de sobretensiones, el hilo de guardia y la puesta a tierra."
  },
  {
    "f": "¿Cuándo se instalan los amortiguadores Stockbridge?",
    "d": "Se prevén en el pliego y se montan después de la puesta en marcha, tras ensayos de vibraciones en la época más fría y zonas de viento."
  },
  {
    "f": "Corriente de proyecto de una línea",
    "d": "\\(I = P/(\\sqrt3\\,U\\,0{,}85)\\), mayorada un 25 % para el crecimiento del consumo."
  },
  {
    "f": "Estados de cálculo típicos y qué define cada uno",
    "d": "Mínima temperatura y viento máximo: uno de los dos da la tensión máxima. Temperatura máxima sin viento: da la flecha máxima."
  },
  {
    "f": "Estados de condiciones medias en Mendoza",
    "d": "E1 −15 °C sin viento · E2 −5 °C 50 km/h · E3 10 °C 120 km/h · E4 45 °C sin viento."
  },
  {
    "f": "¿En qué unidad vienen las velocidades del mapa de isocletas?",
    "d": "En m/s: el mapa reproducido indica intervalos de 10 min, retorno de 50 años y 10 m de altura; no confundirlo con el mapa CIRSOC 102-2005 de 3 s."
  },
  {
    "f": "Peso del hielo según AyEE",
    "d": "\\(q_h = \\pi e (d+e) \\gamma_h\\), con \\(\\gamma_h = 0{,}925\\) g/cm³ (e y d en mm → g/m)."
  },
  {
    "f": "Peso del hielo según la AEA",
    "d": "\\(q_h = 0{,}18\\sqrt d\\) [kgf/m], con d en mm (empírica)."
  },
  {
    "f": "Carga del viento sobre el conductor",
    "d": "\\(q_v = 0{,}5\\,d\\,p\\) (p en kgf/m²) o \\(q_v = 0{,}0045\\,d\\,v^2\\) (v en km/h), con d en metros."
  },
  {
    "f": "Carga resultante de un estado con hielo y viento",
    "d": "\\(p = \\sqrt{(p_c+q_h)^2 + q_v^2}\\): suma vectorial; la cadena se inclina \\(\\tan\\theta = q_v/(p_c+q_h)\\)."
  },
  {
    "f": "Flecha: punto de partida y fórmula",
    "d": "Momentos de medio vano respecto del apoyo, con flecha chica (parábola): \\(T f = p l^2/8\\) → \\(f = p l^2/(8T)\\)."
  },
  {
    "f": "Longitud del conductor en el vano",
    "d": "\\(L = l + g^2 l^3/(24\\sigma^2)\\). Con g=p/S, σ=H/S; parábola y flecha pequeña."
  },
  {
    "f": "Ecuación de cambio de estado: punto de partida",
    "d": "El alargamiento entre dos estados es térmico más elástico: \\(L_2 - L_1 = L_1\\alpha\\Delta t + L_1\\Delta\\sigma/E\\)."
  },
  {
    "f": "Ecuación de cambio de estado: forma final",
    "d": "\\(\\alpha(t_2-t_1) + (\\sigma_2-\\sigma_1)/E = \\frac{l^2}{24}(g_2^2/\\sigma_2^2 - g_1^2/\\sigma_1^2)\\). g es carga específica, no carga lineal."
  },
  {
    "f": "Ojo de unidades en la ecuación de estado",
    "d": "Con \\(\\sigma\\) en kgf/mm², p debe ser carga específica p/S [kgf/(m·mm²)]; o usar p en kgf/m con el tiro T."
  },
  {
    "f": "¿Qué tipo de ecuación es la de cambio de estado en \\(\\sigma_2\\)?",
    "d": "Una cúbica; se resuelve por tanteo o iteración y tiene una sola raíz positiva."
  },
  {
    "f": "Definición de vano crítico",
    "d": "El vano para el cual el estado de mínima temperatura y el de máxima carga dan la misma tensión (la admisible)."
  },
  {
    "f": "Fórmula del vano crítico",
    "d": "\\(l_c = \\sigma_{adm}\\sqrt{24\\alpha(t_2-t_1)/(g_2^2-g_1^2)}\\)."
  },
  {
    "f": "Regla del vano crítico",
    "d": "Vano menor que el crítico → manda la mínima temperatura; mayor → manda la máxima carga; igual → ambos."
  },
  {
    "f": "¿Por qué en vanos largos manda la carga?",
    "d": "Porque en la ecuación de estado el término de cargas crece con \\(l^2\\) y el térmico no depende del vano."
  },
  {
    "f": "Límite de tensión máxima del conductor según el apunte",
    "d": "La mitad de la tensión de rotura (cobre: 38/2 = 19 kgf/mm²)."
  },
  {
    "f": "Vano económico aproximado para 132 kV",
    "d": "Unos 260 m (33 kV 170 · 66 kV 200 · 132 kV 260 · 220 kV 340 · 380 kV 490)."
  },
  {
    "f": "Estado base de la tabla de tendido",
    "d": "Si \\(l \\le l_c\\): el de menor temperatura; si \\(l \\ge l_c\\): el de mayor carga completa, incluido el viento. A la tensión admisible."
  },
  {
    "f": "Qué se calcula en cada fila de la tabla de tendido",
    "d": "Para cada temperatura: \\(\\sigma_i\\) con la ecuación de estado (carga base completa y peso propio en montaje), el tiro \\(T_i = \\sigma_i S\\) y la flecha \\(f_i = p l^2/8T_i\\)."
  },
  {
    "f": "Sección económica",
    "d": "\\(S_e = P/(\\sqrt3 U\\cos\\varphi\\,\\delta_e)\\), con \\(\\delta_e\\) = 1,8 A/mm² (Cu) o 1 A/mm² (Al) → 0,4 P/U y 0,72 P/U (incluyen cos φ = 0,8)."
  },
  {
    "f": "Fórmula de Still",
    "d": "\\(U_e = 5{,}5\\sqrt{L/1{,}6 + P/100}\\) [kV], L en km y P en kW."
  },
  {
    "f": "Fórmula de Häfner",
    "d": "\\(U_e = 0{,}1\\sqrt{L\\,P}\\) [kV], L en km y P en kW."
  },
  {
    "f": "Distancia entre conductores del apunte",
    "d": "\\(d_c = K_1\\sqrt f + U^2/20\\,000\\), con \\(K_1\\) = 0,75 (Cu, Al/Ac, Ac) o 1 (Al)."
  },
  {
    "f": "Distancia del conductor a la estructura",
    "d": "\\(d_{es} = l_a\\sin\\theta + d_o\\), con \\(d_o = U/150\\) [m]."
  },
  {
    "f": "Altura libre AEA para más de 38 kV",
    "d": "\\(h_l = a + 0{,}01(U_{max}/\\sqrt3 - 22)\\), con a según la zona (ej. 5,90 m en caminos rurales)."
  },
  {
    "f": "Altura del soporte sobre el terreno",
    "d": "\\(h_s = f_{max} + h_l + l_a + h_c\\)."
  },
  {
    "f": "Profundidad enterrada de un poste de hormigón",
    "d": "\\(h_e = h/k\\), con \\(h = h_s + h_e\\) y k entre 6 y 8 (mayor con bloque de fundación)."
  },
  {
    "f": "¿Por qué el viento sobre una cruceta usa 0,007 y sobre un poste 0,0045?",
    "d": "La cruceta es una superficie plana (frena todo el viento); el poste es redondeado y el aire escurre."
  },
  {
    "f": "Fuerza equivalente del viento del poste en la cima",
    "d": "Igualando momentos en el empotramiento: \\(F_{pe} = F_p\\,y/h_s\\), con y la altura del baricentro del trapecio."
  },
  {
    "f": "Régimen normal vs. de emergencia",
    "d": "Normal: buen funcionamiento (viento, hielo, pesos). Emergencia: rotura de uno o más cables (torsión y flexión)."
  },
  {
    "f": "Tres reglas de soportes que conviene recordar",
    "d": "Suspensión de emergencia con medio tiro de un cable; no hay suspensiones en ángulos de más de 5°; una retención cada 10 vanos (máx. ~2,5 km)."
  },
  {
    "f": "Sülzberger: momento estabilizante",
    "d": "\\(M_e = M_t + M_p\\), con \\(M_t = b h_e^3 K\\tan\\alpha/36\\) y \\(M_p \\approx 0{,}4\\,P\\,a\\)."
  },
  {
    "f": "Sülzberger: giro admisible y compresibilidad",
    "d": "\\(\\tan\\alpha = 0{,}01\\) (0° 34′ 22″) y \\(K = K_o h_e/h_o\\), con \\(h_o = 2\\) m."
  },
  {
    "f": "Sülzberger: momento de vuelco y verificación",
    "d": "\\(M_v = F(h_s + \\tfrac23 h_e)\\) y \\(C_s = M_e/M_v \\ge 1{,}5\\)."
  },
  {
    "f": "¿Qué conviene agrandar si la fundación no verifica?",
    "d": "La profundidad: \\(M_t\\) crece con \\(h_e^3\\) (y K también crece con la profundidad)."
  },
  {
    "f": "Resolución que fija límites de campos electromagnéticos en Argentina",
    "d": "La Resolución SE N.º 77/98."
  }
];

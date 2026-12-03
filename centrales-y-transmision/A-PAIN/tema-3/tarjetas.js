window.TARJETAS=window.TARJETAS||{};
window.TARJETAS["tema-3"] = [
  {
    "f": "¿Qué representa cada constante ABCD?",
    "d": "A,D adimensionales, B [Ω] y C [S]; relacionan tensiones por fase y corrientes con la convención de <a href=\"05-cuadripolos-nominales.html\">la página 5</a>."
  },
  {
    "f": "¿Por qué I1 puede diferir de I2?",
    "d": "Las derivaciones admiten corriente: en CA predomina la carga capacitiva; también puede haber pérdidas por G."
  },
  {
    "f": "¿Cómo deducís el π?",
    "d": "Calcular I3=I2+YU2/2, U1=U2+ZI3 e I1=I3+YU1/2 y agrupar."
  },
  {
    "f": "¿Qué cambia entre π nominal y equivalente?",
    "d": "La topología se conserva; el equivalente corrige Z e Y para igualar ABCD del distribuido."
  },
  {
    "f": "¿Qué significa exacto?",
    "d": "Solución de bornes del modelo uniforme sinusoidal; no certifica todos los fenómenos físicos de la línea."
  },
  {
    "f": "¿Una línea abierta tiene I1=0?",
    "d": "No: I2=0, pero I1=CU2 y puede haber Ferranti."
  },
  {
    "f": "¿Cómo se comprueba una pérdida activa?",
    "d": "P1−P2 con 3Re(UI*) y suma de disipaciones reales; nunca I complejo al cuadrado sin módulo."
  },
  {
    "f": "¿Qué radio usa la capacidad?",
    "d": "Exterior; la inductancia usa RMG. DMG requiere hipótesis de equilibrio/transposición."
  },
  {
    "f": "¿Por qué el color no mide corona?",
    "d": "La apariencia depende de condiciones; el modelo simplificado no reproduce el campo máximo de todos los herrajes."
  },
  {
    "f": "¿Cuándo elegir un modelo?",
    "d": "Según parámetros, operación y precisión en la magnitud buscada, no solo por kilómetros."
  },
  {
    "f": "Conversión trifásica a fase",
    "d": "Uφ=UL/√3, Pφ=P3φ/3 e Iφ=IL en el equivalente equilibrado."
  },
  {
    "f": "Impedancia y admitancia totales",
    "d": "Z=zl [Ω]; Y=yl [S], z [Ω/km], y [S/km]."
  },
  {
    "f": "A y D del π nominal",
    "d": "\\(A=D=1+ZY/2\\)."
  },
  {
    "f": "B y C del π nominal",
    "d": "\\(B=Z\\), \\(C=Y(1+ZY/4)\\)."
  },
  {
    "f": "B y C del T nominal",
    "d": "\\(B=Z(1+ZY/4)\\), \\(C=Y\\)."
  },
  {
    "f": "Constante de propagación",
    "d": "\\(\\gamma=\\sqrt{zy}\\) [1/km]."
  },
  {
    "f": "Impedancia característica",
    "d": "\\(Z_c=\\sqrt{z/y}\\) [Ω], no la impedancia total."
  },
  {
    "f": "ABCD exactos",
    "d": "\\(A=D=\\cosh\\theta\\), \\(B=Z_c\\sinh\\theta\\), \\(C=\\sinh\\theta/Z_c\\)."
  },
  {
    "f": "Control de reciprocidad",
    "d": "\\(AD-BC=1\\) con convención I2 saliente."
  },
  {
    "f": "Relación en vacío",
    "d": "\\(U_2=U_1/A\\), \\(I_1=CU_2\\), I2=0."
  },
  {
    "f": "Pérdida trifásica del π con G=0",
    "d": "\\(3R|I_3|^2\\), I3=I2+YU2/2."
  },
  {
    "f": "Pérdida del T con G=0",
    "d": "\\(3(R/2)(|I_1|^2+|I_2|^2)\\)."
  },
  {
    "f": "Qué es θ",
    "d": "\\(\\theta=\\sqrt{ZY}\\), adimensional."
  },
  {
    "f": "Corrección de Z del π",
    "d": "\\(Z_\\pi=Z\\sinh\\theta/\\theta\\)."
  },
  {
    "f": "Corrección de Y del π",
    "d": "\\(Y_\\pi=Y\\tanh(\\theta/2)/(\\theta/2)\\)."
  },
  {
    "f": "Límite de correcciones en línea corta",
    "d": "Ambos cocientes tienden a uno cuando θ→0."
  }
];

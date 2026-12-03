/* A-PAIN · navegación, progreso y widgets compartidos.
 *
 * Cada página declara en <body>:
 *   data-root  → ruta relativa a la carpeta A-PAIN ("" en la raíz, "../" dentro de un tema)
 *   data-page  → ruta de la página relativa a A-PAIN (ej. "tema-1/01-sistema-electrico.html")
 *
 * Para agregar un tema: completar su entrada en SITIO.temas (listo: true y la lista de páginas).
 */

const SITIO = {
  "examen": "2026-12-09",
  "fechaConfirmada": true,
  "extras": [
    {
      "href": "index.html",
      "titulo": "Inicio",
      "icono": "house"
    },
    {
      "href": "plan.html",
      "titulo": "Plan de estudio",
      "icono": "calendar-days"
    },
    {
      "href": "formulario.html",
      "titulo": "Formulario",
      "icono": "calculator"
    },
    {
      "href": "repaso-global.html",
      "titulo": "Repaso global",
      "icono": "route"
    },
    {
      "href": "preguntas-desarrollo.html",
      "titulo": "Preguntas de desarrollo",
      "icono": "list-checks"
    },
    {
      "href": "simulacros/index.html",
      "titulo": "Simulacros",
      "icono": "notebook-pen"
    },
    {
      "href": "progreso.html",
      "titulo": "Guardar progreso",
      "icono": "download"
    }
  ],
  "temas": [
    {
      "n": 1,
      "titulo": "Sistemas eléctricos de potencia",
      "corto": "Sistemas eléctricos de potencia",
      "listo": true,
      "estado": "revisado",
      "paginas": [
        {
          "href": "tema-1/index.html",
          "titulo": "Sistemas Eléctricos de Potencia"
        },
        {
          "href": "tema-1/01-sistema-electrico.html",
          "titulo": "El sistema eléctrico y los niveles de tensión"
        },
        {
          "href": "tema-1/02-demanda.html",
          "titulo": "Curva de carga y factor de carga"
        },
        {
          "href": "tema-1/03-base-punta-costos.html",
          "titulo": "Centrales de base, de punta y costos del kWh"
        },
        {
          "href": "tema-1/04-operacion-sadi.html",
          "titulo": "Operación: SIR, SADI y CAMMESA"
        },
        {
          "href": "tema-1/05-consignaciones.html",
          "titulo": "Consignaciones y maniobras"
        },
        {
          "href": "tema-1/06-practica.html",
          "titulo": "Práctica y autoevaluación"
        }
      ]
    },
    {
      "n": 2,
      "titulo": "Cálculo mecánico de líneas aéreas",
      "corto": "Cálculo mecánico de líneas aéreas",
      "listo": true,
      "estado": "revisado",
      "paginas": [
        {
          "href": "tema-2/index.html",
          "titulo": "Cálculo Mecánico de Líneas Aéreas"
        },
        {
          "href": "tema-2/01-lat-y-elementos.html",
          "titulo": "La LAT: criterios de proyecto y elementos"
        },
        {
          "href": "tema-2/02-anteproyecto.html",
          "titulo": "Anteproyecto: traza, clima, rayos y vibraciones"
        },
        {
          "href": "tema-2/03-conductor-y-estados.html",
          "titulo": "Conductor inicial y estados de cálculo"
        },
        {
          "href": "tema-2/04-hielo-y-viento.html",
          "titulo": "Sobrecargas de hielo y viento"
        },
        {
          "href": "tema-2/05-flecha-cambio-estado.html",
          "titulo": "Flecha y ecuación de cambio de estado"
        },
        {
          "href": "tema-2/06-vano-critico-tendido.html",
          "titulo": "Vano crítico, vano económico y tabla de tendido"
        },
        {
          "href": "tema-2/07-dimensionamiento.html",
          "titulo": "Dimensionamiento: sección, tensión y geometría del soporte"
        },
        {
          "href": "tema-2/08-esfuerzos-soportes.html",
          "titulo": "Esfuerzos sobre los soportes e hipótesis de cálculo"
        },
        {
          "href": "tema-2/09-fundaciones-ambiente.html",
          "titulo": "Fundaciones (Sülzberger) y gestión ambiental"
        },
        {
          "href": "tema-2/10-practica.html",
          "titulo": "Práctica y autoevaluación"
        }
      ]
    },
    {
      "n": 3,
      "titulo": "Cálculo eléctrico de líneas aéreas",
      "corto": "Cálculo eléctrico de líneas aéreas",
      "listo": true,
      "estado": "revisado",
      "paginas": [
        {
          "href": "tema-3/index.html",
          "titulo": "Cálculo Eléctrico de Líneas Aéreas"
        },
        {
          "href": "tema-3/01-representacion.html",
          "titulo": "Representación de la línea: R, L, C y G"
        },
        {
          "href": "tema-3/02-constantes-r-x-b.html",
          "titulo": "Constantes unitarias: r, x y b"
        },
        {
          "href": "tema-3/03-conductancia-corona.html",
          "titulo": "Conductancia: efecto corona y pérdidas en aisladores"
        },
        {
          "href": "tema-3/04-metodos-aproximados.html",
          "titulo": "Métodos aproximados: impedancia simple y capacidad concentrada"
        },
        {
          "href": "tema-3/05-cuadripolos-nominales.html",
          "titulo": "Cuadripolos π y T nominales"
        },
        {
          "href": "tema-3/06-metodo-exacto.html",
          "titulo": "Línea distribuida, método exacto y Ferranti"
        },
        {
          "href": "tema-3/07-pi-equivalente.html",
          "titulo": "Equivalentes π/T y comparación de modelos"
        },
        {
          "href": "tema-3/08-practica.html",
          "titulo": "Práctica y autoevaluación"
        }
      ]
    },
    {
      "n": 4,
      "titulo": "Centrales",
      "corto": "Centrales",
      "listo": true,
      "estado": "revisado",
      "paginas": [
        {
          "href": "tema-4/index.html",
          "titulo": "Centrales"
        },
        {
          "href": "tema-4/01-clasificacion.html",
          "titulo": "Centrales: fuente y función en el sistema"
        },
        {
          "href": "tema-4/02-hidraulicas-turbinas.html",
          "titulo": "Hidráulicas: saltos, potencia y turbinas"
        },
        {
          "href": "tema-4/03-embalses-bombeo-presas.html",
          "titulo": "Embalses, bombeo y presas"
        },
        {
          "href": "tema-4/04-termicas.html",
          "titulo": "Centrales térmicas: Rankine, Brayton y Diesel"
        },
        {
          "href": "tema-4/05-nuclear-y-otras-fuentes.html",
          "titulo": "Nuclear, otras fuentes e integración"
        },
        {
          "href": "tema-4/06-practica.html",
          "titulo": "Práctica y autoevaluación"
        },
        {
          "href": "tema-4/07-centrales-hidroelectricas.html",
          "titulo": "Centrales hidroeléctricas"
        },
        {
          "href": "tema-4/08-parques-fotovoltaicos.html",
          "titulo": "Parques fotovoltaicos"
        },
        {
          "href": "tema-4/09-aerogeneradores.html",
          "titulo": "Aerogeneradores y parques eólicos"
        },
        {
          "href": "tema-4/10-turbinas-generadores-potencias.html",
          "titulo": "Turbinas, generadores y potencias"
        }
      ]
    },
    {
      "n": 5,
      "titulo": "Circuitos principales de centrales y ET",
      "corto": "Circuitos principales de centrales y ET",
      "listo": true,
      "estado": "revisado",
      "paginas": [
        {
          "href": "tema-5/index.html",
          "titulo": "Circuitos principales de centrales y ET"
        },
        {
          "href": "tema-5/01-estaciones-y-equipos.html",
          "titulo": "Estaciones: funciones, áreas y documentos"
        },
        {
          "href": "tema-5/02-campo-y-simbolos.html",
          "titulo": "Campo de línea: símbolos y funciones"
        },
        {
          "href": "tema-5/03-configuraciones-barras.html",
          "titulo": "Las seis configuraciones de barras"
        },
        {
          "href": "tema-5/04-transferencia-y-mantenimiento.html",
          "titulo": "Transferencia, mantenimiento y continuidad"
        },
        {
          "href": "tema-5/05-servicios-auxiliares.html",
          "titulo": "Servicios auxiliares CA/CC y baterías"
        },
        {
          "href": "tema-5/06-practica.html",
          "titulo": "Práctica y autoevaluación"
        }
      ]
    },
    {
      "n": 6,
      "titulo": "Maniobra y protección",
      "corto": "Maniobra y protección",
      "listo": true,
      "estado": "revisado",
      "paginas": [
        {
          "href": "tema-6/index.html",
          "titulo": "Maniobra y protección"
        },
        {
          "href": "tema-6/01-interruptores.html",
          "titulo": "Interruptores: energía, polos y extinción"
        },
        {
          "href": "tema-6/02-seccionadores.html",
          "titulo": "Seccionadores: tipos, mandos y enclavamientos"
        },
        {
          "href": "tema-6/03-distancia-y-recierre.html",
          "titulo": "Protección de distancia, recierre y teleprotección"
        },
        {
          "href": "tema-6/04-diferencial.html",
          "titulo": "Diferenciales 87L/87T: operación y estabilidad"
        },
        {
          "href": "tema-6/05-sobrecorriente.html",
          "titulo": "Sobrecorriente 50/51 y coordinación"
        },
        {
          "href": "tema-6/06-descargadores-y-sistema.html",
          "titulo": "Descargadores y protección como sistema"
        },
        {
          "href": "tema-6/07-practica.html",
          "titulo": "Práctica y autoevaluación"
        }
      ]
    }
  ]
};

/* ---------- Almacenamiento local (tolerante a fallos) ---------- */
const almacen = {
  leer(clave, defecto = null) {
    try {
      const v = localStorage.getItem("apain:" + clave);
      return v === null ? defecto : JSON.parse(v);
    } catch {
      return defecto;
    }
  },
  guardar(clave, valor) {
    try {
      localStorage.setItem("apain:" + clave, JSON.stringify(valor));
    } catch {
      /* modo privado o almacenamiento bloqueado: se ignora */
    }
  },
};

const raiz = () => document.body.dataset.root || "";
const icono = (nombre, clase = "") => APainIconos.icono(nombre, clase);
const iconoTarea = (texto) => APainIconos.iconoTarea(texto);
const ICONOS_TEMA = ["", "activity", "utility-pole", "cable", "waves-horizontal", "network", "shield-check"];
const paginaActual = () => document.body.dataset.page || "index.html";
const estudiada = (href) => almacen.leer("visto:" + href, false);

function progresoTema(tema) {
  if (!tema.paginas.length) return 0;
  const hechas = tema.paginas.filter((p) => estudiada(p.href)).length;
  return Math.round((100 * hechas) / tema.paginas.length);
}

function temaDePagina(href) {
  return SITIO.temas.find((t) => t.paginas.some((p) => p.href === href));
}

/* ---------- Tema claro / oscuro ---------- */
function aplicarTema(valor) {
  if (valor) document.documentElement.dataset.theme = valor;
  else delete document.documentElement.dataset.theme;
  actualizarBotonTema();
}
aplicarTema(almacen.leer("tema", null));

function alternarTema() {
  const oscuroSistema = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const actual = document.documentElement.dataset.theme || (oscuroSistema ? "dark" : "light");
  const nuevo = actual === "dark" ? "light" : "dark";
  aplicarTema(nuevo);
  almacen.guardar("tema", nuevo);
}

function actualizarBotonTema() {
  const boton = document.getElementById("btn-tema");
  if (!boton) return;
  const oscuro = (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  const texto = oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
  boton.innerHTML = icono(oscuro ? "sun" : "moon");
  boton.setAttribute("aria-label", texto);
  boton.title = texto;
}

function cerrarMenu(devolverFoco = false) {
  document.body.classList.remove("menu-abierto");
  const boton = document.getElementById("btn-menu");
  boton?.setAttribute("aria-expanded", "false");
  if (boton) { boton.innerHTML = icono("menu"); boton.setAttribute("aria-label", "Abrir índice"); boton.title = "Abrir índice"; }
  document.querySelector("main.contenido").inert = false;
  if (devolverFoco) boton?.focus();
}

/* ---------- Barra superior y lateral ---------- */
function construirBarra() {
  const tema = temaDePagina(paginaActual());
  const titulo = document.querySelector("h1")?.textContent?.trim() || "";
  const barra = document.createElement("header");
  barra.className = "topbar";
  barra.innerHTML = `
    <button id="btn-menu" class="boton-icono" type="button" aria-label="Abrir índice" title="Abrir índice" aria-expanded="false" aria-controls="indice-lateral">${icono("menu")}</button>
    <a class="marca" href="${raiz()}index.html"><span class="rayo">${icono("zap")}</span>A-PAIN</a>
    <span class="migas">${tema ? `Tema ${tema.n} · ${tema.corto}` : "Guía para el global"}</span>
    <a class="busqueda-global" href="${raiz()}repaso-global.html#buscador" aria-label="Buscar un concepto (Ctrl+K)" title="Buscar un concepto (Ctrl+K)">${icono("search")}<span>Buscar un concepto</span><kbd>Ctrl K</kbd></a>
    <button id="btn-imprimir" class="boton-icono" type="button" aria-label="Imprimir página" title="Imprimir página">${icono("printer")}</button>
    <button id="btn-tema" class="boton-icono" type="button"></button>`;
  document.body.prepend(barra);
  const salto = document.createElement("a");
  salto.className = "salto-contenido"; salto.href = "#contenido-principal"; salto.textContent = "Ir al contenido";
  document.body.prepend(salto);
  const main = document.querySelector("main.contenido");main.id = "contenido-principal";main.tabIndex = -1;
  const fondo = document.createElement("button");
  fondo.className = "fondo-menu";fondo.type = "button";fondo.tabIndex = -1;fondo.setAttribute("aria-label", "Cerrar índice");
  document.body.append(fondo);fondo.addEventListener("click", () => cerrarMenu(true));
  barra.querySelector("#btn-imprimir").addEventListener("click", () => window.print());
  barra.querySelector("#btn-tema").addEventListener("click", alternarTema);
  actualizarBotonTema();
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", actualizarBotonTema);
  barra.querySelector("#btn-menu").addEventListener("click", () => {
    if (document.body.classList.contains("menu-abierto")) { cerrarMenu(true); return; }
    document.body.classList.add("menu-abierto");main.inert = true;
    const boton = barra.querySelector("#btn-menu");boton.setAttribute("aria-expanded", "true");boton.setAttribute("aria-label", "Cerrar índice");boton.title = "Cerrar índice";boton.innerHTML = icono("x");
    document.querySelector("nav.lateral a")?.focus();
  });
  barra.querySelector(".busqueda-global").addEventListener("click", e => {
    cerrarMenu();
    const campo = document.querySelector("[data-buscar]");
    if (campo) { e.preventDefault(); campo.focus(); campo.scrollIntoView({block:"center"}); }
  });
  matchMedia("(min-width:1041px)").addEventListener?.("change", e => { if(e.matches)cerrarMenu(); });
}

function construirLateral() {
  const nav = document.querySelector("nav.lateral");
  if (!nav) return;
  const actual = paginaActual();
  const temaActual = temaDePagina(actual);
  let html = "<h4>Guía</h4><ul>";
  for (const e of SITIO.extras) {
    html += `<li><a href="${raiz()}${e.href}" class="${e.href === actual ? "actual" : ""}"${e.href === actual ? ' aria-current="page"' : ''}>${icono(e.icono)}<span class="texto-enlace">${e.titulo}</span></a></li>`;
  }
  html += "</ul><h4>Temas</h4><ul>";
  for (const t of SITIO.temas) {
    if (!t.listo) {
      html += `<li><span class="pendiente" title="Pedilo con /resumen-tema ${t.n}"><span class="num">${t.n}</span>${t.corto} · pendiente</span></li>`;
      continue;
    }
    const pct = progresoTema(t);
    html += `<li><a href="${raiz()}${t.paginas[0].href}" class="${t === temaActual && actual === t.paginas[0].href ? "actual" : ""}"${actual === t.paginas[0].href ? ' aria-current="page"' : ''}>${icono(ICONOS_TEMA[t.n])}<span class="texto-enlace"><small>Tema ${t.n}</small>${t.corto}</span><span class="tilde">${pct ? pct + "%" : ""}</span></a>`;
    if (t === temaActual) {
      html += '<ul class="sub">';
      for (const p of t.paginas.slice(1)) {
        html += `<li><a href="${raiz()}${p.href}" class="${p.href === actual ? "actual" : ""}"${p.href === actual ? ' aria-current="page"' : ''}><span class="texto-enlace">${p.titulo}</span>${estudiada(p.href) ? `<span class="tilde" aria-label="Estudiada">${icono("check")}</span>` : ""}</a></li>`;
      }
      html += "</ul>";
    }
    html += "</li>";
  }
  html += "</ul>";
  nav.id = "indice-lateral";
  nav.innerHTML = html;
  nav.onclick = ev => { if (ev.target.closest("a")) cerrarMenu(); };
}

/* ---------- Marcar página y paginador ---------- */
function construirPie() {
  const lugar = document.querySelector("[data-pie]");
  if (!lugar) return;
  const actual = paginaActual();
  const tema = temaDePagina(actual);
  if (!tema) return;
  const i = tema.paginas.findIndex((p) => p.href === actual);
  const ant = tema.paginas[i - 1];
  const sig = tema.paginas[i + 1];
  const hecha = estudiada(actual);
  lugar.innerHTML = `
    <div class="marcar">
      <span>¿Ya la estudiaste con hoja en blanco?</span>
      <button class="boton ${hecha ? "" : "primario"}" type="button" id="btn-marcar" aria-pressed="${hecha}">${icono(hecha ? "circle-check" : "bookmark")}${hecha ? "Estudiada (desmarcar)" : "Marcar como estudiada"}</button>
    </div>
    <nav class="paginador">
      ${ant ? `<a href="${raiz()}${ant.href}"><small>${icono("arrow-left")} Anterior</small>${ant.titulo}</a>` : "<span></span>"}
      ${sig ? `<a class="sig" href="${raiz()}${sig.href}"><small>Siguiente ${icono("arrow-right")}</small>${sig.titulo}</a>` : `<a class="sig" href="${raiz()}index.html"><small>Fin del tema ${icono("arrow-right")}</small>Volver al inicio</a>`}
    </nav>`;
  lugar.querySelector("#btn-marcar").addEventListener("click", () => {
    almacen.guardar("visto:" + actual, !estudiada(actual));
    construirPie();
    construirLateral();
  });
}

/* ---------- Casillas persistentes (checklists) ---------- */
function activarCasillas() {
  document.querySelectorAll("input[type=checkbox][data-clave]").forEach((c) => {
    const clave = "check:" + c.dataset.clave;
    c.checked = almacen.leer(clave, false);
    c.addEventListener("change", () => almacen.guardar(clave, c.checked));
  });
}

/* ---------- Ecuaciones (KaTeX) ---------- */
function renderizarEcuaciones() {
  if (typeof renderMathInElement !== "function") return;
  renderMathInElement(document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false },
    ],
    throwOnError: false,
  });
}

/* ---------- Flashcards ---------- */
function activarMazos() {
  document.querySelectorAll(".mazo[data-mazo]").forEach((caja) => {
    const id = caja.dataset.mazo;
    const todas = (window.TARJETAS && window.TARJETAS[id]) || [];
    if (!todas.length) {
      caja.textContent = "No se encontraron tarjetas.";
      return;
    }
    const claveSabidas = "sabidas:" + id;
    let sabidas = new Set(almacen.leer(claveSabidas, []));
    let cola = [];
    let pos = 0;
    let dorso = false;

    const mezclar = (soloPendientes) => {
      cola = todas.map((_, i) => i).filter((i) => !soloPendientes || !sabidas.has(i));
      for (let i = cola.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cola[i], cola[j]] = [cola[j], cola[i]];
      }
      pos = 0;
      dorso = false;
    };

    caja.innerHTML = `
      <div class="carta" tabindex="0" role="button" aria-label="Dar vuelta la tarjeta"></div>
      <div class="fila">
        <button class="boton" data-acc="no" type="button">${icono("x")} No la sabía</button>
        <button class="boton primario" data-acc="si" type="button">${icono("check")} La sabía</button>
      </div>
      <div class="fila" style="margin-top:8px">
        <button class="boton" data-acc="pendientes" type="button">${icono("repeat-2")} Repasar solo pendientes</button>
        <button class="boton" data-acc="todas" type="button">${icono("shuffle")} Mezclar todas</button>
        <button class="boton" data-acc="reiniciar" type="button">${icono("rotate-ccw")} Reiniciar progreso</button>
      </div>
      <div class="estado"></div>`;
    const carta = caja.querySelector(".carta");
    const estado = caja.querySelector(".estado");

    const pintar = () => {
      if (!cola.length || pos >= cola.length) {
        carta.classList.remove("dorso");
        carta.innerHTML = `<div><small>Fin de la vuelta</small>Sabés ${sabidas.size} de ${todas.length}. ${sabidas.size === todas.length ? icono("trophy") + " ¡Mazo dominado!" : "Repasá las pendientes."}</div>`;
      } else {
        const t = todas[cola[pos]];
        carta.classList.toggle("dorso", dorso);
        carta.innerHTML = `<div><small>${dorso ? "Respuesta" : "Pregunta · tocá para ver la respuesta"}</small>${dorso ? t.d : t.f}</div>`;
      }
      estado.textContent = `Tarjeta ${Math.min(pos + 1, cola.length)} de ${cola.length} · sabidas ${sabidas.size}/${todas.length}`;
      renderizarDentro(carta);
    };
    const voltear = () => {
      if (pos < cola.length) {
        dorso = !dorso;
        pintar();
      }
    };
    carta.addEventListener("click", voltear);
    carta.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        voltear();
      }
    });
    caja.addEventListener("click", (e) => {
      const acc = e.target.closest("button[data-acc]")?.dataset.acc;
      if (!acc) return;
      if (acc === "si" || acc === "no") {
        if (pos >= cola.length) return;
        if (acc === "si") sabidas.add(cola[pos]);
        else sabidas.delete(cola[pos]);
        almacen.guardar(claveSabidas, [...sabidas]);
        pos++;
        dorso = false;
      } else if (acc === "pendientes") mezclar(true);
      else if (acc === "todas") mezclar(false);
      else if (acc === "reiniciar") {
        sabidas = new Set();
        almacen.guardar(claveSabidas, []);
        mezclar(false);
      }
      pintar();
    });
    mezclar(false);
    pintar();
  });
}

function renderizarDentro(elemento) {
  if (typeof renderMathInElement !== "function") return;
  renderMathInElement(elemento, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\(", right: "\\)", display: false },
    ],
    throwOnError: false,
  });
}

/* ---------- Utilidades para el index ---------- */
function diasHasta(fechaISO) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const objetivo = new Date(fechaISO + "T00:00:00");
  return Math.round((objetivo - hoy) / 86400000);
}

function hoyISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

document.addEventListener("DOMContentLoaded", () => {
  construirBarra();
  construirLateral();
  construirPie();
  activarCasillas();
  activarMazos();
  renderizarEcuaciones();
  document.dispatchEvent(new CustomEvent("apain:listo"));
});

let detallesAntesDeImprimir=[];
window.addEventListener("beforeprint",()=>{ detallesAntesDeImprimir=[...document.querySelectorAll("details")].map(d=>[d,d.open]); detallesAntesDeImprimir.forEach(([d])=>d.open=true);document.body.classList.add("impresion"); });
window.addEventListener("afterprint",()=>{detallesAntesDeImprimir.forEach(([d,v])=>d.open=v); document.body.classList.remove("impresion");});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && document.body.classList.contains("menu-abierto"))cerrarMenu(true);
  if(e.key.toLowerCase()==="k" && (e.ctrlKey||e.metaKey)){e.preventDefault();document.querySelector(".busqueda-global")?.click();}
  if(e.key==="Tab" && document.body.classList.contains("menu-abierto")){
    const items=[document.getElementById("btn-menu"),...document.querySelectorAll("nav.lateral a")];
    const index=items.indexOf(document.activeElement);
    if(e.shiftKey && index<=0){e.preventDefault();items.at(-1)?.focus();}
    else if(!e.shiftKey && (index===items.length-1 || index<0)){e.preventDefault();items[0]?.focus();}
  }
});

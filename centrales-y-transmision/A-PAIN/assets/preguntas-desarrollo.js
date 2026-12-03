/* A-PAIN · Preguntas de desarrollo: filtros, búsqueda y contador.
 * Las casillas "La sé responder" se guardan con activarCasillas() de a-pain.js (data-clave="pd:…").
 */
document.addEventListener("apain:listo", () => {
  const preguntas = [...document.querySelectorAll("details.pd")];
  const temas = [...document.querySelectorAll(".pd-tema")];
  const buscar = document.getElementById("pd-buscar");
  const chips = [...document.querySelectorAll(".pd-chip")];
  const botonAbrir = document.getElementById("pd-abrir");
  const botonPendientes = document.getElementById("pd-pendientes");
  const botonAzar = document.getElementById("pd-azar");
  const vacio = document.getElementById("pd-vacio");
  let filtro = "todos";
  let soloPendientes = false;

  const casilla = (p) => p.querySelector("input[type=checkbox]");
  const normalizar = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const textos = new Map(preguntas.map((p) => [p, normalizar(p.textContent)]));

  function contar() {
    const hechas = preguntas.filter((p) => {
      const ok = casilla(p).checked;
      p.classList.toggle("dominada", ok);
      return ok;
    }).length;
    document.getElementById("pd-dominadas").textContent = `${hechas} / ${preguntas.length}`;
    document.getElementById("pd-pct").textContent = `${Math.round((100 * hechas) / preguntas.length)} %`;
  }

  function aplicar() {
    const q = normalizar(buscar.value.trim());
    let visibles = 0;
    for (const p of preguntas) {
      const ver =
        (filtro === "todos" || p.dataset.tema === filtro) &&
        (!q || textos.get(p).includes(q)) &&
        (!soloPendientes || !casilla(p).checked);
      p.hidden = !ver;
      if (ver) visibles++;
    }
    for (const t of temas) t.hidden = !t.querySelector("details.pd:not([hidden])");
    document.getElementById("pd-visibles").textContent = visibles;
    vacio.style.display = visibles ? "none" : "block";
  }

  preguntas.forEach((p) => casilla(p).addEventListener("change", () => { contar(); if (soloPendientes) aplicar(); }));
  buscar.addEventListener("input", aplicar);
  chips.forEach((c) =>
    c.addEventListener("click", () => {
      filtro = c.dataset.filtro;
      chips.forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
      aplicar();
    })
  );
  botonPendientes.addEventListener("click", () => {
    soloPendientes = !soloPendientes;
    botonPendientes.setAttribute("aria-pressed", String(soloPendientes));
    botonPendientes.classList.toggle("primario", soloPendientes);
    aplicar();
  });
  botonAbrir.addEventListener("click", () => {
    const abrir = botonAbrir.getAttribute("aria-pressed") !== "true";
    preguntas.forEach((p) => { if (!p.hidden) p.open = abrir; });
    botonAbrir.setAttribute("aria-pressed", String(abrir));
    botonAbrir.textContent = abrir ? "Cerrar respuestas" : "Abrir respuestas";
  });
  botonAzar.addEventListener("click", () => {
    const candidatas = preguntas.filter((p) => !p.hidden && !casilla(p).checked);
    const lista = candidatas.length ? candidatas : preguntas.filter((p) => !p.hidden);
    if (!lista.length) return;
    const elegida = lista[Math.floor(Math.random() * lista.length)];
    preguntas.forEach((p) => (p.open = false));
    elegida.scrollIntoView({ behavior: "smooth", block: "start" });
    elegida.querySelector("summary").focus({ preventScroll: true });
  });

  contar();
  aplicar();
});

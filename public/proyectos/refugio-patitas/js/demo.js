/*
 * Demo visual estática de "Refugio Patitas Traviesas".
 * - Los filtros (GET) funcionan sobre los datos de prueba leyendo la URL.
 * - Las acciones que en la app real escriben en MySQL (POST) muestran un aviso
 *   en lugar de guardar, manteniendo la confirmación original de app.js.
 */
document.addEventListener("DOMContentLoaded", function () {
  var params = new URLSearchParams(location.search);

  // ---- Filtros ----
  var formFiltros = document.querySelector("form.js-filtros");
  if (formFiltros) {
    var filas = document.querySelectorAll(".js-resultados tbody tr");
    var criterios = {};
    formFiltros.querySelectorAll("select, input").forEach(function (campo) {
      var valor = (params.get(campo.name) || "").trim();
      if (valor) {
        campo.value = valor;
        criterios[campo.name] = valor;
      }
    });

    var visibles = 0;
    filas.forEach(function (fila) {
      var coincide = Object.keys(criterios).every(function (clave) {
        return fila.dataset[clave] === criterios[clave];
      });
      fila.hidden = !coincide;
      if (coincide) visibles++;
    });

    var total = document.querySelector(".js-total");
    if (total) total.textContent = visibles;
    document.querySelector(".js-vacio").hidden = visibles > 0;
    document.querySelector(".js-resultados").hidden = visibles === 0;
  }

  // ---- Preselección desde la URL (ej. "Solicitar adopción" de un animal) ----
  var selectAnimal = document.getElementById("animalId");
  if (selectAnimal && params.get("animal")) selectAnimal.value = params.get("animal");

  // ---- Acciones que en la app real guardan datos ----
  function avisar() {
    var main = document.querySelector("main");
    var previo = main.querySelector(".js-aviso-demo");
    if (previo) previo.remove();
    var aviso = document.createElement("div");
    aviso.className = "alerta alerta--exito js-aviso-demo";
    aviso.setAttribute("role", "status");
    aviso.textContent =
      "Demo estática: en la aplicación real esta acción se valida y se guarda en la base de datos MySQL.";
    main.prepend(aviso);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("form.js-confirmar, form.js-demo-form").forEach(function (form) {
    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      if (form.classList.contains("js-confirmar")) {
        var mensaje = form.getAttribute("data-confirmar") || "¿Confirma la operación?";
        if (!window.confirm(mensaje)) return;
      }
      avisar();
    });
  });
});

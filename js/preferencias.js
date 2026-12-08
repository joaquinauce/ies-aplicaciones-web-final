function aplicarTema(tema) {
  document.body.dataset.theme = tema;
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function obtenerTema() {
  return localStorage.getItem("temaRaiz") || "claro";
}

function alternarTema() {
  var nuevoTema = obtenerTema() === "claro" ? "oscuro" : "claro";
  localStorage.setItem("temaRaiz", nuevoTema);
  aplicarTema(nuevoTema);
  actualizarTextoTema();
}

function actualizarTextoTema() {
  var boton = document.getElementById("theme-toggle");

  if (boton) {
    boton.textContent = obtenerTema() === "claro" ? "Tema oscuro" : "Tema claro";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  aplicarTema(obtenerTema());
});

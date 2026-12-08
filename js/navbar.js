document.addEventListener("DOMContentLoaded", function () {
  var contenedor = document.getElementById("navbar-container");

  if (!contenedor) {
    return;
  }

  var raiz = document.body.dataset.root || ".";
  var usuario = obtenerUsuarioActivo();
  var pagina = window.location.pathname.split("/").pop() || "index.html";

  contenedor.innerHTML = `
    <header>
      <nav class="navbar navbar-expand-lg navbar-raiz" aria-label="Navegación principal">
        <div class="container">
          <a class="navbar-brand" href="${raiz}/index.html" aria-label="Raíz, inicio">
            <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
              <path fill="currentColor" d="M16 2c5 4 8 8 8 13a8 8 0 0 1-7 7.94V30h-2v-7.06A8 8 0 0 1 8 15c0-5 3-9 8-13Zm0 4.1C12.1 9.6 10 12.4 10 15a6 6 0 0 0 5 5.91V12h2v8.91A6 6 0 0 0 22 15c0-2.6-2.1-5.4-6-8.9Z"/>
            </svg>
            <span>Raíz</span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main-navbar" aria-controls="main-navbar" aria-expanded="false" aria-label="Abrir menú">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="main-navbar">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item"><a class="nav-link ${pagina === "index.html" ? "active" : ""}" href="${raiz}/index.html">Inicio</a></li>
              <li class="nav-item"><a class="nav-link ${pagina === "tecnologia.html" ? "active" : ""}" href="${raiz}/pages/tecnologia.html">Tecnología</a></li>
              <li class="nav-item"><a class="nav-link ${pagina === "hogar.html" ? "active" : ""}" href="${raiz}/pages/hogar.html">Hogar</a></li>
              <li class="nav-item"><a class="nav-link ${pagina === "cocina.html" ? "active" : ""}" href="${raiz}/pages/cocina.html">Cocina</a></li>
              <li class="nav-item"><a class="nav-link ${pagina === "libreria.html" ? "active" : ""}" href="${raiz}/pages/libreria.html">Librería</a></li>
              <li class="nav-item"><a class="nav-link ${pagina === "deporte.html" ? "active" : ""}" href="${raiz}/pages/deporte.html">Deporte</a></li>
            </ul>
            <div class="d-flex flex-wrap gap-2 align-items-center">
              <button class="btn btn-sm btn-outline-secondary" id="theme-toggle" type="button">Tema oscuro</button>
              ${usuario ? `<a class="btn btn-sm btn-outline-primary" href="${raiz}/pages/carrito.html">Carrito <span class="badge text-bg-danger" id="cart-count">0</span></a><button class="btn btn-sm btn-primary" id="logout-button" type="button">Salir</button>` : `<a class="btn btn-sm btn-primary" href="${raiz}/pages/login.html">Ingresar</a>`}
            </div>
          </div>
        </div>
      </nav>
    </header>`;

  var botonTema = document.getElementById("theme-toggle");
  botonTema.addEventListener("click", alternarTema);
  actualizarTextoTema();

  if (usuario) {
    actualizarContadorCarrito();
    document.getElementById("logout-button").addEventListener("click", function () {
      sessionStorage.removeItem("usuarioRaiz");
      sessionStorage.removeItem("carritoRaiz");
      window.location.href = raiz + "/pages/login.html";
    });
  }
});

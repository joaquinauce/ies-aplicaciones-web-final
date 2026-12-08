document.addEventListener("DOMContentLoaded", function () {
  var contenedor = document.getElementById("footer-container");

  if (!contenedor) {
    return;
  }

  contenedor.innerHTML = `
    <footer class="site-footer">
      <div class="container site-footer-content">
        <span>© 2026 Raíz</span>
        <a href="mailto:contacto@raiztienda.com.ar">contacto@raiztienda.com.ar</a>
      </div>
    </footer>`;
});

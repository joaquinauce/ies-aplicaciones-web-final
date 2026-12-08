document.addEventListener("DOMContentLoaded", function () {
  var contenedor = document.getElementById("products-grid");

  if (!contenedor) {
    return;
  }

  var categoria = document.body.dataset.category;
  var raiz = document.body.dataset.root || ".";

  fetch(raiz + "/data/productos.json")
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los productos.");
      }
      return respuesta.json();
    })
    .then(function (productos) {
      var productosCategoria = productos.filter(function (producto) {
        return producto.categoria === categoria;
      });
      mostrarProductos(productosCategoria, contenedor);
    })
    .catch(function () {
      contenedor.innerHTML = '<p class="alert alert-danger" role="alert">No se pudieron cargar los productos. Intentá nuevamente.</p>';
    });
});

function mostrarProductos(productos, contenedor) {
  contenedor.innerHTML = "";

  productos.forEach(function (producto) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "product-card";
    tarjeta.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.alt}" loading="lazy">
      <div class="product-card-body">
        <h2>${producto.nombre}</h2>
        <p class="product-description">${producto.descripcion}</p>
        <p class="product-price">${formatearPrecio(producto.precio)}</p>
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-3">
          <div class="quantity-control">
            <button class="btn btn-sm btn-outline-secondary" type="button" data-action="decrease" aria-label="Restar una unidad de ${producto.nombre}">−</button>
            <output aria-label="Cantidad de ${producto.nombre}">1</output>
            <button class="btn btn-sm btn-outline-secondary" type="button" data-action="increase" aria-label="Sumar una unidad de ${producto.nombre}">+</button>
          </div>
          <button class="btn btn-primary" type="button" data-action="add">Agregar al carrito</button>
        </div>
      </div>`;

    var cantidad = 1;
    var salida = tarjeta.querySelector("output");
    tarjeta.querySelector('[data-action="decrease"]').addEventListener("click", function () {
      cantidad = Math.max(1, cantidad - 1);
      salida.value = cantidad;
      salida.textContent = cantidad;
    });
    tarjeta.querySelector('[data-action="increase"]').addEventListener("click", function () {
      cantidad += 1;
      salida.value = cantidad;
      salida.textContent = cantidad;
    });
    tarjeta.querySelector('[data-action="add"]').addEventListener("click", function (evento) {
      if (agregarAlCarrito(producto, cantidad)) {
        var boton = evento.currentTarget;
        boton.textContent = "Agregado";
        setTimeout(function () {
          boton.textContent = "Agregar al carrito";
        }, 1200);
      }
    });
    contenedor.appendChild(tarjeta);
  });
}

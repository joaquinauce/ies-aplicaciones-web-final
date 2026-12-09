function obtenerUsuarioActivo() {
  var datos = sessionStorage.getItem("usuarioRaiz");
  return datos ? JSON.parse(datos) : null;
}

function obtenerCarrito() {
  var datos = sessionStorage.getItem("carritoRaiz");
  return datos ? JSON.parse(datos) : [];
}

function guardarCarrito(carrito) {
  sessionStorage.setItem("carritoRaiz", JSON.stringify(carrito));
  actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
  var contador = document.getElementById("cart-count");

  if (contador) {
    var cantidad = obtenerCarrito().reduce(function (total, producto) {
      return total + producto.cantidad;
    }, 0);
    contador.textContent = cantidad;
  }
}

function agregarAlCarrito(producto, cantidad) {
  if (!obtenerUsuarioActivo()) {
    sessionStorage.setItem("destinoRaiz", window.location.href);
    window.location.href = (document.body.dataset.root || ".") + "/pages/login.html";
    return false;
  }

  var carrito = obtenerCarrito();
  var existente = carrito.find(function (item) {
    return item.id === producto.id;
  });

  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      alt: producto.alt,
      cantidad: cantidad
    });
  }

  guardarCarrito(carrito);
  return true;
}

function cambiarCantidad(id, cambio) {
  var carrito = obtenerCarrito();
  var producto = carrito.find(function (item) {
    return item.id === id;
  });

  if (!producto) {
    return;
  }

  producto.cantidad = Math.max(1, producto.cantidad + cambio);
  guardarCarrito(carrito);
  mostrarCarrito();
}

function eliminarDelCarrito(id) {
  var carrito = obtenerCarrito().filter(function (producto) {
    return producto.id !== id;
  });
  guardarCarrito(carrito);
  mostrarCarrito();
}

function finalizarCompra() {
  if (obtenerCarrito().length === 0) {
    return;
  }

  guardarCarrito([]);
  mostrarCarrito();

  document.getElementById("cart-title").textContent = "Compra confirmada";

  var mensaje = document.getElementById("cart-message");
  mensaje.classList.add("alert", "alert-success");
  mensaje.textContent = "La compra se realizó con éxito";
  mensaje.focus();
}

function formatearPrecio(valor) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(valor);
}

function mostrarCarrito() {
  var contenedor = document.getElementById("cart-items");
  var resumen = document.getElementById("cart-summary");

  if (!contenedor || !resumen) {
    return;
  }

  var carrito = obtenerCarrito();
  document.getElementById("checkout-button").hidden = carrito.length === 0;
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    resumen.innerHTML = "";
    return;
  }

  carrito.forEach(function (producto) {
    var articulo = document.createElement("article");
    articulo.className = "cart-item";
    articulo.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.alt}">
      <div>
        <h2 class="h6 mb-1">${producto.nombre}</h2>
        <p class="small mb-1">${formatearPrecio(producto.precio)} por unidad</p>
        <p class="mb-0"><strong>Subtotal: ${formatearPrecio(producto.precio * producto.cantidad)}</strong></p>
      </div>
      <div class="cart-actions">
        <button class="btn btn-sm btn-outline-secondary" type="button" data-action="decrease" aria-label="Restar una unidad de ${producto.nombre}">−</button>
        <span aria-label="Cantidad">${producto.cantidad}</span>
        <button class="btn btn-sm btn-outline-secondary" type="button" data-action="increase" aria-label="Sumar una unidad de ${producto.nombre}">+</button>
        <button class="btn btn-sm btn-outline-danger" type="button" data-action="remove">Eliminar</button>
      </div>`;

    articulo.querySelector('[data-action="decrease"]').addEventListener("click", function () {
      cambiarCantidad(producto.id, -1);
    });
    articulo.querySelector('[data-action="increase"]').addEventListener("click", function () {
      cambiarCantidad(producto.id, 1);
    });
    articulo.querySelector('[data-action="remove"]').addEventListener("click", function () {
      eliminarDelCarrito(producto.id);
    });
    contenedor.appendChild(articulo);
  });

  var total = carrito.reduce(function (suma, producto) {
    return suma + producto.precio * producto.cantidad;
  }, 0);
  resumen.innerHTML = `<span>Total</span><span>${formatearPrecio(total)}</span>`;
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.body.dataset.page === "carrito") {
    if (!obtenerUsuarioActivo()) {
      sessionStorage.setItem("destinoRaiz", window.location.href);
      window.location.href = "login.html";
      return;
    }
    document.getElementById("checkout-button").addEventListener("click", finalizarCompra);
    mostrarCarrito();
  }
});

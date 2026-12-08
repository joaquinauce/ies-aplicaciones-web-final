function obtenerUsuarios() {
  var datos = localStorage.getItem("usuariosRaiz");
  return datos ? JSON.parse(datos) : [];
}

function guardarUsuarios(usuarios) {
  localStorage.setItem("usuariosRaiz", JSON.stringify(usuarios));
}

function mostrarError(input, mensaje) {
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
  input.nextElementSibling.textContent = mensaje;
}

function marcarValido(input) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
}

function limpiarEstado(input) {
  input.classList.remove("is-invalid", "is-valid");
}

function validarTexto(input, nombre, minimo) {
  var valor = input.value.trim();

  if (valor.length < minimo) {
    mostrarError(input, "Ingresá " + nombre + ".");
    return false;
  }

  marcarValido(input);
  return true;
}

function validarEmail(input) {
  var formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formato.test(input.value.trim())) {
    mostrarError(input, "Ingresá un email válido.");
    return false;
  }

  marcarValido(input);
  return true;
}

function prepararLimpieza(formulario) {
  formulario.querySelectorAll("input").forEach(function (input) {
    input.addEventListener("input", function () {
      limpiarEstado(input);
    });
  });
}

function iniciarRegistro() {
  var formulario = document.getElementById("register-form");

  if (!formulario) {
    return;
  }

  prepararLimpieza(formulario);
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre");
    var apellido = document.getElementById("apellido");
    var email = document.getElementById("registro-email");
    var telefono = document.getElementById("telefono");
    var domicilio = document.getElementById("domicilio");
    var ciudad = document.getElementById("ciudad");
    var provincia = document.getElementById("provincia");
    var codigoPostal = document.getElementById("codigo-postal");
    var password = document.getElementById("registro-password");
    var confirmarPassword = document.getElementById("confirmar-password");

    var valido = true;
    valido = validarTexto(nombre, "tu nombre", 2) && valido;
    valido = validarTexto(apellido, "tu apellido", 2) && valido;
    valido = validarEmail(email) && valido;

    if (!/^\d{8,15}$/.test(telefono.value.replace(/\D/g, ""))) {
      mostrarError(telefono, "Ingresá un teléfono válido.");
      valido = false;
    } else {
      marcarValido(telefono);
    }

    valido = validarTexto(domicilio, "tu domicilio", 4) && valido;
    valido = validarTexto(ciudad, "tu ciudad", 2) && valido;
    valido = validarTexto(provincia, "tu provincia", 2) && valido;

    if (!/^[A-Za-z0-9 -]{4,8}$/.test(codigoPostal.value.trim())) {
      mostrarError(codigoPostal, "Ingresá un código postal válido.");
      valido = false;
    } else {
      marcarValido(codigoPostal);
    }

    if (password.value.length < 6) {
      mostrarError(password, "Usá al menos 6 caracteres.");
      valido = false;
    } else {
      marcarValido(password);
    }

    if (confirmarPassword.value !== password.value || !confirmarPassword.value) {
      mostrarError(confirmarPassword, "Las contraseñas no coinciden.");
      valido = false;
    } else {
      marcarValido(confirmarPassword);
    }

    var usuarios = obtenerUsuarios();
    var emailNormalizado = email.value.trim().toLowerCase();
    var repetido = usuarios.some(function (usuario) {
      return usuario.email === emailNormalizado;
    });

    if (repetido) {
      mostrarError(email, "Ya existe una cuenta con este email.");
      valido = false;
    }

    if (!valido) {
      formulario.querySelector(".is-invalid").focus();
      return;
    }

    usuarios.push({
      nombre: nombre.value.trim(),
      apellido: apellido.value.trim(),
      email: emailNormalizado,
      telefono: telefono.value.trim(),
      domicilio: domicilio.value.trim(),
      ciudad: ciudad.value.trim(),
      provincia: provincia.value.trim(),
      codigoPostal: codigoPostal.value.trim(),
      password: password.value
    });
    guardarUsuarios(usuarios);
    sessionStorage.setItem("registroRaiz", "completo");
    window.location.href = "login.html";
  });
}

function iniciarLogin() {
  var formulario = document.getElementById("login-form");

  if (!formulario) {
    return;
  }

  var mensaje = document.getElementById("form-message");
  if (sessionStorage.getItem("registroRaiz") === "completo") {
    mensaje.innerHTML = '<p class="alert alert-success">Registro completado. Ya podés ingresar.</p>';
    sessionStorage.removeItem("registroRaiz");
  }

  prepararLimpieza(formulario);
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensaje.innerHTML = "";

    var email = document.getElementById("login-email");
    var password = document.getElementById("login-password");
    var valido = validarEmail(email);

    if (password.value.length < 6) {
      mostrarError(password, "Ingresá tu contraseña.");
      valido = false;
    } else {
      marcarValido(password);
    }

    if (!valido) {
      formulario.querySelector(".is-invalid").focus();
      return;
    }

    var usuario = obtenerUsuarios().find(function (item) {
      return item.email === email.value.trim().toLowerCase() && item.password === password.value;
    });

    if (!usuario) {
      mensaje.innerHTML = '<p class="alert alert-danger">Email o contraseña incorrectos.</p>';
      password.focus();
      return;
    }

    sessionStorage.setItem("usuarioRaiz", JSON.stringify({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email
    }));

    var destino = sessionStorage.getItem("destinoRaiz");
    sessionStorage.removeItem("destinoRaiz");
    window.location.href = destino || "../index.html";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  iniciarRegistro();
  iniciarLogin();
});

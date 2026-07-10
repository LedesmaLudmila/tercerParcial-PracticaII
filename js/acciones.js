function mostrarPrecio() {
    var listaServicios = document.getElementById("servicio-turno");
    var precioSelecionado = listaServicios.value;
    var contenedorPrecio = document.getElementById("precio-mostrado");

    if (precioSelecionado === "") {
        contenedorPrecio.innerHTML ="Selecciona un tratamiento para ver su valor.";
    }
}

function calcularDescuento() {
    var listaServicios = document.getElementById("servicio-turno");
    var precioBase = parseFloat(listaServicios.value);
    var resultadoSena = document.getElementById("resultado-sena");

    if (isNaN(precioBase)) {
        alert("Por favor, primero selecciona un servicio de la lista.");
    }
    var sena = precioBase *0.20;
    var resto = precioBase - sena;
    resultadoSena.innerHTML = "Abonando la seña del 20% ($" + sena + "), te queda un saldo de :<strong>$" + resto + "</strong> en el local.";
}

function enviarFormulario(event) {
    event.preventDefault();
    var nombre = document.getElementById("nombre-cliente").value;
    var servicioTexto = document.getElementById("servicio-turno").options[document.getElementById("servicio-turno").selectedIndex].text;
    var mensajeConfirmación = document.getElementById("mensaje-confirmación");

    mensajeConfirmación.style.display = "block";
    mensajeConfirmación.innerHTML ="✨ ¡Gracias" + nombre + "! Tu solicitud de turno para <strong>" + servicioTexto + "</strong> fue registrada. Nos comunicaremos al WhatsApp para cordinar el horario.";

    document.getElementById("form-turnos").reset();
    document.getElementById("precio-mostrado").innerHTML = "Selecciona un tratamiento para ver su valor.";
    document.getElementById("resultado-sena").innerHTML = "";
}
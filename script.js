let empresa = "AEROTECSUP";
let precioParis = 899;

function elegirDestino() {
    alert("¡Bienvenido a " + empresa + "! Vamos a elegir tu próximo destino.");
}

function buscarDestino() {
    let destino = document.getElementById("destino").value;
    if (destino == "") {
        alert("Escribe a dónde quieres viajar.");
        return false;
    } else {
        alert("Buscando viajes a " + destino + "...");
        return true;
    }
}

function verDescuento() {
    let personas = prompt("¿Cuántas personas viajarían a París?");
    if (personas >= 1) {
        let descuento = precioParis * 0.20;
        let precioFinal = precioParis - descuento;
        let total = precioFinal * personas;
        alert("Torre Eiffel, Francia\nPrecio normal: S/" + precioParis + "\nCon 20% de descuento: S/" + precioFinal + " por persona\nTotal para " + personas + " persona(s): S/" + total);
    } else {
        alert("Ingresa un número válido de personas.");
    }
}

function avisoReserva() {
    alert("Completa tus datos para reservar tu viaje.");
}

function calcularTotal() {
    let precio = document.getElementById("destino").value;
    let personas = document.getElementById("personas").value;
    let total = precio * personas;
    document.getElementById("total").textContent = "S/" + total;
    return total;
}

function confirmarReserva() {
    let personas = document.getElementById("personas").value;
    let total = calcularTotal();
    alert("Reserva para " + personas + " persona(s).\nTotal a pagar: S/" + total);
    return true;
}

function enviarMensaje() {
    alert("Gracias por escribirnos. Se abrirá tu correo para enviar el mensaje.");
    return true;
}

function despedida() {
    alert("¡Gracias por viajar con " + empresa + "!");
}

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

function agregarCarrito(nombre, precio) {
    let lista = localStorage.getItem("lista");
    let total = localStorage.getItem("total");
    let cantidad = localStorage.getItem("cantidad");
    if (lista == null) {
        lista = "";
        total = 0;
        cantidad = 0;
    }
    lista = lista + '<li class="list-group-item d-flex justify-content-between"><span>' + nombre + '</span><strong>S/' + precio + '</strong></li>';
    total = Number(total) + precio;
    cantidad = Number(cantidad) + 1;
    localStorage.setItem("lista", lista);
    localStorage.setItem("total", total);
    localStorage.setItem("cantidad", cantidad);
    mostrarCarrito();
    alert(nombre + " se agregó a tu carrito.");
}

function mostrarCarrito() {
    let lista = localStorage.getItem("lista");
    let total = localStorage.getItem("total");
    let cantidad = localStorage.getItem("cantidad");
    if (lista == null || lista == "") {
        document.getElementById("listaCarrito").innerHTML = '<li class="list-group-item">Tu carrito está vacío.</li>';
        document.getElementById("totalCarrito").textContent = "S/0";
        document.getElementById("cantidadCarrito").textContent = 0;
    } else {
        document.getElementById("listaCarrito").innerHTML = lista;
        document.getElementById("totalCarrito").textContent = "S/" + total;
        document.getElementById("cantidadCarrito").textContent = cantidad;
    }
}

function vaciarCarrito() {
    localStorage.removeItem("lista");
    localStorage.removeItem("total");
    localStorage.removeItem("cantidad");
    mostrarCarrito();
}

function finalizarPedido() {
    let cantidad = localStorage.getItem("cantidad");
    let total = localStorage.getItem("total");
    if (cantidad == null) {
        alert("Tu carrito está vacío. Agrega un destino primero.");
    } else {
        alert("¡Pedido recibido! " + cantidad + " viaje(s) por un total de S/" + total + ". Te enviaremos los detalles a tu correo.");
        vaciarCarrito();
    }
}

mostrarCarrito();

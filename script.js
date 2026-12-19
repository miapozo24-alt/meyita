
const paquete = document.getElementById("paquete");
const platillos = document.querySelectorAll(".platillo");

const mensaje = document.getElementById("mensaje");
const seleccionados = document.getElementById("seleccionados");
const total = document.getElementById("total");
const boton = document.getElementById("whatsapp");

function actualizarPedido() {

    const cantidadPermitida = Number(paquete.value);

    const elegidos = Array.from(platillos)
        .filter(platillo => platillo.checked);

    const cantidad = elegidos.length;

    const precio = Number(
        paquete.selectedOptions[0].dataset.price
    );

    if (cantidad > cantidadPermitida) {
        elegidos[elegidos.length - 1].checked = false;
        mensaje.textContent =
            "Solo puedes elegir " + cantidadPermitida +
            " guarnición(es) en este paquete.";

        return actualizarPedido();
    }

    seleccionados.textContent = cantidad
        ? elegidos.map(p => p.value).join(", ")
        : "No has seleccionado guarniciones.";

    total.textContent = "Total: $" + precio.toFixed(2);

    mensaje.textContent = "Has seleccionado " + cantidad +
        " de " + cantidadPermitida + " guarniciones.";
}

platillos.forEach(platillo => {
    platillo.addEventListener("change", actualizarPedido);
});

paquete.addEventListener("change", () => {
    platillos.forEach(platillo => {
        platillo.checked = false;
    });

    actualizarPedido();
});

boton.addEventListener("click", () => {

    const elegidos = Array.from(platillos)
        .filter(platillo => platillo.checked);

    const cantidadPermitida = Number(paquete.value);

    if (elegidos.length !== cantidadPermitida) {
        alert("Debes seleccionar exactamente " +
            cantidadPermitida + " guarnición(es).");
        return;
    }

    const precio = Number(
        paquete.selectedOptions[0].dataset.price
    );

    const lista = elegidos.map(p => p.value).join(", ");

    const mensajeWhatsApp =
        "Hola, quiero realizar un pedido en MEYITA.%0A" +
        "Paquete: " + cantidadPermitida + " guarnición(es).%0A" +
        "Platillos: " + lista + "%0A" +
        "Total: $" + precio.toFixed(2);

    const telefono = "529994510148";

    window.open(
        "https://wa.me/" + telefono + "?text=" + mensajeWhatsApp,
        "_blank"
    );
});

actualizarPedido();

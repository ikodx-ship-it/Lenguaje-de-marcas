const estado = document.querySelector("#estado");
const boton = document.querySelector("#recibir");

boton.addEventListener("click", function() {

    estado.textContent = "Equipo recibido. Pendiente de revisión.";

    boton.disabled = true;

    console.log("Recepción registrada: RT-204");

});
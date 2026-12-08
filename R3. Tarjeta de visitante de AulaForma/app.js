const nombre = document
    .querySelector("#nombre");

const tarjeta = document
    .querySelector("#tarjeta");

function actualizarTarjeta() {
    let texto = nombre.value.trim();

    if(texto == "") {
        tarjeta.textContent = "Escribe tu nombre.";
    } else {
        tarjeta.textContent = "Visitante: " + texto + ".";
    }

}

nombre.addEventListener("input", actualizarTarjeta);
console.log(tarjeta);


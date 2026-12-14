const boton = document
    .querySelector("#sumar");

const boton2 = document
    .querySelector("#restar");

const plazas = document
    .querySelector("#plazas");

const precio = document
    .querySelector("#precio");


let cantidad = 0;
let precioTotal = 0;

function aumentar() {
    if (cantidad < 5 ) {
        cantidad++;
        plazas.textContent = cantidad + " plazas";
        precioTotal = cantidad * 12;
        precio.textContent = "Precio: " + precioTotal;
    }
}

function disminuir() {
    if (cantidad > 0) {
        cantidad--;
        plazas.textContent = cantidad + " plazas";
        precioTotal = cantidad * 12;
        precio.textContent = "Precio: " + precioTotal;
    }
}

boton.addEventListener(
    "click", aumentar,
);
boton2.addEventListener(
    "click", disminuir,
);

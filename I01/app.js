const ficha = document
    .querySelector('#ficha');

const seleccionar = document
    .querySelector('#seleccionar');


function actualizarBoton() {
    const activa = ficha.classList.contains('seleccionada');

    if (activa) {
        seleccionar.textContent = "Quitar de mi seleccion";

    } else {
        seleccionar.textContent = "Agregar a mi seleccion";
    }   
seleccionar.setAttribute('aria-pressed', String(activa));
}

function alternarSeleccion() {
    ficha.classList.toggle('seleccionada');
    actualizarBoton();
}

actualizarBoton();
seleccionar.addEventListener('click', alternarSeleccion);
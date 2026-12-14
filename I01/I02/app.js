const ver = document
    .querySelector('#ver');

    const condiciones = document
    .querySelector('#condiciones');


function alternarCondiciones() {
    condiciones.hidden =!condiciones.hidden;
    const abierta = !condiciones.hidden;

    if (abierta) {
        ver.textContent = "Ocultar condiciones"; 
    } else {
        ver.textContent = "Ver condiciones";
    }

ver.setAttribute("aria-expanded",String(abierta));
console.log(abierta);
}

ver.addEventListener('click', alternarCondiciones);
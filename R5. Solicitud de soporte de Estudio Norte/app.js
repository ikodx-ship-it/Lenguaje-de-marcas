const nombre = document
    .querySelector("#nombre");

const incidencia = document
    .querySelector("#incidencia");

const vista = document
    .querySelector("#vista");

const estado = document
    .querySelector("#estado");

const preparar = document
    .querySelector("#preparar");


function actualizarVista() {

    let textoNombre = nombre.value.trim();
    let textoIncidencia = incidencia.value.trim();

    if (textoNombre == "" || textoIncidencia == "") {
    
       vista.textContent = "Completa nombre e incidencia.";

} else {

vista.textContent = "nombre: " + textoNombre;


    }
estado.textContent ="solicitud sin confirmar";
preparar.disabled = false;
}

function prepararSolicitud() {
let textoNombre = nombre.value.trim();
let textoIncidencia = incidencia.value.trim();

  if (textoNombre == "" || textoIncidencia == "") {
    
   estado.textContent = "Faltan datos: revisa nombre e incidencia.";
   preparar.disabled = false;

    console.log("solicitud incompleta");

} else {

estado.textContent = "Solicitud preparada para " + textoNombre + ".";

preparar.disabled = true;

console.log("Solicitud preparada para " + textoNombre + ".");



    }
}

nombre.addEventListener("input", actualizarVista);
incidencia.addEventListener("input", actualizarVista);
preparar.addEventListener("click", prepararSolicitud);
actualizarVista();
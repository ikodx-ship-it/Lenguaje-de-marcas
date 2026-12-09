const empresa = document
    .querySelector("#empresa");

const producto = document
    .querySelector("#producto");

const titulo = document.querySelector("#titulo");
const vista = document.querySelector("#vista");





function actualizarAnuncio() {

    let textoEmpresa = empresa.value.trim();
    let textoProducto = producto.value.trim();

    if (textoEmpresa == "" || textoProducto == "") {
    
       titulo.textContent = "Anuncio incompleto";
       vista.textContent = "Completa empresa y producto.";

} else {

titulo.textContent = "novedad de empresa" + textoEmpresa;
vista.textContent = textoEmpresa + " presenta : " + textoProducto + " .";

    }

}

empresa.addEventListener("input", actualizarAnuncio);
producto.addEventListener("input", actualizarAnuncio);
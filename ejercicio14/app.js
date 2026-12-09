const pregunta = document
    .getElementById('pregunta');

const respuesta = document
    .getElementById('respuesta');




function alternarPregunta() {
    respuesta.hidden = !respuesta.hidden;
}
if (respuesta.ariaExpanded === "false") {
    respuesta.ariaExpanded = "true";
} else {
    respuesta.ariaExpanded = "false"
}


respuesta.addEventListener(
    "click", alternarPregunta,

);

pregunta.addEventListener(
    "click", alternarPregunta,
);
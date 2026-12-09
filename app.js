const ficha = document
  .querySelector("#ficha");
const boton = document
  .querySelector("#favorito");

function alternarFavorito() {
  const activo = ficha.classList
    .toggle("destacada");
  boton.setAttribute(
    "aria-pressed", String(activo)
  );
  actualizarTexto(activo);
}

function actualizarTexto(activo) {
  if (activo) {
    boton.textContent = "Quitar favorito";
  } else {
    boton.textContent = "Añadir favorito";
  }
}

boton.addEventListener(
  "click", alternarFavorito
);

const boton2 = document
  .querySelector("#ver");
const info = document
  .querySelector("#info");
function alternar() {
  info.hidden = !info.hidden;
}
boton2.addEventListener(
  "click", alternar
);


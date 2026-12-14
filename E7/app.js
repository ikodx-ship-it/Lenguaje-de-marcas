
const talleres = [
    {
        nombre: "Diseño web",
        horario: "10:00 a 12:00",
        descripcion: "Aprende a crear páginas web."
    },
    {
        nombre: "Impresión 3D",
        horario: "16:00 a 18:00",
        descripcion: "Imprime tus diseños en 3D."
    },
    {
        nombre: "Robótica",
        horario: "12:00 a 14:00",
        descripcion: "Programa un robot sencillo."
    }
];

const selector = document.querySelector("#taller");
const titulo = document.querySelector("#titulo");
const horario = document.querySelector("#horario");
const descripcion = document.querySelector("#descripcion");


function actualizarTaller() {

    let posicion = selector.value;

    titulo.textContent = talleres[posicion].nombre;

    horario.textContent = "Horario " + talleres[posicion].horario;

    descripcion.textContent = talleres[posicion].descripcion;

}


// Detectar cuando cambiamos de taller
selector.addEventListener("change", actualizarTaller);


// Mostrar los datos del taller inicial
actualizarTaller();

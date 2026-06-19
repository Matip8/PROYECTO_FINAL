const URL_EVENTOS = "http://localhost:3000/eventos";

/**
 * CREAR EVENTO
 */
async function crearEvento() {

    const nombre = document.getElementById("nombreEvento").value.trim();
    const fecha = document.getElementById("fechaEvento").value;
    const lugar = document.getElementById("lugarEvento").value.trim();
    const capacidad = parseInt(document.getElementById("capacidadEvento").value);

    if (!nombre || !fecha || isNaN(capacidad)) {
        return alert("Datos incompletos");
    }


    // Validar fecha entre hoy y 4 meses
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const fechaIngresada = new Date(fecha);

    const max = new Date();
    max.setMonth(max.getMonth() + 4);
    max.setHours(0, 0, 0, 0);

    if (fechaIngresada < hoy || fechaIngresada > max) {
        return alert("La fecha debe estar entre hoy y los próximos 4 meses.");
    }

    await axios.post(URL_EVENTOS, {
        nombre,
        fecha,
        lugar,
        capacidad,
        estado: "Abierto"
    });

    obtenerEventos();
}

/**
 * OBTENER EVENTOS
 */
async function obtenerEventos() {
    const res = await axios.get(URL_EVENTOS);
    renderEventos(res.data);
}

/**
 * RENDER EVENTOS
 */
function renderEventos(eventos) {

    const lista = document.getElementById("listaEventos");
    lista.innerHTML = "";

    eventos.forEach(ev => {

        lista.innerHTML += `
            <div class="card">
                <p>ID: ${ev.id}</p>
                <h3>${ev.nombre}</h3>
                <p>${ev.fecha}</p>
                <p>${ev.lugar}</p>
                <p>${ev.estado}</p>

                <button class="delete" onclick="eliminarEvento('${ev.id}')">
                    Eliminar
                </button>

                <button class="primary" onclick="editarEvento('${ev.id}')">
                    Editar estado
                </button>
            </div>
        `;
    });
}

/**
 * ELIMINAR EVENTO
 */
async function eliminarEvento(id) {
    await axios.delete(`${URL_EVENTOS}/${id}`);
    obtenerEventos();
    obtenerInscripciones();
}

/**
 * EDITAR ESTADO
 */
async function editarEvento(id) {

    const op = prompt("1=Abierto 2=Cerrado");

    if (op === null) {
        return; // Cancelar
    }
    
    const estado = op === "1" ? "Abierto"
                  : op === "2" ? "Cerrado"
                  : null;

    if (!estado) return alert("Inválido");

    await axios.patch(`${URL_EVENTOS}/${id}`, { estado });

    obtenerEventos();
}
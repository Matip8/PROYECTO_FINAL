const URL_INSCRIPCIONES = "http://localhost:3000/inscripciones";

/**
 * CREAR
 */
async function crearInscripcion() {

    const eventoId = parseInt(document.getElementById("eventoId").value);
    const participanteId = parseInt(document.getElementById("participanteId").value);

    await axios.post(URL_INSCRIPCIONES, {
        eventoId,
        participanteId,
        fecha: new Date().toLocaleDateString(),
        estado: "Confirmado"
    });

    obtenerInscripciones();
}

/**
 * OBTENER
 */
async function obtenerInscripciones() {
    const res = await axios.get(URL_INSCRIPCIONES);
    renderInscripciones(res.data);
}

/**
 * RENDER
 */
function renderInscripciones(data) {

    const lista = document.getElementById("listaInscripciones");
    lista.innerHTML = "";

    data.forEach(i => {

        lista.innerHTML += `
            <div class="card">
                <p>ID: ${i.id}</p>
                <p>Evento: ${i.eventoId}</p>
                <p>Participante: ${i.participanteId}</p>

                <button class="delete" onclick="eliminarInscripcion('${i.id}')">
                    Eliminar
                </button>
            </div>
        `;
    });
}

/**
 * DELETE
 */
async function eliminarInscripcion(id) {
    await axios.delete(`${URL_INSCRIPCIONES}/${id}`);
    obtenerInscripciones();
}
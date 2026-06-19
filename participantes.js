const URL_PARTICIPANTES = "http://localhost:3000/participantes";

/**
 * CREAR PARTICIPANTE
 */
async function crearParticipante() {

    const nombre = document.getElementById("nombreParticipante").value.trim();
    const correo = document.getElementById("correoParticipante").value.trim();
    const telefono = document.getElementById("telefonoParticipante").value.trim();

    if (nombre.split(" ").length < 2) return alert("Nombre completo");
    if (!correo.includes("@")) return alert("Correo inválido");
    if (!/^\d{10,13}$/.test(telefono)) return alert("Tel inválido");

    await axios.post(URL_PARTICIPANTES, {
        nombre,
        correo,
        telefono
    });

    obtenerParticipantes();
}

/**
 * OBTENER
 */
async function obtenerParticipantes() {
    const res = await axios.get(URL_PARTICIPANTES);
    renderParticipantes(res.data);
}

/**
 * RENDER
 */
function renderParticipantes(data) {

    const lista = document.getElementById("listaParticipantes");
    lista.innerHTML = "";

    data.forEach(p => {

        lista.innerHTML += `
            <div class="card">
                <p>ID: ${p.id}</p>
                <h3>${p.nombre}</h3>
                <p>${p.correo}</p>
                <p>${p.telefono}</p>

                <button class="delete" onclick="eliminarParticipante('${p.id}')">
                    Eliminar
                </button>
            </div>
        `;
    });
}

/**
 * DELETE + INSCRIPCIONES
 */
async function eliminarParticipante(id) {

    const ins = await axios.get("http://localhost:3000/inscripciones");

    const relacionadas = ins.data.filter(i => i.participanteId === id);

    for (const i of relacionadas) {
        await axios.delete(`http://localhost:3000/inscripciones/${i.id}`);
    }

    await axios.delete(`${URL_PARTICIPANTES}/${id}`);

    obtenerParticipantes();
    obtenerInscripciones();
}
/**
 * Inicialización de la app
 */


window.addEventListener("load", () => {

    obtenerEventos();
    obtenerParticipantes();
    obtenerInscripciones();

    // 📅 FECHAS (hoy + 4 meses)
    const hoy = new Date().toISOString().split("T")[0];

    const max = new Date();
    max.setMonth(max.getMonth() + 4);

    document.getElementById("fechaEvento").min = hoy;
    document.getElementById("fechaEvento").max = max.toISOString().split("T")[0];

    // 🌙 MODO OSCURO
    const btn = document.querySelector(".dark-toggle");

    const darkSaved = localStorage.getItem("dark") === "true";

    if (darkSaved) {
        document.body.classList.add("dark");
        btn.textContent = "☀️ Modo claro";
    } else {
        document.body.classList.remove("dark");
        btn.textContent = "🌙 Modo oscuro";
    }
});

/**
 * 🌙 Alternar modo oscuro / claro
 */
function toggleDarkMode() {

    document.body.classList.toggle("dark");

    const btn = document.querySelector(".dark-toggle");

    // Guardar estado
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("dark", isDark);

    // Cambiar texto del botón según estado
    if (isDark) {
        btn.textContent = "☀️ Modo claro";
    } else {
        btn.textContent = "🌙 Modo oscuro";
    }
}
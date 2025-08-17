document.getElementById("form-name").addEventListener("submit", function(e) {
    e.preventDefault();
    const nombre = document.getElementById("name").value.trim();

    if (nombre !== "") {
        document.getElementById("welcome-message").textContent = `Mucho gusto, ${nombre}. 
        Esta es una página personal donde comparto información sobre mí, mis intereses/hobbies y cómo puedes contactarme.
        Sin más que agregar, espero que disfrutes de la página y comencemos.`;
        document.getElementById("form-name").style.display = "none";
    }
});

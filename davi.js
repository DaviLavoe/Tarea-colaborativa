document.addEventListener("DOMContentLoaded", () => {
    const btnSaludo = document.getElementById("btnSaludo");
    const mensaje = document.getElementById("mensaje");

    btnSaludo.addEventListener("click", () => {
        mensaje.textContent = "Profe Valdi pongame 20 p";
        mensaje.style.display = "block";

        mensaje.animate([
            { opacity: 0, transform: 'scale(0.8)' },
            { opacity: 1, transform: 'scale(1)' }
        ], {
            duration: 500,
            easing: 'ease-out'
        });
    });
});

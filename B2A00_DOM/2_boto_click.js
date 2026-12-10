const boto = document.getElementById("boto");
const paragraf = document.getElementById("paragraf");

let contador = 0;

boto.addEventListener("click", () => {
    contador++;
    paragraf.textContent = "Clics: " + contador;
});
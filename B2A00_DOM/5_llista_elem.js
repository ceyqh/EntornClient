const input = document.getElementById("input");
const boto = document.getElementById("afegir");
const llista = document.getElementById("llista");

boto.addEventListener("click", () => {
    const li = document.createElement("li");
    li.innerHTML = input.value;

    llista.appendChild(li);
})
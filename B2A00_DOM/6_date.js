const boto = document.getElementById("registrar");

boto.addEventListener("click", () => {
    const p = document.createElement("p");
    const data = new Date();
    p.textContent = "Registrat el " + data.getDate() + "/" + (data.getMonth() + 1) + "/" + data.getFullYear() + " a les " + data.getHours() + ":" + data.getMinutes();

    document.body.appendChild(p);
})
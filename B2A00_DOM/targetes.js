const boto = document.getElementById("publicar");
const titol = document.getElementById("titol");
const cos = document.getElementById("cos");

boto.addEventListener("click", () => {
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const small = document.createElement("small");

    h3.textContent = titol.value;
    p.textContent = cos.value;

    const data = new Date();
    small.textContent = data.getDate() + "/" + (data.getMonth() + 1) + "/" + data.getFullYear();

    div.style.backgroundColor = "grey";
    // div.style.display = "block";
    div.style.width = "300px";
    div.style.overflowY = "auto";
    div.style.marginBottom = "20px"
    div.style.marginTop = "20px"

    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(small);

    document.body.appendChild(div);
})
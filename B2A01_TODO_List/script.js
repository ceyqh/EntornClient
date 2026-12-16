const afegir = document.getElementById("afegir");
const contenidorTasques = document.getElementById("contenidorTasques");

afegir.addEventListener("click", () =>{
    const inputTitol = document.getElementById("inputTitol");
    const inputDescripcio = document.getElementById("inputDescripcio");

    // Contenidor principal
    const div = document.createElement("div");
    div.style.display = "grid";
    div.style.gridTemplateColumns = "4fr 1fr";
    div.style.backgroundColor = "white";
    div.style.border = "2px solid black";
    div.style.margin = "1rem";
    div.style.padding = "1rem";

    // Contenidor contingut
    const divContingut = document.createElement("div");

    // Contenidor botó
    const divboto = document.createElement("div");
    divboto.style.display = "flex";
    divboto.style.justifyContent = "right";

    // Títol
    const titol = document.createElement("h2");
    titol.textContent = inputTitol.value;
    titol.style.marginBottom  = "5px"

    // Descripció
    const descripcio = document.createElement("p");
    descripcio.textContent = inputDescripcio.value;
    descripcio.style.marginBottom  = "20px"

    // Data
    const data = document.createElement("p");   
    const dataActual = new Date();
    data.textContent = dataActual.getDate() + "/" + (dataActual.getMonth() + 1) + "/" + dataActual.getFullYear();
    data.style.fontSize = "10px";

    // Botó esborrar
    const botoEsborrar = document.createElement("button");
    botoEsborrar.textContent = "Fet";
    botoEsborrar.addEventListener("click", () => {
        contenidorTasques.removeChild(div);
    });
    
    divContingut.appendChild(titol);
    divContingut.appendChild(descripcio);
    divContingut.appendChild(data);
    divboto.appendChild(botoEsborrar);
    
    div.appendChild(divContingut);
    div.appendChild(divboto);

    contenidorTasques.appendChild(div);
});
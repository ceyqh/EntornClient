let colorVermell = 0;
let colorVerd = 0;
let colorBlau = 0;

let colorFonsVermell = 0;
let colorFonsVerd = 0;
let colorFonsBlau = 0;

const contenidorColor = document.getElementById("contenidorColor");

const vermell = document.getElementById("vermell");
const vermellEtiqueta = document.getElementById("vermellEtiqueta");

const verd = document.getElementById("verd");
const verdEtiqueta = document.getElementById("verdEtiqueta");

const blau = document.getElementById("blau");
const blauEtiqueta = document.getElementById("blauEtiqueta");

const missatge = document.getElementById("missatge");

// Reiniciar
const reiniciar = document.getElementById("reiniciar");
reiniciar.style.display = "none";
reiniciar.addEventListener("click", () => {
    AssignarColors();
    
    vermell.disabled = false;
    verd.disabled = false;
    blau.disabled = false;
});

// Començar
AssignarColors();

// Si tan el fons com el block son del mateix color
if (colorVermell == colorFonsVermell && colorVerd == colorFonsVerd && colorBlau == colorFonsBlau){
    missatge.textContent = "S'han generat els mateixos colors, torna a començar."
    vermell.disabled = true;
    verd.disabled = true;
    blau.disabled = true;

    reiniciar.style.display = "block";
}

// Esdeveniment Vermell
vermell.addEventListener("input", () => {
    if (colorVermell == colorFonsVermell && colorVerd == colorFonsVerd && colorBlau == colorFonsBlau){
        missatge.textContent = "Ho has endevinat!";
        vermell.disabled = true;
        verd.disabled = true;
        blau.disabled = true;
        reiniciar.style.display = "block";
    }
    else {
        colorVermell = vermell.value;
        contenidorColor.style.backgroundColor = "rgb(" + vermell.value + ", " + colorVerd + ", " + colorBlau + ")";
        vermellEtiqueta.textContent = "Vermell (" + colorVermell + "-255)";
    }
    InfoColors();
});

// Esdeveniment Verd
verd.addEventListener("input", () => {
    if (colorVermell == colorFonsVermell && colorVerd == colorFonsVerd && colorBlau == colorFonsBlau){
        missatge.textContent = "Ho has endevinat!";
        vermell.disabled = true;
        verd.disabled = true;
        blau.disabled = true;
        reiniciar.style.display = "block";
    }
    else {
        colorVerd = verd.value;
        contenidorColor.style.backgroundColor = "rgb(" + colorVermell + ", " + colorVerd + ", " + colorBlau + ")";
        verdEtiqueta.textContent = "Verd (" + colorVerd + "-255)";
    }
    InfoColors();
});

// Esdeveniment Blau
blau.addEventListener("input", () => {
    if (colorVermell == colorFonsVermell && colorVerd == colorFonsVerd && colorBlau == colorFonsBlau){
        missatge.textContent = "Ho has endevinat!";
        vermell.disabled = true;
        verd.disabled = true;
        blau.disabled = true;
        reiniciar.style.display = "block";
    }
    else {
        colorBlau = blau.value;
        contenidorColor.style.backgroundColor = "rgb(" + colorVermell + ", " + colorVerd + ", " + colorBlau + ")";
        blauEtiqueta.textContent = "Blau (" + colorBlau + "-255)";
    }
    InfoColors();
});

// Assignar colors
function AssignarColors(){
    colorVermell = Math.floor(Math.random() * 256);
    colorVerd = Math.floor(Math.random() * 256);
    colorBlau = Math.floor(Math.random() * 256);
    contenidorColor.style.backgroundColor = "rgb(" + colorVermell + ", " + colorVerd + ", " + colorBlau + ")";

    colorFonsVermell = Math.floor(Math.random() * 256);
    colorFonsVerd = Math.floor(Math.random() * 256);
    colorFonsBlau = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = "rgb(" + colorFonsVermell + ", " + colorFonsVerd + ", " + colorFonsBlau + ")";

    vermell.value = colorVermell;
    verd.value = colorVerd;
    blau.value = colorBlau;

    vermellEtiqueta.textContent = "Vermell (" + colorVermell + "-255)";
    verdEtiqueta.textContent = "Verd (" + colorVerd + "-255)";
    blauEtiqueta.textContent = "Blau (" + colorBlau + "-255)";

    missatge.textContent = "";
    reiniciar.style.display = "none";

    InfoColors();
}

// Info
function InfoColors(){
    console.log("Fons vermell: " + colorFonsVermell);
    console.log("Fons verd: " + colorFonsVerd);
    console.log("Fons blau: " + colorFonsBlau);
    console.log("Vermell: " + colorVermell);
    console.log("Verd: " + colorVerd);
    console.log("Blau: " + colorBlau);
    console.log("----------------------");
}


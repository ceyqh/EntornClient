let dataNaixement = prompt("Introdueix la teva data de naixement:");
const comprovarData = dataNaixement.search(/^([0-9]{2})\/([0-9]{2})\/([0-9]{4})$/);

if (comprovarData == -1) {
    alert("Format de la data incorrecte, el format ha de ser: dd/mm/aaaa");
}
else {
    let dataEuropea = dataNaixement.split("/");
    [dataEuropea[0], dataEuropea[1]] = [dataEuropea[1], dataEuropea[0]];
    dataEuropea = dataEuropea.join("/");

    const dataActual = new Date();
    const dataEntrada = new Date(dataEuropea);

    if (dataEntrada == "Invalid Date") {
        alert("La data no existeix.");
    }
    else if (dataEntrada > dataActual) {
        alert("No pots introduïr una data futura.");
    }
    else {
        let anys = dataActual.getFullYear() - dataEntrada.getFullYear();
        let dia = "";

        switch (dataEntrada.getDay()) {
            case 1: dia = "dilluns";
                break;
            case 2: dia = "dimarts";
                break;
            case 3: dia = "dimecres";
                break;
            case 4: dia = "dijous";
                break;
            case 5: dia = "divendres";
                break;
            case 6: dia = "dissabte";
                break;
            case 0: dia = "diumenge";
                break;
        }
        alert("Edat de l'usuari: " + anys + " i va néixer un " + dia + ".");
    }
}
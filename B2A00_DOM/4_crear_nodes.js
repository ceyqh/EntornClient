const p1 = document.createElement("p");
const text1 = document.createTextNode("Formo part del primer paràgraf creat a partir de Javascript creant nodes al DOM");
p1.appendChild(text1);
document.body.appendChild(p1);

const p2 = document.createElement("p");
const text2 = document.createTextNode("Jo sóc el segon paràgraf creat de la mateixa manera.");
p2.appendChild(text2);
document.body.appendChild(p2);
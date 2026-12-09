const boto = document.querySelector("#boto");
const input = document.querySelector("#input"); 
const salutacio = document.querySelector("#salutacio");

boto.addEventListener("click", () => {
    if (input.value == ""){
        alert("El camp no pot quedar buit.");
    }
    else {
        salutacio.textContent = "Hola, " + input.value + "!";
        
        document.body.removeChild(boto);
        document.body.removeChild(input);
    }
});
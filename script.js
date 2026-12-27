console.log("Hola mundo desde javascript");
let inscripciones = 0;
const botones = document.querySelectorAll("button");

botones.forEach(function (boton)  {
    boton.addEventListener("click", function () {
        inscripciones = inscripciones + 1;
        console.log("Número de inscripciones: " + inscripciones);
        alert("¡Gracias por inscribirte! Número de inscripciones: " + inscripciones);
        boton.textContent = "Inscrito ✓";
        boton.style.backgroundColor = "green";
        boton.disabled = true;
    });
});
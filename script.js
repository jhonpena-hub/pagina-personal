console.log("Hola mundo desde javascript");
let inscripciones = 0;
const botones = document.querySelectorAll("button");
const contador = document.getElementById("contador");

botones.forEach(function (boton)  {
    boton.addEventListener("click", function () {
        inscripciones = inscripciones + 1;
        contador.textContent = "Cursos inscritos: " + inscripciones;
        boton.textContent = "Inscrito ✓";
        boton.style.backgroundColor = "green";
        boton.disabled = true;
        if (inscripciones >= 3) {
            contador.textContent = "¡Te inscribiste a todos los cursos! 🎉";
        }
    });
});
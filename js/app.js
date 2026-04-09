// botón iniciar aplicación
const startButton = document.getElementById("startApp");

// evento click del botón
startButton.addEventListener("click", () => {

    // solicitar número
     let numero = prompt("Ingresa un número");

     // mostrar el número en la consola
     console.log("Número ingresado:", numero);

});
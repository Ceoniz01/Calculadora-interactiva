// botón iniciar aplicación
const startButton = document.getElementById("startApp");

// evento click del botón
startButton.addEventListener("click", () => {

    // solicitar número
    let input = prompt("Ingresa un número");

    // reemplazar coma por punto para que el valor sea válido
    input = input.replace(",", ".");
    
     // convertir el valor a número
    let numero = Number(input);

    // verificar si es un número válido
    if (isNaN(numero)) {
      // mensaje de error
      console.log("Error: Debes ingresar un número válido");

    } else {
    // número correcto
    console.log("Número válido:", numero);
    }
});
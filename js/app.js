// FUNCIONES
// función de suma
function sumar(a, b) {
    return a + b;
}

// botón iniciar aplicación
const startButton = document.getElementById("startApp");

// evento click del botón
startButton.addEventListener("click", () => {

    // solicitar número
    let input = prompt("Ingresa un número");

    // reemplazar coma por punto para que el valor sea válido
    input = input.replace(",", ".");
    
    // convertir el valor a número
    let numero1 = Number(input);

    // verificar si es un número válido
    if (isNaN(numero1)) {
      // mensaje de error
      console.log("Error: Debes ingresar un número válido");

    } else {
    // número correcto
    console.log("Número válido:", numero1);
    return;
    }

    // NÚMERO 2
    let input2 = prompt("Ingresa el segundo número");

    // reemplazar coma por punto para que el valor sea válido
    input2 = input2.replace(",", ".");

    // convertir el valor a número
    let numero2 = Number(input2);

    // verificar si es un número 2 es válido
    if (isNaN(numero2)) {
    
    // mensaje de error número 2
    console.log("Error: el segundo número no es válido");
    return;
    }

    // comando de que sume los numeros 1 y 2
    let resultado = sumar(numero1, numero2);

    // resultado de la suma
    console.log("Resultado de la suma:", resultado);

});
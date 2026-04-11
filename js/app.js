// HISTORIAL
let historial = [];

// FUNCIONES
// función de suma
function sumar(a, b) {
    return a + b;
}

// función resta
function restar(a, b) {
    return a - b;
}

// función multiplicar
function multiplicar(a, b) {
    return a * b;
}

// función dividir
function dividir(a, b) {
   if (b === 0) {
            alert("No se puede dividir por 0");
            return null;
        }
        return a / b;
    }

// APLICACIÓN CALCULADORA INTERACTIVA
// botón iniciar aplicación
const startButton = document.getElementById("startApp");

// evento click del botón
startButton.addEventListener("click", () => {

    // solicitar número 1
    let input = prompt("Ingresa un número");

    // reemplazar coma por punto para que el valor sea válido
    input = input.replace(",", ".");
    
    // convertir el valor a número 1
    let numero1 = Number(input);

    // verificar si es un número válido
    if (isNaN(numero1)) {
      // mensaje de error
      alert("Número no válido");
      return;

    // reemplazar coma por punto para que el valor sea válido
    input = input.replace(",", ".");

    } else {
    // número correcto
    console.log("Número válido:", numero1);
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
    alert("Operación cancelada, número no válido");
    return;
    }

    // Escoger la operación
    let operacion = prompt("Elige operación: +, -, *, /");

    // En caso de que la operación sea inválida
    if (operacion === null) {
        alert("Operación cancelada");
        return;
    }

    let resultado;

    // switch
    switch (operacion) {

        case "+":
            resultado = sumar(numero1, numero2);
            break;

        case "-":
            resultado = restar(numero1, numero2);
            break;

        case "*":
            resultado = multiplicar(numero1, numero2);
            break;

        case "/":
            resultado = dividir(numero1, numero2);
            if (resultado === null) return;
            break;

        default:
            alert("Operación no válida");
            return;
    }

    // mostrar resultado
    alert(`${numero1} ${operacion} ${numero2} = ${resultado}`);

    // mostrar historial objetos
    let operacionObj = {
        numero1: numero1,
        numero2: numero2,
        operacion: operacion,
        resultado: resultado
    };

    // guardar en historial
    historial.push(operacionObj);

    // mostrar historial
    console.log("Historial completo:", historial);

});
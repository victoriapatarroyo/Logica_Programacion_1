const prompt = require("prompt-sync")();

// Función que realiza la comparación entre tres números
function compararNumeros(numero1, numero2, numero3) {

    if (numero1 == numero2 && numero2 == numero3) {
        console.log("Hay números iguales");
     } else {
        let numeroMayor = 0;
        let numeroMedio = 0;
        let numeroMenor = 0;

        if (numero1 >= numero2 && numero1 >= numero3) {  
            numeroMayor = numero1;
            if(numero2 >= numero3) {
                numeroMedio = numero2;
                numeroMenor = numero3;
            } else {
                numeroMedio = numero3;
                numeromenor = numero1;
            }
        }    
        if (numero2 >= numero1 && numero2 >= numero3) {
            numeroMayor = numero2;
            if(numero1 >= numero3) {
                numeroMedio = numero1;
                numeroMenor = numero3;
            } else {
                numeroMedio = numero3;
                numeroMenor = numero1;
            }
        }
        if (numero3 >= numero1 && numero3 >= numero2) {
            numeroMayor = numero3;
            if (numero1 >= numero2) {
                numeroMedio = numero1;
                numeroMenor = numero2;
            } else {
                numeroMedio = numero2;
                numeroMenor = numero1;
            }
        }
        console.log(`${numeroMayor}, ${numeroMedio}, ${numeroMenor}`);
        console.log(`${numeroMenor}, ${numeroMedio}, ${numeroMayor}`);
    }
}

// Función que verifica que el contenido de la variable sea un número
function compararTipo(numero) {
    return typeof numero == "number" && !isNaN(numero);
}


// Solicito números al usuario
let numero1 = Number(prompt("Ingrese el primer número: "));
let numero2 = Number(prompt("Ingrese el segundo número: "));
let numero3 = Number(prompt("Ingrese el tercer número: "));

// Verifica que los datos ingresados correspondan a números
if(compararTipo(numero1) && compararTipo(numero2) && compararTipo(numero3)) {
    compararNumeros(numero1, numero2, numero3);
} else {
    console.log("Error. Algunos datos ingresados no son números")
}
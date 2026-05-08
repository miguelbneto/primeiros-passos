const prompt = require('prompt-sync')();

let numero = parseInt(prompt("Insira o  número inteiro: "));

if (numero > 0) {
    console.log("Positivo");       
} else if (numero < 0) {
    console.log("Negativo");       
} else {
    console.log("Zero");            
}
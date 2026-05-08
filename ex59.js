const prompt = require ('prompt-sync')();



let dividendo = parseInt(prompt("Digite o dividendo: "));
let divisor = parseInt(prompt("Digite o divisor: "));

let resultado = 0;

while (dividendo >= divisor) {
    dividendo = dividendo - divisor;
    resultado = resultado + 1;
}

console.log(`Resultado da divisão: ${resultado}`);
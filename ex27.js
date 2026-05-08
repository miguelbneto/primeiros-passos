const prompt = require('prompt-sync')();

const num1 = parseInt(prompt("Insira o primeiro número inteiro: "));
const num2 = parseInt(prompt("Insira o segundo número inteiro: "));

let diferenca;

if (num1 > num2) {
    diferenca = num1 - num2;
} else {
    diferenca = num2 - num1;
}

console.log(`${diferenca}`);
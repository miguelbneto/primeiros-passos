const prompt = require('prompt-sync')();

const num1 = parseInt(prompt("Insira o primeiro número inteiro: "));
const num2 = parseInt(prompt("Insira o segundo número inteiro: "));

const divisao   = num1 / num2;
const quadrado  = divisao * divisao;

console.log(`${parseInt(quadrado)}`);
const prompt = require('prompt-sync')();

const numero = parseInt(prompt("Insira um número inteiro: "));

if (numero % 2 === 0) {
    console.log("Par");
} else {
    console.log("Ímpar");
}
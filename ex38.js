const prompt = require('prompt-sync')();

const valor = parseInt(prompt("Insira um valor inteiro: "));

if (valor <= 3) {
    console.log(valor);
}
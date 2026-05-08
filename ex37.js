const prompt = require('prompt-sync')();

const valor = parseInt(prompt("Insira um valor numérico inteiro: "));

if (valor >= 1 && valor <= 9) {
    console.log("Valor está na faixa permitida");
} else {
    console.log("Valor não está na faixa permitida");
}
const prompt = require ('prompt-sync')();

const prompt = require('prompt-sync')();

let somatorio = 0;
let totalValores = 0;
let media = 0;

while (true) {
    let valor = parseFloat(prompt("Digite um valor positivo (zero ou negativo para encerrar): "));

    if (valor <= 0) {
        break;
    }

    somatorio = somatorio + valor;
    totalValores = totalValores + 1;
    media = somatorio / totalValores;
}

console.log(`Somatório: ${somatorio}`);
console.log(`Média: ${media}`);
console.log(`Total de valores lidos: ${totalValores}`);
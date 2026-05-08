const prompt = require ('prompt-sync')();

const prompt = require('prompt-sync')();

let somatorio = 0;
let contador = 0;

while (contador < 10) {
    let valor = parseFloat(prompt(`Digite o ${contador + 1}º valor: `));
    somatorio = somatorio + valor;
    contador++;
}

let media = somatorio / 10;

console.log(`Somatório: ${somatorio}`);
console.log(`Média: ${media}`);
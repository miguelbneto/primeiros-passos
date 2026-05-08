const prompt = require ('prompt-sync')();



let maior = -1;
let menor = -1;

do {
    let valor = parseInt(prompt("Digite um valor positivo (negativo para encerrar): "));

    if (valor >= 0) {
        if (maior < valor) {
            maior = valor;
        }
        if (menor === -1 || menor > valor) {
            menor = valor;
        }
    } else {
        break;
    }

} while (true);

console.log(`Maior valor: ${maior}`);
console.log(`Menor valor: ${menor}`);
const prompt = require ('prompt-sync')();

let resultado = 1n;

for (let numero = 1; numero <= 100; numero += 2) {
    for (let valor = 1n; valor <= numero; valor++) {
        resultado = resultado * valor;
    }
}

console.log(`Resultado: ${resultado}`);
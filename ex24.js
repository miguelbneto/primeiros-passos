const prompt = require('prompt-sync')();

const base   = parseFloat(prompt("Insira a base: "));
const indice = parseFloat(prompt("Insira o índice: "));

const raiz = Math.pow(base, 1 / indice);

console.log(`${raiz.toFixed(1)}`);
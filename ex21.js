const prompt = require('prompt-sync')();

const base     = parseInt(prompt("Insira a base: "));
const expoente = parseInt(prompt("Insira o expoente: "));

const potencia = Math.pow(base, expoente);

console.log(`${potencia}`);
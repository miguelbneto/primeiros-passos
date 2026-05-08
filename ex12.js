const prompt = require ('prompt-sync')();

const cotacaodolar = 4.98;

console.log ("--- Conversao de real para dolar ---");

let valoremreal = parseFloat(prompt("insira um valor em real:"));

let valoremdolar = valoremreal / cotacaodolar ;

console.log (`${valoremdolar.toFixed(1)}`);

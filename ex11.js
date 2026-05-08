const prompt = require ('prompt-sync')();

const cotacaodolar = 4.98 ;
console.log ("--- Conversao de dolar para real ---");

let valordolar = parseFloat(prompt("insira um valor em dolar:"));

let valoremreal = valordolar * cotacaodolar ;

console.log (`${valoremreal.toFixed(1)}`);
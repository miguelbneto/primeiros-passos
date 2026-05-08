const prompt = require ('prompt-sync')();
console.log ("--- Area da circunferencia --- ");

let raio = (prompt("insira o valor do raio da circunferencia"));
let area = 3.14 * raio * raio ;

console.log (`${area}`);
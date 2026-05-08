const prompt = require ('prompt-sync')();

console.log ("--- calculo ---");

let num1 = (prompt("insira o primeiro num1:"));
let num2 = (prompt("insira o segundo num2:"));

let diferenca = num1 - num2 ;

console.log (`${diferenca}`);
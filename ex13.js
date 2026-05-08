const prompt = require ('prompt-sync')();

console.log ("--- soma dos quadrados ---");

let num1 = (prompt("insira o  num1"));
let num2 = (prompt("insira o  num2"));
let num3 = (prompt("insira o  num3"));

let somaquadrados = (num1 * num1) + (num2 * num2) + (num3 * num3)

console.log (`${somaquadrados}`);
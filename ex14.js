const prompt = require ('prompt-sync')();

console.log ("--- soma dos quadrados ---");

let num1 = parseInt(prompt("insira o  num1:"));
let num2 = parseInt(prompt("insira o  num2:"));
let num3 = parseInt(prompt("insira o  num3:"));

let soma = num1 + num2 + num3 ;
let quadradosoma = soma * soma ;

console.log (`${quadradosoma}`);
const prompt = require ('prompt-sync')();

console.log ("--- produto da soma ---");



let num1 = parseInt(prompt("insira o  num1:"));
let num2 = parseInt(prompt("insira o  num2:"));
let num3 = parseInt(prompt("insira o  num3:"));
let num4 = parseInt(prompt("insira o  num4:"));

let produto = num1 * num3 ;
let soma = num2 + num4 ;

console.log (`${produto},${soma}`);
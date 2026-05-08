const prompt = require('prompt-sync')();

console.log("Cálculo do Quadrado");

let num = parseInt(prompt("Insira um valor numérico inteiro: "));
let quadrado = num * num;

console.log(`${quadrado}`);
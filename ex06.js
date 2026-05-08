const prompt = require ('prompt-sync')();

console.log ("--- troca de valores ---");

let a = (prompt("insira o valor para a variável A"));

let b = (prompt("insira o valor para a variável b"));

console.log(`Antes da troca - A = ${a}, B = ${b}`);

let temp = a;
a = b;
b = temp;

console.log(`Após a troca - A = ${a}, B = ${b}`);


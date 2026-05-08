const prompt = require ('prompt-sync')();
console.log ("--- novo salario --- ");
let salario = parseInt(prompt("insira o valor do salario mensal"));
let aumentoporc = parseInt(prompt("insira a porcentagem de aumento do salario"));
let aumento = salario * (aumentoporc / 100);
let novosalario = salario + aumento ;

console.log (`${novosalario}, ${aumento}`);
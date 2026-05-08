const prompt = require ('prompt-sync')();

const prompt = require('prompt-sync')();


let base = parseFloat(prompt("Digite a base: "));
let expoente = parseInt(prompt("Digite o expoente: "));


let potencia = base;


for (let i = 1; i <= expoente; i++) {
    potencia = potencia * base;
}


console.log(`${base} elevado a ${expoente} = ${potencia}`);
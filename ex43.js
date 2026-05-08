const prompt = require('prompt-sync')();

const prompt = require('prompt-sync')();

let numero = parseInt(prompt("Digite um número para ver a tabuada: "));

let multiplicador = 1;

while (multiplicador <= 10) {
    let produto = numero * multiplicador;
    console.log(`${numero} x ${multiplicador} = ${produto}`);
    multiplicador++; 
}
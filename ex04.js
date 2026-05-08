const prompt = require('prompt-sync')();

console.log("--- combustivel em uma viagem ---");

let distancia = (prompt("insira a distância percorrida em quilômetros:"));

let consumo = (prompt("insira o consumo do veículo em quilômetros por litro:"));


let litros  = distancia / consumo;


console.log(`A quantidade de combustível gasta na viagem é de ${litros} litros.`);

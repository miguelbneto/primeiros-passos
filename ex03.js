const prompt = require('prompt-sync')();

console.log("--- Calculador de volume ---");

let raio = parseFloat(prompt("Digite o raio da base da lata (em cm):"));
let altura = parseFloat(prompt("Digite a altura da lata (em cm):"));


let volume = Math.PI * raio ** 2 * altura;


console.log(volume);
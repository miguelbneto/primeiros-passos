const prompt = require('prompt-sync')();

console.log("--- Conversor de temperatura ---");

let fahrenheit = parseFloat(prompt("Digite a temperatura em graus Fahrenheit:"));


let celsius = (fahrenheit - 32) * 5 / 9;

console.log(celsius);
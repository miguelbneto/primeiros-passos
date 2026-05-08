const prompt = require('prompt-sync')();

const raio = parseFloat(prompt("Insira o raio da esfera: "));

const volume = (4/3) * Math.PI * Math.pow(raio, 3);

console.log(`${volume.toFixed(2)}`);
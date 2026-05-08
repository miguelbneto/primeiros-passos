const prompt = require('prompt-sync')();

const pes = parseFloat(prompt("Insira a medida em pés: "));

const metros = pes * 0.3048;

console.log(`${metros.toFixed(3)}`);
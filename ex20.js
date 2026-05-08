const prompt = require('prompt-sync')();

const distanciaKm  = parseFloat(prompt("Insira a distância percorrida (km): "));
const tempoHoras   = parseFloat(prompt("Insira o tempo (horas): "));

const velocidadeMs = distanciaKm / tempoHoras / 3.6;

console.log(`Velocidade = ${velocidadeMs.toFixed(2)} m/s`);
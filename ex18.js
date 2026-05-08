const prompt = require('prompt-sync')();

const votosCand1  = parseInt(prompt("Votos válidos para o candidato 1: "));
const votosCand2  = parseInt(prompt("Votos válidos para o candidato 2: "));
const votosCand3  = parseInt(prompt("Votos válidos para o candidato 3: "));
const votosNulos  = parseInt(prompt("Votos nulos: "));
const votosBranco = parseInt(prompt("Votos em branco: "));

const totalEleitores = votosCand1 + votosCand2 + votosCand3 + votosNulos + votosBranco;

const percCand1  = (votosCand1  / totalEleitores) * 100;
const percCand2  = (votosCand2  / totalEleitores) * 100;
const percCand3  = (votosCand3  / totalEleitores) * 100;
const percNulos  = (votosNulos  / totalEleitores) * 100;
const percBranco = (votosBranco / totalEleitores) * 100;

console.log(`Total de eleitores: ${totalEleitores}`);
console.log(`Percentual de votos válidos:`);
console.log(`  Candidato 1: ${percCand1.toFixed(2)}%`);
console.log(`  Candidato 2: ${percCand2.toFixed(2)}%`);
console.log(`  Candidato 3: ${percCand3.toFixed(2)}%`);
console.log(`Percentual de votos nulos: ${percNulos.toFixed(2)}%`);
console.log(`Percentual de votos em branco: ${percBranco.toFixed(2)}%`);
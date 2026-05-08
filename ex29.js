const prompt = require('prompt-sync')();

console.log ("--- calculo da media ---");

const prompt = require('prompt-sync')();

const nota1 = parseFloat(prompt("Insira a nota 1: "));
const nota2 = parseFloat(prompt("Insira a nota 2: "));
const nota3 = parseFloat(prompt("Insira a nota 3: "));
const nota4 = parseFloat(prompt("Insira a nota 4: "));

const media = (nota1 + nota2 + nota3 + nota4) / 4;

if (media >= 5) {
    console.log(`Média: ${media}, Aprovado`);
} else {
    console.log(`Média: ${media}, Reprovado`);
}
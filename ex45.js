const prompt = require ('prompt-sync')();

let somapares = 0 ;

for (let numero = 2; numero <=500; numero +=2) { somapares = somapares + numero ;}


 console.log(`O somatório dos valores pares de 1 a 500 é: ${somapares}`);
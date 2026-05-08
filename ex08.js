const prompt = require ('prompt-sync')();

console.log ("--- volume ---");

let  valorcomp =  (prompt("insira o valor do comprimento da caixa retangular"));
let  valordlargura = (prompt("insira o valor da largura da caixa retangular"));
let  valoralt = (prompt("insira o valor da altura da caixa retangular"));

let volume = valorcomp * valordlargura * valoralt ;

console.log(`O${volume} reais.`);
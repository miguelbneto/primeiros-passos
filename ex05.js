const prompt = require ('prompt-sync')();

console.log ("--- valor de uma prestacao ---");

let vloriginal = (prompt("insira o valor original da prestação"));

let numerodemeses = (prompt("insira o número de meses em atraso"));

let txjrs = (prompt("insira a taxa de juros mensal"));

let valor = vloriginal * (1+(txjrs/100) * numerodemeses);

console.log(`O valor da prestação em atraso é de ${valor} reais.`);
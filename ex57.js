const prompt = require ('prompt-sync')();


let areaTotal = 0;
let continuar;

do {
    let nomeComodo = prompt("Nome do cômodo: ");
    let largura = parseFloat(prompt("Largura do cômodo (m): "));
    let comprimento = parseFloat(prompt("Comprimento do cômodo (m): "));

    let areaComodo = largura * comprimento;
    areaTotal = areaTotal + areaComodo;

    console.log(`Área do ${nomeComodo}: ${areaComodo} m²`);

    continuar = prompt("Deseja adicionar outro cômodo? (SIM/NÃO): ").toUpperCase();

} while (continuar === "SIM");

console.log(`Área total da residência: ${areaTotal} metros quadrados`);
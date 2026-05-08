const prompt = require ('prompt-sync')();


let totalGraos = 0;
let quadro = 1;


while (quadro <= 64) {
    let graosNoQuadro = 2 ** (quadro - 1);
    totalGraos = totalGraos + graosNoQuadro;
    quadro++;
}


console.log(`Total de grãos de trigo no tabuleiro de xadrez = ${totalGraos}`);
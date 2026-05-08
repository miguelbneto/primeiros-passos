const prompt = require('prompt-sync')();


console.log("--- Resolução de Equação de Segundo Grau (ax² + bx + c = 0) ---");
const a = parseInt(prompt("Insira o valor de a: "));
const b = parseInt(prompt("Insira o valor de b: "));
const c = parseInt(prompt("Insira o valor de c: "));


const delta = (b ** 2) - (4 * a * c);

if (a === 0) {
    console.log("O valor de 'a' deve ser diferente de 0 para ser uma equação de 2º grau.");
} else if (delta >= 0) {
    
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    
    console.log(`x1 = ${x1}, x2 = ${x2} (raízes da equação)`);
} else {

    console.log("Não existem raízes reais (Delta negativo).");
}
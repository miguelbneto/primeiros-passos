const prompt = require ('prompt-sync')();

// Exemplo em Pseudocódigo:
// INICIALIZAR soma COM 0
// contador = 1
// ENQUANTO contador <= 100 FAÇA
//     soma = soma + contador
//     contador = contador + 1
// EXIBIR soma
let soma = 0 ;
let contador = 1 ;

let soma = 0;
let contador = 1;


while (contador <= 100) {
    soma = soma + contador;
    contador++;
}

console.log(`A soma dos 100 primeiros números naturais é: ${soma}`);



const prompt = require ('prompt-sync')();

let numero = 15 ;


while (numero <= 200) {
    let quadrado = numero * numero;
    console.log(quadrado);
    numero += 3;
}
const prompt = require('prompt-sync')();

for (let numero = 15; numero <= 200; numero++) {
    let quadrado = numero * numero;
    console.log(`${numero}² = ${quadrado}`);
}

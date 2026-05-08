const prompt = require ('prompt-sync')();

let termo1 = 0;
let termo2 = 1;

console.log(termo1);
console.log(termo2);


let i = 3;
while (i <= 15) {
    let proximoTermo = termo1 + termo2;
    console.log(proximoTermo);
    termo1 = termo2;
    termo2 = proximoTermo;
    i++;
}


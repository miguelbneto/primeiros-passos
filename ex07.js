const prompt = require ('prompt-sync')();

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Digite quatro números inteiros separados por vírgula: ", (input) => {
  const [num1, num2, num3, num4] = input.split(",").map((n) => parseInt(n.trim()));
  const nums = [num1, num2, num3, num4];

  const pares = [];
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      pares.push([nums[i], nums[j]]);
    }
  }

  // Adições
  const adicoes = pares.map(([a, b]) => {
    const resultado = a + b;
    const sinalB = b >= 0 ? `+${b}` : `${b}`;
    return `${a}${sinalB}=${resultado}`;
  });

  // Multiplicações
  const multiplicacoes = pares.map(([a, b]) => {
    const resultado = a * b;
    return `${a}x${b}=${resultado}`;
  });

  console.log(`Adições: ${adicoes.join(", ")}`);
  console.log(`Multiplicações: ${multiplicacoes.join(", ")}`);

  rl.close();
});
const prompt = require('prompt-sync')();

const quantidade = parseInt(prompt("Quantos números deseja cadastrar? "));
const numeros = [];
let soma = 0;

for (let i = 0; i < quantidade; i++) {
   numeros.push(parseInt(prompt(`Digite o número ${i + 1}: `)));
   soma = soma + numeros[i];
}

console.log(soma);
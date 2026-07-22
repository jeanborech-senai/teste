const prompt = require('prompt-sync')();

console.log('===== SESSOES =====');
console.log('1 - 2D   R$ 20,00');
console.log('2 - 3D   R$ 30,00');
console.log('3 - VIP  R$ 45,00');
console.log('===================');

const numIngressos = Number(prompt('Quantos ingressos? '));
let total = 0;
 
for (let i = 1; i <= numIngressos; i++) {
  const tipo = Number(prompt('--- Ingresso ' + i + ' ---  Sessao: '));
  switch (tipo) {
    case 1: console.log('2D = R$ 20.00'); 
    total += 20;
    break;
    case 2: console.log('3D = R$ 30.00');
    total += 30;
    break;
    case 3: console.log('VIP = R$ 45.00');
    total += 45; 
    break;
    default: 
    console.log('Sessao invalida!');
  }
}
console.log('===== TOTAL ARRECADADO: R$ ' + total.toFixed(2) + ' =====');

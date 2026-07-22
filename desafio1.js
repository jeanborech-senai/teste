const prompt = require('prompt-sync')();

const velocidade = Number(prompt("Qual a velocidade do veículo?: "));

if (velocidade < 40){
    console.log("Lento");
} else if (velocidade >= 40 && velocidade <= 80) {
    console.log("Normal");
} else {
    console.log("Rápido");
}
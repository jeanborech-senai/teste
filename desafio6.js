const prompt = require ('prompt-sync')();

const peso = Number(prompt('Digite o peso em KG: '));

if(peso < 10){
    console.log('Classificação: LEVE');
} else if (peso <= 50) {
    console.log('Classificação: MÉDIO');
} else {
    console.log('Classificação: PESADO00000');
}
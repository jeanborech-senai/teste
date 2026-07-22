const prompt = require('prompt-sync')();

const frete = parseInt(prompt("Escolha um tipo de frete (1-Padrão, 2-Expresso, 3-Econômico): "));

switch (frete) {
    case 1:
        console.log("Padrão");
        console.log("1 dia útil");
        break;
    case 2:
        console.log("Expresso");
        console.log("3 dias úteis");
        break;
    case 3:
        console.log("Econômico");
        console.log("5 dias úteis");
        break;
    default:
        console.log("Frete inválido");
        break;
}
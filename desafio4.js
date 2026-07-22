const prompt = require("prompt-sync")();

const entregas = Number(prompt("Quantas entregas serão feitas?: "));
let noprazo = 0;
let atrasado = 0;
let extraviado = 0;

for (let i = 1; i <= entregas; i++){
    //const cod = Number(prompt(`Entrega ${i} - Código : PKG00${i}`));
    const prazo = Number(prompt("Quantos dias seu pacote está em trânsito?: "));

    if (prazo <=3){
        console.log("No prazo");
        noprazo++;
    }else if (prazo >=4 && prazo <=7){
        console.log("Atrasado");
        atrasado++;
    } else {
        console.log("Extraviado");
        extraviado++;
    }

    console.log(`Entrega ${i} - Código :PKG00${i}  dias: ${prazo} `);
}
    console.log("===RESUMO===");
    console.log(`No Prazo: ${noprazo}  |   Atrasado: ${atrasado}    |   Extraviado: ${extraviado}`);



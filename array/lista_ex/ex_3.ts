import leia = require("readline-sync");

let numeros: Set<number> = new Set<number>();

while (numeros.size < 10) {
    let valor = leia.questionInt("Digite um numero inteiro (nao repetido): ");

    if (numeros.has(valor)) {
        console.log("Valor repetido! Digite outro.\n");
    } else {
        numeros.add(valor);
    }
}

console.log("\nElementos do Set:");
for (let numero of numeros) {
    console.log(numero);
}

let ordenados: number[] = Array.from(numeros);
ordenados.sort((a, b) => a - b);

console.log("\nElementos em ordem crescente:");
for (let numero of ordenados) {
    console.log(numero);
}
import leia = require("readline-sync");

let cores: Array<string> = new Array<string>();

for (let i = 0; i < 5; i++) {
    let cor = leia.question("Digite uma cor: ");
    cores.push(cor);
}

console.log("\nCores digitadas:");
for (let cor of cores) {
    console.log(cor);
}

cores.sort();

console.log("\nCores em ordem crescente:");
for (let cor of cores) {
    console.log(cor);
}

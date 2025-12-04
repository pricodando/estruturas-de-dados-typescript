const notas: Array<number> = new Array<number>(7.0, 5.0, 4.0, 10.0);

for(let nota of notas){
    console.log(nota.toFixed(1));
}

notas.push(4.0);
notas.unshift(2.5, 9.0);

console.log("Exibir as novas notas cadastradas: ")

for(let nota of notas){
    console.log(nota.toFixed(1));
}

console.log("\nO índice da nota 2.5 é: " + notas.indexOf(2.5));

console.log("\nA nota 2.5 está cadastrada no Array notas? ")
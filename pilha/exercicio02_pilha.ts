import readline from 'readline-sync'; 
import { Stack } from './Stack'; 

const pilhaDeLivros: Stack<string> = new Stack<string>();

let opcao: number;

do {
    console.log("\n***************************************************");
    console.log("       Sistema de Controle de Livros (Pilha)");
    console.log("***************************************************");
    console.log("\n1 - Adicionar Livro na Pilha");
    console.log("2 - Listar todos os Livros na Pilha");
    console.log("3 - Retirar Livro da Pilha");
    console.log("0 - Sair");
    console.log("***************************************************");

    opcao = readline.questionInt("Entre com a opcao desejada: ");

    switch (opcao) {
        case 1:
            console.log("\nAdicionar Livro na Pilha");
            const nomeLivro: string = readline.question("Digite o nome do Livro: ");
        
            pilhaDeLivros.push(nomeLivro);
            console.log(`\nO Livro "${nomeLivro}" foi adicionado(a) a Pilha!`);
            break;

        case 2:
            console.log("\nLista de Livros na Pilha (Topo para Base):");
            if (pilhaDeLivros.isEmpty()) {
                console.log("\nA Pilha de Livros está vazia!");
            } else {
                
                pilhaDeLivros.printStack(); 
            }
            break;

        case 3:
            console.log("\nRetirar Livro da Pilha");
            if (pilhaDeLivros.isEmpty()) {
                
                pilhaDeLivros.pop(); 
            } else {
              
                const livroRetirado: string = pilhaDeLivros.pop()!; 
                console.log(`\nO Livro "${livroRetirado}" foi retirado(a) da Pilha.`);
            }
            break;

        case 0:
            console.log("\nPrograma Finalizado!");
            break;

        default:
            console.log("\nOpção Inválida!");
            break;
    }

} while (opcao !== 0);
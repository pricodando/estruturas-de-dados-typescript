import readline from 'readline-sync'; 
import { Queue } from './Queue';

const filaDeClientes: Queue<string> = new Queue<string>();

let opcao: number;

do {
    console.log("\n***************************************************");
    console.log("***************************************************");
    console.log("\n1 - Adicionar Cliente na Fila");
    console.log("2 - Listar todos os Clientes na Fila");
    console.log("3 - Chamar (Retirar) Cliente da Fila");
    console.log("0 - Sair");
    console.log("***************************************************");

    opcao = readline.questionInt("Entre com a opcao desejada: ");

    switch (opcao) {
        case 1:
            console.log("\nAdicionar Cliente na Fila");
            const nomeCliente: string = readline.question("Digite o nome do Cliente: ");
            
            filaDeClientes.enqueue(nomeCliente); 
            console.log(`\nO Cliente ${nomeCliente} foi adicionado(a) a Fila!`);
            break;

        case 2:
            console.log("\nLista de Clientes na Fila:");
            if (filaDeClientes.isEmpty()) {
                console.log("\nA Fila está vazia!");
            } else {
               
                filaDeClientes.printQueue();
            }
           
            break;

        case 3:
            console.log("\nChamar Cliente da Fila");
            if (filaDeClientes.isEmpty()) {
                console.log("\nA Fila está vazia! Não há Clientes para chamar.");
            } else {
              
                const clienteChamado: string = filaDeClientes.dequeue()!; 
                console.log(`\nO Cliente ${clienteChamado} foi chamado(a) e retirado(a) da Fila.`);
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
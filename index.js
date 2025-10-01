import readline from "readline";
import { JogoDemo } from "./jogoDemo.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const jogo = new JogoDemo();

let inventario = [];

console.log("=== Bem-vindo ao Adventure Demo ===");
console.log("Digite 'ajuda' para ver os comandos disponíveis.\n");
console.log(jogo.iniciar());

function mostrarAjuda() {
    console.log(`
Comandos disponíveis:
- ir <direção>         -> mover para outra sala (ex: ir norte)
- olhar                -> ver objetos da sala atual
- pegar <objeto>       -> pegar um objeto da sala
- usar <objeto1> <objeto2> -> usar um objeto do inventário em outro
- inventario           -> ver itens coletados
- examinar <objeto>    -> examinar objeto em detalhes
- ajuda                -> mostrar os comandos
- sair                 -> encerrar o jogo
    `);
}

function executarComando(comando) {
    const partes = comando.trim().split(" ");
    const acao = partes[0];
    const alvo = partes[1];
    const alvo2 = partes[2];

    switch (acao) {
        case "ir":
            if (!alvo) {
                console.log("Você precisa dizer a direção (norte, sul, leste, oeste, cima, baixo).");
                break;
            }
            console.log(jogo.mover(alvo));
            break;

        case "olhar":
            console.log("Objetos nesta sala: " + jogo.listarObjetos());
            break;

        case "pegar":
            if (!alvo) {
                console.log("Você precisa dizer o nome do objeto para pegar.");
                break;
            }
            let obj = jogo.salaAtual.removerObjeto(alvo);
            if (obj) {
                inventario.push(obj);
                console.log(`Você pegou o(a) ${alvo}.`);
            } else {
                console.log(`Não encontrei ${alvo} aqui.`);
            }
            break;

        case "usar":
            if (!alvo || !alvo2) {
                console.log("Formato: usar <objeto1> <objeto2>");
                break;
            }
            let item1 = inventario.find(i => i.nome === alvo);
            let item2 = inventario.find(i => i.nome === alvo2) || jogo.salaAtual.objetos.find(i => i.nome === alvo2);
            
            if (!item1) {
                console.log(`Você não tem ${alvo} no inventário.`);
                break;
            }
            if (!item2) {
                console.log(`Não encontrei ${alvo2} para usar.`);
                break;
            }

            if (item2.usar && item2.usar(item1)) {
                console.log(`Você usou ${item1.nome} em ${item2.nome}.`);
                if (item2.nome === "porta_saida" && item2.acaoOk) {
                    console.log("Parabéns! Você usou a chave na porta de saída e venceu o jogo!");
                    rl.close();
                }
            } else {
                console.log(`Não aconteceu nada ao usar ${item1.nome} em ${item2.nome}.`);
            }
            break;

        case "inventario":
            if (inventario.length === 0) {
                console.log("Seu inventário está vazio.");
            } else {
                console.log("Inventário: " + inventario.map(i => i.nome).join(", "));
            }
            break;

        case "examinar":
            if (!alvo) {
                console.log("Você precisa indicar o objeto a examinar.");
                break;
            }
            let itemExaminar = inventario.find(i => i.nome === alvo) || jogo.salaAtual.objetos.find(i => i.nome === alvo);
            if (itemExaminar) {
                console.log(itemExaminar.descricao);
            } else {
                console.log(`Não encontrei ${alvo}.`);
            }
            break;

        case "ajuda":
            mostrarAjuda();
            break;

        case "sair":
            console.log("Saindo do jogo...");
            rl.close();
            break;

        default:
            console.log("Comando desconhecido. Digite 'ajuda' para ver a lista.");
    }
}

rl.on("line", (input) => {
    executarComando(input);
    if (rl.listenerCount("line") > 0) rl.prompt();
});

rl.prompt();

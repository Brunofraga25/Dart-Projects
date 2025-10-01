import { Sala } from "./Basicas.js";
import { Armario, Bilhete, ChaveEscondida } from "./objetosDemo.js";
import { Vassoura } from "./ferramentasDemo.js";

export class JogoDemo {
	constructor() {
		this.sala = new Sala("Sala", "Você está na sala de estar. Há uma porta de saída trancada.");
		this.cozinha = new Sala("Cozinha", "Você está na cozinha. Tem cheiro de comida no ar.");
		this.banheiro = new Sala("Banheiro", "Você está no banheiro. Está úmido e há uma vassoura encostada na parede.");
		this.quarto = new Sala("Quarto", "Você está no quarto. Parece aconchegante, mas não há saída por aqui.");

		this.sala.conectar("norte", this.cozinha);
		this.sala.conectar("leste", this.quarto);

		this.cozinha.conectar("sul", this.sala);
		this.cozinha.conectar("baixo", this.banheiro);

		this.banheiro.conectar("cima", this.cozinha);

		this.quarto.conectar("oeste", this.sala);

		this.sala.adicionarObjeto(new Armario());
		
		this.cozinha.adicionarObjeto(new ChaveEscondida());

		this.banheiro.adicionarObjeto(new Vassoura());

		this.salaAtual = this.sala;
	}

	iniciar() {
		return this.salaAtual.descricao;
	}

	mover(direcao) {
		const proxima = this.salaAtual.ir(direcao);
		if (proxima) {
			this.salaAtual = proxima;
			return `Você foi para ${this.salaAtual.nome}. ${this.salaAtual.descricao}`;
		} else {
			return "Não há saída nessa direção!";
		}
	}

	listarObjetos() {
		return this.salaAtual.listarObjetos();
	}
}

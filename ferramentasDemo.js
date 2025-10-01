import { Ferramenta } from "./Basicas.js";

export class Chave extends Ferramenta {
	constructor(nome = "chave") {
		super(nome);
	}
}

export class Martelo extends Ferramenta {
	constructor() {
		super("martelo");
	}
}

export class PeDeCabra extends Ferramenta {
	constructor() {
		super("pé_de_cabra");
	}
}

export class Banco extends Ferramenta {
	constructor() {
		super("banco");
	}
}

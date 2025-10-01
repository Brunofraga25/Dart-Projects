import { validate } from "bycontract";
import { Objeto, Ferramenta } from "./Basicas.js";
import { Chave, Martelo, PeDeCabra, Banco } from "./ferramentasDemo.js";

export class ArmarioCozinha extends Objeto {
    constructor(chaveBau) {
        super("armario_cozinha", "O armário está fechado.",
              "O armário está aberto. Dentro há uma pequena chave!");
        this.chaveBau = chaveBau;
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Chave) {
            this.acaoOk = true;
            return this.chaveBau;
        }
        return false;
    }
}

export class PortaPorao extends Objeto {
    constructor() {
        super("porta_porao", "Uma porta trancada leva ao porão.",
              "A porta foi arrombada, agora dá para descer.");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof PeDeCabra) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

export class ArmarioPorao extends Objeto {
    constructor(bau) {
        super("armario_porao", 
              "Um armário grande. Há algo em cima, mas é alto demais para alcançar.",
              "Você usou o banco e conseguiu pegar o objeto em cima!");
        this.bau = bau;
        this.pego = false;
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Banco) {
            this.acaoOk = true;
            this.pego = true;
            return this.bau;
        }
        return false;
    }
}

export class Bau extends Objeto {
    constructor(chaveSaida) {
        super("bau", "Um baú fechado com chave.",
              "O baú foi aberto! Dentro está a chave da porta de saída.");
        this.chaveSaida = chaveSaida;
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "chave_bau") {
            this.acaoOk = true;
            return this.chaveSaida;
        }
        return false;
    }
}

export class PortaSaida extends Objeto {
    constructor(chaveSaida) {
        super("porta_saida", "A porta está trancada.",
              "A porta foi aberta! Você conseguiu sair!");
        this.chaveSaida = chaveSaida;
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta === this.chaveSaida) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

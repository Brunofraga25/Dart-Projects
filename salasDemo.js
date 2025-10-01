import { Sala } from "./Basicas.js";
import { PortaSaida } from "./objetosDemo.js";
import { ArmarioCozinha, Bau, PortaPorao } from "./objetosDemo.js";
import { Banco } from "./ferramentasDemo.js";
import { Chave } from "./ferramentasDemo.js";

const chaveBau = new Chave("chave_bau");
const chaveSaida = new Chave("chave_saida");

export const quarto = new Sala("Quarto", "Seu quarto pequeno e bagunçado.");
export const cozinha = new Sala("Cozinha", "Cheira a café fresco e tem móveis antigos.");
export const banheiro = new Sala("Banheiro", "Um banheiro simples e limpo.");
export const sala = new Sala("Sala", "A sala de estar com a porta de saída.");
export const porao = new Sala("Porão", "Um porão escuro e empoeirado.");
export const closet = new Sala("Closet", "Um pequeno closet cheio de roupas.");

quarto.adicionarSaida("leste", sala);
quarto.adicionarSaida("sul", banheiro);
quarto.adicionarSaida("oeste", closet);

cozinha.adicionarSaida("norte", sala);
cozinha.adicionarSaida("sul", banheiro);
cozinha.adicionarSaida("baixo", porao);

banheiro.adicionarSaida("norte", quarto);
banheiro.adicionarSaida("leste", cozinha);

sala.adicionarSaida("oeste", quarto);
sala.adicionarObjeto(new PortaSaida(chaveSaida));

closet.adicionarObjeto(new Banco());

cozinha.adicionarObjeto(new ArmarioCozinha(chaveBau));
cozinha.adicionarObjeto(new PortaPorao());

porao.adicionarObjeto(new Bau(chaveSaida));

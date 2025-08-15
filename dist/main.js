"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Personagem_1 = require("./Personagem");
const p = new Personagem_1.Personagem();
p.nome = "leviatã";
p.classe = "Guerreiro";
p.raca = "Demonio";
p.nivel = Math.floor(1 + Math.random() * 100);
p.arma = "Soco Inglês";
p.manaMaxima = 100;
p.manaAtual = p.manaMaxima;
p.vidaMaxima = 100;
p.vidaAtual = p.vidaMaxima;
p.poderAtaque = 1000;
console.table(p);
//# sourceMappingURL=main.js.map
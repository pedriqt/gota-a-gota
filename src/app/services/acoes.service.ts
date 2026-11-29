import { Injectable } from '@angular/core';

// service que guarda a lista de acoes e salva no localStorage
// como ta no 'root' as duas telas usam a mesma lista
@Injectable({
  providedIn: 'root',
})
export class AcoesService {
  chave = 'gota-a-gota-acoes'; // nome que a gente usa pra salvar no localStorage
  acoes = [];

  constructor() {
    // quando o app abre ja carrega o que tava salvo
    this.carregar();
  }

  // carregar os dados:
  // pega o texto salvo no localStorage pela chave
  // se nao tiver nada (primeira vez que abre) a lista continua vazia
  // se tiver, o JSON.parse transforma o texto em lista de novo
  carregar() {
    const textoSalvo = localStorage.getItem(this.chave);
    if (textoSalvo) {
      this.acoes = JSON.parse(textoSalvo);
    }
  }

  // salvar os dados:
  // o localStorage so aceita texto, entao o JSON.stringify transforma a lista em texto
  // a gente chama isso toda vez que a lista muda (adicionar, concluir e remover)
  salvar() {
    localStorage.setItem(this.chave, JSON.stringify(this.acoes));
  }

  adicionar(nome, litros) {
    const novaAcao = {
      id: Date.now() + Math.random(), // id diferente pra cada acao
      nome: nome,
      litros: litros,
      concluida: false,
    };
    this.acoes.push(novaAcao);
    this.salvar();
  }

  // marca como feita (ou desmarca se clicar de novo)
  concluir(id) {
    const acao = this.acoes.find((a) => a.id === id);
    if (acao) {
      acao.concluida = !acao.concluida;
      this.salvar();
    }
  }

  remover(id) {
    this.acoes = this.acoes.filter((a) => a.id !== id);
    this.salvar();
  }

  // soma os litros so das acoes que ja foram feitas
  totalEconomizado() {
    let total = 0;
    for (let i = 0; i < this.acoes.length; i++) {
      if (this.acoes[i].concluida) {
        total = total + this.acoes[i].litros;
      }
    }
    return total;
  }
}

import { Injectable } from '@angular/core';

// Cada ação da lista é um objeto assim:
// {
//   id: 1732712345678,          -> número único da ação
//   nome: 'Banho de 5 minutos em vez de 15', -> o que a pessoa vai fazer
//   litros: 90,                 -> quantos litros essa ação economiza
//   concluida: false            -> true quando a pessoa já fez a ação
// }

// Esse service é quem guarda a lista e cuida de salvar/carregar os dados.
// O providedIn: 'root' faz ter um service só pro app inteiro,
// então as duas telas enxergam a mesma lista.
@Injectable({
  providedIn: 'root',
})
export class AcoesService {
  // nome da "gaveta" do localStorage onde a lista fica guardada
  chave = 'gota-a-gota-acoes';

  acoes = [];

  constructor() {
    // assim que o app abre, o service é criado e já busca os dados salvos
    this.carregar();
  }

  // ===== PERSISTÊNCIA: CARREGAR =====
  // 1) Pega o que está salvo no localStorage usando a nossa chave.
  // 2) Se não tiver nada (primeira vez que abre o app), getItem devolve null
  //    e a lista continua vazia.
  // 3) Se tiver, o dado vem como texto, então o JSON.parse transforma
  //    esse texto de volta numa lista de ações.
  carregar() {
    const textoSalvo = localStorage.getItem(this.chave);
    if (textoSalvo) {
      this.acoes = JSON.parse(textoSalvo);
    }
  }

  // ===== PERSISTÊNCIA: SALVAR =====
  // O localStorage só aceita texto, então o JSON.stringify transforma
  // a lista em texto antes de gravar. Esse método é chamado toda vez
  // que a lista muda (adicionar, concluir ou remover), por isso os dados
  // continuam lá mesmo depois de recarregar ou fechar o navegador.
  salvar() {
    localStorage.setItem(this.chave, JSON.stringify(this.acoes));
  }

  adicionar(nome, litros) {
    const novaAcao = {
      id: Date.now() + Math.random(), // id único (o random evita repetir quando adiciona várias de uma vez)
      nome: nome,
      litros: litros,
      concluida: false,
    };
    this.acoes.push(novaAcao);
    this.salvar();
  }

  // marca como feita, ou desmarca se clicar de novo
  concluir(id) {
    const acao = this.acoes.find((a) => a.id === id);
    if (acao) {
      acao.concluida = !acao.concluida;
      this.salvar();
    }
  }

  remover(id) {
    // filter cria uma lista nova sem a ação que tem esse id
    this.acoes = this.acoes.filter((a) => a.id !== id);
    this.salvar();
  }

  // soma os litros só das ações que já foram concluídas
  totalEconomizado() {
    let total = 0;
    for (const acao of this.acoes) {
      if (acao.concluida) {
        total = total + acao.litros;
      }
    }
    return total;
  }
}

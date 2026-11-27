import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AcoesService } from '../../services/acoes.service';
import { ItemAcao } from '../../components/item-acao/item-acao';

// Tela principal: ações para marcar + lista de ações da pessoa
@Component({
  selector: 'app-inicio',
  imports: [FormsModule, ItemAcao],
  templateUrl: './inicio.html',
})
export class Inicio {
  // pega o service que guarda e salva a lista
  acoesService = inject(AcoesService);

  // ações prontas, da que mais economiza para a que menos economiza.
  // litros = quanto a ação economiza CADA VEZ que a pessoa faz, segundo a Sabesp (para uma casa).
  // o tempo entre parênteses é o que a Sabesp usou na conta.
  // marcada = ligada à caixinha com [(ngModel)]
  opcoes = [
    { nome: 'Lavar o carro com balde em vez de mangueira (30 min)', litros: 176, marcada: false },
    { nome: 'Ensaboar a louça com a torneira fechada (15 min)', litros: 97, marcada: false },
    { nome: 'Varrer a calçada em vez de lavar com mangueira (5 min)', litros: 90, marcada: false },
    { nome: 'Banho de 5 minutos em vez de 15', litros: 90, marcada: false },
    { nome: 'Consertar uma torneira pingando (por dia)', litros: 48, marcada: false },
    { nome: 'Fechar a torneira ao escovar os dentes (5 min)', litros: 12, marcada: false },
    { nome: 'Fechar a torneira ao fazer a barba (5 min)', litros: 9, marcada: false },
  ];

  mensagemErro = '';

  // a lista de ações da pessoa vem do service
  get acoes() {
    return this.acoesService.acoes;
  }

  get totalEconomizado() {
    return this.acoesService.totalEconomizado();
  }

  // adiciona na lista todas as ações que estão com a caixinha marcada
  adicionarMarcadas() {
    const marcadas = this.opcoes.filter((opcao) => opcao.marcada);

    // não deixa adicionar se nenhuma caixinha foi marcada
    if (marcadas.length === 0) {
      this.mensagemErro = 'Marque pelo menos uma ação.';
      return;
    }

    for (const opcao of marcadas) {
      this.acoesService.adicionar(opcao.nome, opcao.litros);
      opcao.marcada = false; // desmarca a caixinha depois de adicionar
    }
    this.mensagemErro = '';
  }

  // esses dois são chamados quando o componente filho (app-item-acao)
  // dispara os outputs "concluir" e "remover"
  concluirAcao(id) {
    this.acoesService.concluir(id);
  }

  removerAcao(id) {
    this.acoesService.remover(id);
  }
}

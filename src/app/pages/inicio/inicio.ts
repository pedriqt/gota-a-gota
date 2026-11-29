import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AcoesService } from '../../services/acoes.service';
import { ItemAcao } from '../../components/item-acao/item-acao';

// tela principal
@Component({
  selector: 'app-inicio',
  imports: [FormsModule, ItemAcao],
  templateUrl: './inicio.html',
})
export class Inicio {
  acoesService = inject(AcoesService);

  // acoes que aparecem pra marcar
  // litros = quanto economiza cada vez que faz (numeros da sabesp)
  // marcada fica ligada na caixinha pelo ngModel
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

  // pega as acoes marcadas e coloca na lista
  adicionarMarcadas() {
    const marcadas = this.opcoes.filter((opcao) => opcao.marcada);

    if (marcadas.length === 0) {
      this.mensagemErro = 'Marque pelo menos uma ação.';
      return;
    }

    for (let i = 0; i < marcadas.length; i++) {
      this.acoesService.adicionar(marcadas[i].nome, marcadas[i].litros);
      marcadas[i].marcada = false; // desmarca depois de adicionar
    }
    this.mensagemErro = '';
  }

  // esses dois sao chamados quando o app-item-acao avisa pelo output
  concluirAcao(id) {
    this.acoesService.concluir(id);
  }

  removerAcao(id) {
    this.acoesService.remover(id);
  }
}

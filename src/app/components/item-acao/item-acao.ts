import { Component, input, output } from '@angular/core';

// componente de cada item da lista "Minhas acoes"
@Component({
  selector: 'app-item-acao',
  templateUrl: './item-acao.html',
})
export class ItemAcao {
  acao = input(null); // recebe a acao que vem do pai

  // avisam o pai quando clica na caixinha ou no X
  concluir = output();
  remover = output();
}

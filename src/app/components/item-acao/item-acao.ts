import { Component, input, output } from '@angular/core';
import { Acao } from '../../services/acoes.service';

// Componente que mostra UMA ação da lista.
// Ele não mexe na lista direto: só avisa o pai (tela Início) o que foi clicado.
@Component({
  selector: 'app-item-acao',
  templateUrl: './item-acao.html',
  styleUrl: './item-acao.css',
})
export class ItemAcao {
  // input(): recebe do pai a ação que vai ser mostrada
  acao = input.required<Acao>();

  // output(): avisam o pai quando clicam nos botões, mandando o id da ação
  concluir = output<number>();
  remover = output<number>();
}

import { Component, input, output } from '@angular/core';

// Componente que mostra UMA ação da lista.
// Ele não mexe na lista direto: só avisa o pai (tela Início) o que foi clicado.
@Component({
  selector: 'app-item-acao',
  templateUrl: './item-acao.html',
  styleUrl: './item-acao.css',
})
export class ItemAcao {
  // input(): recebe do pai a ação que vai ser mostrada
  // (começa como null e o pai preenche com [acao]="acao")
  acao = input(null);

  // output(): avisam o pai quando clicam nos botões, mandando o id da ação
  concluir = output();
  remover = output();
}

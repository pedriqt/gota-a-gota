import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Acao, AcoesService } from '../../services/acoes.service';
import { ItemAcao } from '../../components/item-acao/item-acao';

// Tela principal: formulário pra adicionar ações + lista de ações
@Component({
  selector: 'app-inicio',
  imports: [FormsModule, ItemAcao],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  // variáveis ligadas aos campos do formulário com [(ngModel)]
  nome = '';
  litros: number | null = null;
  mensagemErro = '';

  constructor(private acoesService: AcoesService) {}

  // a lista vem do service, que é quem guarda e salva os dados
  get acoes(): Acao[] {
    return this.acoesService.acoes;
  }

  get totalEconomizado(): number {
    return this.acoesService.totalEconomizado();
  }

  adicionar() {
    // não deixa adicionar se o nome estiver vazio ou os litros forem inválidos
    if (this.nome.trim() === '' || !this.litros || this.litros <= 0) {
      this.mensagemErro = 'Preencha o nome da ação e quantos litros ela economiza.';
      return;
    }

    this.acoesService.adicionar(this.nome.trim(), this.litros);

    // limpa o formulário depois de adicionar
    this.nome = '';
    this.litros = null;
    this.mensagemErro = '';
  }

  // esses dois são chamados quando o componente filho (app-item-acao)
  // dispara os outputs "concluir" e "remover"
  concluirAcao(id: number) {
    this.acoesService.concluir(id);
  }

  removerAcao(id: number) {
    this.acoesService.remover(id);
  }
}

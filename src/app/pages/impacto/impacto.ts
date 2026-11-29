import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AcoesService } from '../../services/acoes.service';

// segunda tela, mostra o impacto (nosso diferencial)
@Component({
  selector: 'app-impacto',
  imports: [RouterLink],
  templateUrl: './impacto.html',
})
export class Impacto {
  acoesService = inject(AcoesService); // mesmo service da tela principal

  meta = 500; // meta de litros

  // uma dica pra cada dia da semana (0 = domingo)
  dicas = [
    'Feche a torneira enquanto escova os dentes. Com ela aberta, dá pra gastar uns 12 litros a cada escovação.',
    'Tente tomar banhos de 5 minutos. Um banho de 15 minutos pode gastar mais de 100 litros.',
    'Reaproveite a água da máquina de lavar para lavar o quintal ou a calçada.',
    'Ensaboe toda a louça com a torneira fechada e só depois enxágue tudo de uma vez.',
    'Lave o carro com balde em vez de mangueira.',
    'Procure vazamentos: uma torneira pingando pode desperdiçar dezenas de litros por dia.',
    'Junte bastante roupa antes de ligar a máquina, para lavar tudo de uma vez só.',
  ];

  total() {
    return this.acoesService.totalEconomizado();
  }

  // quantas garrafas de 2 litros da pra encher com essa agua
  garrafas() {
    return Math.floor(this.total() / 2);
  }

  acoesFeitas() {
    let quantidade = 0;
    for (let i = 0; i < this.acoesService.acoes.length; i++) {
      if (this.acoesService.acoes[i].concluida) {
        quantidade++;
      }
    }
    return quantidade;
  }

  // porcentagem da meta, nao deixa passar de 100
  porcentagemMeta() {
    let porcentagem = Math.round((this.total() / this.meta) * 100);
    if (porcentagem > 100) {
      porcentagem = 100;
    }
    return porcentagem;
  }

  // o getDay() devolve o dia da semana, entao a dica muda todo dia
  dicaDoDia() {
    const hoje = new Date().getDay();
    return this.dicas[hoje];
  }
}

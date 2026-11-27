import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AcoesService } from '../../services/acoes.service';

// Segunda tela: mostra o impacto das ações (nosso diferencial criativo)
@Component({
  selector: 'app-impacto',
  imports: [RouterLink],
  templateUrl: './impacto.html',
  styleUrl: './impacto.css',
})
export class Impacto {
  // meta de economia que a gente definiu (em litros)
  meta = 500;

  // uma dica pra cada dia da semana (domingo = 0, segunda = 1, ...)
  dicas = [
    'Feche a torneira enquanto escova os dentes. Com ela aberta, dá pra gastar uns 12 litros a cada escovação.',
    'Tente tomar banhos de 5 minutos. Um banho de 15 minutos pode gastar mais de 100 litros.',
    'Reaproveite a água da máquina de lavar para lavar o quintal ou a calçada.',
    'Ensaboe toda a louça com a torneira fechada e só depois enxágue tudo de uma vez.',
    'Lave o carro com balde em vez de mangueira.',
    'Procure vazamentos: uma torneira pingando pode desperdiçar dezenas de litros por dia.',
    'Junte bastante roupa antes de ligar a máquina, para lavar tudo de uma vez só.',
  ];

  constructor(private acoesService: AcoesService) {}

  get total(): number {
    return this.acoesService.totalEconomizado();
  }

  // cálculo de impacto: quantas garrafas de 2 litros dá pra encher com essa água
  get garrafas(): number {
    return Math.floor(this.total / 2);
  }

  get acoesFeitas(): number {
    return this.acoesService.acoes.filter((a) => a.concluida).length;
  }

  // quanto da meta já foi alcançado (no máximo 100%)
  get porcentagemMeta(): number {
    const porcentagem = Math.round((this.total / this.meta) * 100);
    return Math.min(porcentagem, 100);
  }

  // new Date().getDay() devolve o dia da semana (0 a 6),
  // então a dica muda sozinha todo dia
  get dicaDoDia(): string {
    return this.dicas[new Date().getDay()];
  }
}

import { Injectable } from '@nestjs/common';
import { DescartsService, Descarte } from '../descarts/descarts.service';
import { PointsService } from '../points/points.service';

@Injectable()
export class ReportService {
  constructor(
    private readonly descartsService: DescartsService,
    private readonly pointsService: PointsService,
  ) {}

  /**
   * Gera um relatório resumido com várias estatísticas solicitadas.
   */
  getSummary() {
    const descartes = this.descartsService.getAll();
    const pontos = this.pointsService.findAll();

    // Local com maior número de registros
    const registrosPorPonto: Record<number, number> = {};
    descartes.forEach((d) => {
      registrosPorPonto[d.pontoId] = (registrosPorPonto[d.pontoId] || 0) + 1;
    });
    let pontoMaior: { ponto?: number; total: number } = { total: 0 };
    Object.entries(registrosPorPonto).forEach(([pId, total]) => {
      if (total > pontoMaior.total) {
        pontoMaior = { ponto: parseInt(pId, 10), total };
      }
    });
    const pontoMaiorObj = pontoMaior.ponto ? this.pointsService.findById(pontoMaior.ponto) : undefined;

    // Tipo de resíduo mais descartado
    const registrosPorTipo: Record<string, number> = {};
    descartes.forEach((d) => {
      registrosPorTipo[d.tipo] = (registrosPorTipo[d.tipo] || 0) + 1;
    });
    let tipoMaisDescartado: { tipo?: string; total: number } = { total: 0 };
    Object.entries(registrosPorTipo).forEach(([tipo, total]) => {
      if (total > tipoMaisDescartado.total) {
        tipoMaisDescartado = { tipo, total };
      }
    });

    // Média de descartes por dia nos últimos 30 dias
    const hoje = new Date();
    const inicio = new Date();
    inicio.setDate(hoje.getDate() - 29);
    const descartesUltimos30Dias = descartes.filter((d) => {
      const data = new Date(d.data);
      return data >= inicio && data <= hoje;
    });
    const diffDias = 30;
    const mediaPorDia = diffDias > 0 ? descartesUltimos30Dias.length / diffDias : 0;

    // Número total de usuários cadastrados (conta usuários distintos)
    const usuarios = new Set(descartes.map((d) => d.usuario));

    // Número total de pontos de descarte
    const totalPontos = pontos.length;

    // Variação percentual mensal do volume de descartes: compara total do mês atual com o mês anterior
    const ano = hoje.getFullYear();
    const mesAtual = hoje.getMonth();
    // Calcular intervalo do mês atual e anterior
    const inicioMesAtual = new Date(ano, mesAtual, 1);
    const fimMesAtual = new Date(ano, mesAtual + 1, 0);
    const inicioMesAnterior = new Date(ano, mesAtual - 1, 1);
    const fimMesAnterior = new Date(ano, mesAtual, 0);
    const totalAtual = descartes.filter((d) => {
      const data = new Date(d.data);
      return data >= inicioMesAtual && data <= fimMesAtual;
    }).length;
    const totalAnterior = descartes.filter((d) => {
      const data = new Date(d.data);
      return data >= inicioMesAnterior && data <= fimMesAnterior;
    }).length;
    let variacaoPercentual = null;
    if (totalAnterior === 0 && totalAtual > 0) {
      variacaoPercentual = 100;
    } else if (totalAnterior === 0 && totalAtual === 0) {
      variacaoPercentual = 0;
    } else if (totalAnterior > 0) {
      variacaoPercentual = ((totalAtual - totalAnterior) / totalAnterior) * 100;
    }

    return {
      pontoComMaisRegistros: pontoMaiorObj
        ? { id: pontoMaiorObj.id, nome: pontoMaiorObj.nome, total: pontoMaior.total }
        : null,
      tipoMaisDescartado: tipoMaisDescartado.tipo
        ? { tipo: tipoMaisDescartado.tipo, total: tipoMaisDescartado.total }
        : null,
      mediaDescartesPorDiaUltimos30Dias: mediaPorDia,
      totalUsuarios: usuarios.size,
      totalPontos: totalPontos,
      variacaoPercentualMensal: variacaoPercentual,
    };
  }
}
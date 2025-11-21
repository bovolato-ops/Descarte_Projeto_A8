import { Injectable, BadRequestException } from '@nestjs/common';
import { Point, PointsService } from '../points/points.service';

export interface Descarte {
  id: number;
  usuario: string;
  pontoId: number;
  tipo: string;
  data: string; // ISO string de data
}

@Injectable()
export class DescartsService {
  private descartes: Descarte[] = [];
  private currentId = 1;

  constructor(private readonly pointsService: PointsService) {}

  create(data: Omit<Descarte, 'id'>): Descarte {
    // validação simples: verificar se o ponto existe
    const ponto = this.pointsService.findById(data.pontoId);
    if (!ponto) {
      throw new BadRequestException('Ponto de descarte não encontrado');
    }
    const novo: Descarte = { id: this.currentId++, ...data };
    this.descartes.push(novo);
    return novo;
  }

  findAll(filters: Partial<{ usuario: string; tipo: string; dataInicio: string; dataFim: string; pontoId: number }>): Descarte[] {
    return this.descartes.filter((d) => {
      if (filters.usuario && d.usuario !== filters.usuario) return false;
      if (filters.tipo && d.tipo !== filters.tipo) return false;
      if (filters.pontoId && d.pontoId !== filters.pontoId) return false;
      if (filters.dataInicio && new Date(d.data) < new Date(filters.dataInicio)) return false;
      if (filters.dataFim && new Date(d.data) > new Date(filters.dataFim)) return false;
      return true;
    });
  }

  getAll(): Descarte[] {
    return this.descartes;
  }
}
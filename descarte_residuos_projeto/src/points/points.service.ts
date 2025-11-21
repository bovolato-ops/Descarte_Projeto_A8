import { Injectable } from '@nestjs/common';

export interface Point {
  id: number;
  nome: string;
  bairro: string;
  tipoLocal: 'publico' | 'privado';
  categorias: string[];
  latitude: number;
  longitude: number;
}

@Injectable()
export class PointsService {
  private points: Point[] = [];
  private currentId = 1;

  create(pointData: Omit<Point, 'id'>): Point {
    const point: Point = { id: this.currentId++, ...pointData };
    this.points.push(point);
    return point;
  }

  findAll(): Point[] {
    return this.points;
  }

  findById(id: number): Point | undefined {
    return this.points.find((p) => p.id === id);
  }
}
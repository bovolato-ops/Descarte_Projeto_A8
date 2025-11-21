import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { DescartsService, Descarte } from './descarts.service';

@Controller('descartes')
export class DescartsController {
  constructor(private readonly descartsService: DescartsService) {}

  @Post()
  create(@Body() body: Omit<Descarte, 'id'>) {
    return this.descartsService.create(body);
  }

  /**
   * Endpoint de listagem com filtros.
   * Query params aceitos: usuario, tipo, pontoId, dataInicio, dataFim
   */
  @Get()
  findAll(
    @Query('usuario') usuario?: string,
    @Query('tipo') tipo?: string,
    @Query('pontoId') pontoId?: string,
    @Query('dataInicio') dataInicio?: string,
    @Query('dataFim') dataFim?: string,
  ) {
    return this.descartsService.findAll({
      usuario: usuario || undefined,
      tipo: tipo || undefined,
      pontoId: pontoId ? parseInt(pontoId, 10) : undefined,
      dataInicio: dataInicio || undefined,
      dataFim: dataFim || undefined,
    });
  }
}
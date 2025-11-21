import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { PointsService, Point } from './points.service';

@Controller('pontos')
export class PointsController {
  constructor(private readonly pointsService: PointsService) {}

  @Post()
  create(@Body() body: Omit<Point, 'id'>) {
    return this.pointsService.create(body);
  }

  @Get()
  findAll() {
    return this.pointsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    const point = this.pointsService.findById(id);
    if (!point) {
      return { message: 'Ponto não encontrado' };
    }
    return point;
  }
}
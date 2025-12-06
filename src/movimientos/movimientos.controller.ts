import { Controller, Post, Body } from '@nestjs/common';
import { MovimientosService } from './movimientos.service';

@Controller('movimientos')
export class MovimientosController {
  constructor(private service: MovimientosService) {}

  @Post()
  registrar(@Body() body: any) {
    return this.service.registrarMovimiento(body);
  }
}

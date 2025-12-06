import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MovimientosService } from './movimientos.service';
import { MovimientosController } from './movimientos.controller';
import { Movimiento } from './movimiento.entity';
import { Producto } from '../productos/producto.entity';
import { AlertaStock } from '../alertas/alerta-stock.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Movimiento, Producto, AlertaStock])],
  providers: [MovimientosService],
  controllers: [MovimientosController],
})
export class MovimientosModule {}

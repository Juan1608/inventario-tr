// src/alertas/alertas.controller.ts
import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from '../productos/producto.entity'; // ajusta la ruta


@Controller('alertas')
export class AlertasController {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepo: Repository<Producto>,
  ) {}

  @Get('stock-bajo')
  async getAlertasStockBajo() {
    // productos con stock_actual < stock_minimo
    const productos = await this.productoRepo
      .createQueryBuilder('p')
      .where('p.stock_actual < p.stock_minimo')
      .orderBy('p.stock_actual', 'ASC')
      .getMany();

    // Adaptamos la forma de los datos a lo que usa el frontend:
    return productos.map((p) => ({
      producto_id: p.id,
      stock_actual: p.stock_actual,
      stock_minimo: p.stock_minimo,
      nombre: p.nombre,
    }));
  }
}

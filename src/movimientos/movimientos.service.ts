import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Movimiento } from './movimiento.entity';
import { Producto } from '../productos/producto.entity';
import { AlertaStock } from '../alertas/alerta-stock.entity';

type TipoMovimiento = 'entrada' | 'salida';

interface RegistrarMovimientoInput {
  producto_id: number;
  tipo: TipoMovimiento;
  cantidad: number;
  usuario_id?: number;
  observacion?: string;
}

@Injectable()
export class MovimientosService {
  constructor(
    @InjectRepository(Movimiento)
    private readonly movRepo: Repository<Movimiento>,
    @InjectRepository(Producto)
    private readonly prodRepo: Repository<Producto>,
    @InjectRepository(AlertaStock)
    private readonly alertaRepo: Repository<AlertaStock>,
    private readonly dataSource: DataSource,
  ) {}

  /**
   * Registra un movimiento y actualiza el stock de forma atómica.
   * - Valida existencia de producto.
   * - Verifica stock suficiente en salidas.
   * - Inserta movimiento con fecha.
   * - Genera alerta si stock <= mínimo.
   */
  async registrarMovimiento(data: RegistrarMovimientoInput) {
    return this.dataSource.transaction(async (trx) => {
      const prodRepo = trx.getRepository(Producto);
      const movRepo = trx.getRepository(Movimiento);
      const alertaRepo = trx.getRepository(AlertaStock);

      const producto = await prodRepo.findOne({
        where: { id: data.producto_id },
        lock: { mode: 'pessimistic_write' }, // evita carreras si hay concurrencia
      });

      if (!producto) {
        throw new Error('Producto no encontrado');
      }

      // Calcula nuevo stock
      let nuevoStock = producto.stock_actual;
      if (data.tipo === 'entrada') {
        nuevoStock += data.cantidad;
      } else {
        if (nuevoStock < data.cantidad) {
          throw new Error('Stock insuficiente');
        }
        nuevoStock -= data.cantidad;
      }

      // Actualiza producto
      producto.stock_actual = nuevoStock;
      await prodRepo.save(producto);

      // Registra el movimiento (ojo con los nombres de columnas)
      await movRepo.save({
        producto_id: data.producto_id, // CORRECTO: coincide con la entidad
        tipo: data.tipo,
        cantidad: data.cantidad,
        fecha: new Date(),            // la entidad define fecha NOT NULL
        ...(data.usuario_id !== undefined ? { usuario_id: data.usuario_id } : {}),
        ...(data.observacion ? { observacion: data.observacion } : {}),
      });

      // Genera alerta si corresponde
      if (nuevoStock <= producto.stock_minimo) {
        await alertaRepo.save({
          producto_id: producto.id,
          stock_actual: nuevoStock,
          stock_minimo: producto.stock_minimo,
          leida: false,
          fecha: new Date(),
        });
      }

      return {
        mensaje: 'Movimiento registrado',
        stock_actual: nuevoStock,
        producto_id: producto.id,
        tipo: data.tipo,
        cantidad: data.cantidad,
      };
    });
  }
}

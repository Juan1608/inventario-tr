import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producto } from './productos/producto.entity';
import { Movimiento } from './movimientos/movimiento.entity';
import { AlertaStock } from './alertas/alerta-stock.entity';
import { Usuario } from './usuarios/usuario.entity';
import { ProductosModule } from './productos/productos.module';
import { MovimientosModule } from './movimientos/movimientos.module';
import { AlertasModule } from './alertas/alertas.module';
import { UsuariosModule } from './usuarios/usuarios.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',      // <-- CAMBIA
      password: 'mecatronica3a',     // <-- CAMBIA
      database: 'inventario_rt',
      entities: [Producto, Movimiento, AlertaStock, Usuario],
      synchronize: false, // usamos las tablas creadas con pgAdmin
    }),
    ProductosModule,
    MovimientosModule,
    AlertasModule,
    UsuariosModule,
  ],
})
export class AppModule {}

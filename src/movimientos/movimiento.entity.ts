import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('movimientos')
export class Movimiento {
  @PrimaryGeneratedColumn()
  id: number;

  // Clave foránea al producto
  @Column()
  producto_id: number;

  // Tipo de movimiento: 'entrada' o 'salida'
  @Column({ type: 'varchar', length: 20 })
  tipo: string;

  // Cantidad del movimiento
  @Column({ type: 'int' })
  cantidad: number;

  // Fecha automática del movimiento
  @CreateDateColumn({ type: 'timestamp' })
  fecha: Date;

  // Usuario que registró el movimiento (opcional)
  @Column({ type: 'int', nullable: true })
  usuario_id: number | null;

  // Observación del movimiento (opcional)
  @Column({ type: 'text', nullable: true })
  observacion: string | null;
}

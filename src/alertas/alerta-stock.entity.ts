import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('alertas_stock')
export class AlertaStock {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  producto_id: number;

  @Column()
  stock_actual: number;

  @Column()
  stock_minimo: number;

  @Column()
  leida: boolean;

  @Column()
  fecha: Date;
}

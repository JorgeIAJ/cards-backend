import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Card } from './card.entity';

@Entity()
export class CardType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string; // "Oro", "Plata", "Bronce", etc.

  @Column()
  description: string;

  @OneToMany(() => Card, card => card.cardType)
  cards: Card[];
}
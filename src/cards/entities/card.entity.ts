import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { CardType } from './card-type.entity';
import { City } from './city.entity';

@Entity()
export class Card {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  rarity: string; // "Común", "Rara", "Épica", "Legendaria"

  @ManyToOne(() => CardType, cardType => cardType.cards)
  cardType: CardType;

  @ManyToOne(() => City, city => city.cards)
  city: City;

  @Column({ default: 0 })
  value: number;

  @Column()
  imageUrl: string;
}
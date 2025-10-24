import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Card } from './entities/card.entity';
import { CardType } from './entities/card-type.entity';
import { City } from './entities/city.entity';

@Injectable()
export class CardsService {
  constructor(
    @InjectRepository(Card)
    private cardsRepository: Repository<Card>,
    @InjectRepository(CardType)
    private cardTypeRepository: Repository<CardType>,
    @InjectRepository(City)
    private cityRepository: Repository<City>,
  ) {}

  // Obtener todas las cards
  async findAll(): Promise<Card[]> {
    return this.cardsRepository.find({
      relations: ['cardType', 'city'],
    });
  }

  // Obtener una card por ID
  async findOne(id: number): Promise<Card> {
    const card = await this.cardsRepository.findOne({
      where: { id },
      relations: ['cardType', 'city'],
    });

    if (!card) {
      throw new NotFoundException(`Card with ID ${id} not found`);
    }

    return card;
  }

  // Crear una nueva card
  async create(cardData: Partial<Card>): Promise<Card> {
    const card = this.cardsRepository.create(cardData);
    return this.cardsRepository.save(card);
  }

  // Datos de ejemplo
  async seedData() {
    // Crear tipos de carta
    const cardTypes = await this.cardTypeRepository.save([
      { name: 'Oro', description: 'Cartas de máxima rareza' },
      { name: 'Plata', description: 'Cartas de rareza media' },
      { name: 'Bronce', description: 'Cartas comunes' },
    ]);

    // Crear ciudades
    const cities = await this.cityRepository.save([
      { name: 'Bogotá', country: 'Colombia' },
      { name: 'Buenos Aires', country: 'Argentina' },
      { name: 'Madrid', country: 'España' },
      { name: 'Tokio', country: 'Japón' },
    ]);

    // Crear cartas de ejemplo
    const cards = await this.cardsRepository.save([
      {
        name: 'Carta Épica Bogotá',
        description: 'Una carta épica de la ciudad de Bogotá',
        rarity: 'Épica',
        cardType: cardTypes[0], // Oro
        city: cities[0], // Bogotá
        value: 1000,
        imageUrl: 'https://example.com/card1.jpg',
      },
      {
        name: 'Carta Rara Buenos Aires',
        description: 'Una carta rara de Buenos Aires',
        rarity: 'Rara',
        cardType: cardTypes[1], // Plata
        city: cities[1], // Buenos Aires
        value: 500,
        imageUrl: 'https://example.com/card2.jpg',
      },
      {
        name: 'Carta Común Madrid',
        description: 'Una carta común de Madrid',
        rarity: 'Común',
        cardType: cardTypes[2], // Bronce
        city: cities[2], // Madrid
        value: 100,
        imageUrl: 'https://example.com/card3.jpg',
      },
    ]);

    return { cardTypes, cities, cards };
  }
}
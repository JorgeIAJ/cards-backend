import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CardsService } from './cards.service';
import { Card } from './entities/card.entity';

@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get()
  getAllCards(): Promise<Card[]> {
    return this.cardsService.findAll();
  }

  @Get(':id')
  getCardById(@Param('id') id: number): Promise<Card> {
    return this.cardsService.findOne(id);
  }

  @Post()
  createCard(@Body() cardData: Partial<Card>): Promise<Card> {
    return this.cardsService.create(cardData);
  }

  @Post('seed')
  seedData() {
    return this.cardsService.seedData();
  }
}
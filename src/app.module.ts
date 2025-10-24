import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CardsModule } from './cards/cards.module';
import { Card } from './cards/entities/card.entity';
import { CardType } from './cards/entities/card-type.entity';
import { City } from './cards/entities/city.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'cards-database.sqlite',
      entities: [Card, CardType, City],
      synchronize: true,
    }),
    CardsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
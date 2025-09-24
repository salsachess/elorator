import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RatingListsService } from './ratingLists.service';
import { RatingList } from './ratingList.entity';
import { RatingListController } from './ratingList.controller';
import { UsersModule } from '../users/users.module';
import { Player } from '../players/player.entity';
import { Game } from '../games/game.entity';
import { PlayersModule } from '../players/players.module';

@Module({
  imports: [
    UsersModule,
    PlayersModule,
    TypeOrmModule.forFeature([RatingList, Player, Game]),
  ],
  providers: [RatingListsService],
  controllers: [RatingListController],
  exports: [RatingListsService, TypeOrmModule],
})
export class RatingListsModule {}

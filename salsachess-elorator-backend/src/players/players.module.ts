import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlayersService } from './players.service';
import { Player } from './player.entity';
import { PlayersController } from './players.controller';
import { UsersModule } from '../users/users.module';
import { Game } from '../games/game.entity';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([Player, Game])],
  providers: [PlayersService],
  controllers: [PlayersController],
  exports: [PlayersService, TypeOrmModule],
})
export class PlayersModule {}

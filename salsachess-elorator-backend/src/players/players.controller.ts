import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { LoggedInUserId } from '../users/decorator/loggedInUserId.decorator';
import { PlayerDto } from './dto/playerDto';
import { PlayersService } from './players.service';

@Controller('players')
export class PlayersController {
  constructor(private playersService: PlayersService) {}

  @Get()
  async getPlayers(@LoggedInUserId() loggedInUserId: number) {
    return await this.playersService.findAll(loggedInUserId);
  }

  @Post('')
  async create(
    @LoggedInUserId() loggedInUserId: number,
    @Body() playerDto: PlayerDto,
  ) {
    return await this.playersService.create(loggedInUserId, playerDto);
  }

  @Put(':id')
  async update(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Body() playerDto: PlayerDto,
  ) {
    return await this.playersService.update(loggedInUserId, id, playerDto);
  }

  @Delete(':id')
  async delete(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ) {
    return await this.playersService.delete(loggedInUserId, id);
  }
}

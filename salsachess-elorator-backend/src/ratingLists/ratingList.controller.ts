import {
  Controller,
  Get,
  Param,
  Post,
  Delete,
  ParseArrayPipe,
  Body,
} from '@nestjs/common';
import { LoggedInUserId } from '../users/decorator/loggedInUserId.decorator';
import { GameDto } from './dto/gameDto';
import { ImportDto } from './dto/importDto';
import { RatingListsService } from './ratingLists.service';
import type { PlayerClcType } from '../types/allTypes';
import { ExportDto } from './dto/exportDto';

@Controller('rating-lists')
export class RatingListController {
  constructor(private ratingListsService: RatingListsService) {}

  @Get()
  async getRatingLists(@LoggedInUserId() loggedInUserId: number) {
    return await this.ratingListsService.findAll(loggedInUserId);
  }

  @Get(':id')
  async getRatingList(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ) {
    return await this.ratingListsService.findOne(loggedInUserId, id);
  }

  @Delete(':id')
  async deleteRatingList(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ) {
    return await this.ratingListsService.deleteOne(loggedInUserId, id);
  }

  @Post(':id/new')
  async createNewRatingList(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ) {
    return await this.ratingListsService.createNewRatingList(
      loggedInUserId,
      id,
    );
  }

  @Post('create-initial')
  async createInitial(@LoggedInUserId() loggedInUserId: number) {
    return await this.ratingListsService.createInitial(loggedInUserId);
  }

  @Get(':id/players')
  async getRatingListPlayers(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ) {
    return await this.ratingListsService.findAllPlayers(loggedInUserId, id);
  }

  @Post(':id/add-player/:playerId')
  async addPlayer(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Param('playerId') playerId: number,
  ) {
    return await this.ratingListsService.addPlayer(
      loggedInUserId,
      id,
      playerId,
    );
  }

  @Delete(':id/remove-player/:playerId')
  async removePlayerFromRatingList(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Param('playerId') playerId: number,
  ) {
    return await this.ratingListsService.removePlayer(
      loggedInUserId,
      id,
      playerId,
    );
  }

  @Get(':id/players-not-in-list')
  async playersNotInRatingList(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ) {
    return await this.ratingListsService.playersNotInRatingList(
      loggedInUserId,
      id,
    );
  }

  @Get(':id/games')
  async getRatingListGames(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ) {
    return await this.ratingListsService.findAllGames(loggedInUserId, id);
  }

  @Post(':id/add-games')
  async addGames(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Body('games', new ParseArrayPipe({ items: GameDto })) gamesDtos: GameDto[],
  ) {
    return await this.ratingListsService.addGames(
      loggedInUserId,
      id,
      gamesDtos,
    );
  }

  @Delete(':id/remove-game/:gameId')
  async removeGameFromRatingList(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Param('gameId') gameId: number,
  ) {
    return await this.ratingListsService.removeGame(loggedInUserId, id, gameId);
  }

  @Post(':id/switch-players/:gameId')
  async gameSwitchPlayers(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Param('gameId') gameId: number,
  ) {
    return await this.ratingListsService.gameSwitchPlayers(
      loggedInUserId,
      id,
      gameId,
    );
  }

  @Post(':id/next-result/:gameId')
  async gameNextResult(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Param('gameId') gameId: number,
  ) {
    return await this.ratingListsService.gameNextResult(
      loggedInUserId,
      id,
      gameId,
    );
  }

  @Post(':id/import')
  async import(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Body() importDto: ImportDto,
  ) {
    return await this.ratingListsService.import(loggedInUserId, id, importDto);
  }

  @Post(':id/import-games')
  async importGames(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Body() importDto: ImportDto,
  ) {
    return await this.ratingListsService.importGames(
      loggedInUserId,
      id,
      importDto,
    );
  }

  @Post(':id/clc')
  async clc(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
  ): Promise<PlayerClcType[]> {
    return await this.ratingListsService.clc(loggedInUserId, id);
  }

  @Post(':id/export')
  async export(
    @LoggedInUserId() loggedInUserId: number,
    @Param('id') id: number,
    @Body() exportDto: ExportDto,
  ): Promise<{ result: string }> {
    return await this.ratingListsService.export(
      loggedInUserId,
      id,
      exportDto.long === 'true',
    );
  }
}

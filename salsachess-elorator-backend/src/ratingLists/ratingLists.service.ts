import { parse as papaParse, unparse as papaUnparse } from 'papaparse';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { RatingList } from './ratingList.entity';
import { Player } from '../players/player.entity';
import { UsersService } from '../users/users.service';
import { Game } from '../games/game.entity';
import { GameDto } from './dto/gameDto';
import { ImportDto } from './dto/importDto';
import type { PlayerClcType } from '../types/allTypes';
import { PlayersService } from '../players/players.service';

const K_STEP1 = 40;
const K_STEP2 = 20;
const K_STEP3_FINAL = 10;

const getK = (playerData: PlayerClcType) => {
  if (playerData.k && playerData.k < K_STEP3_FINAL + 1) {
    return K_STEP3_FINAL;
  }

  if (playerData.n < 15) {
    return K_STEP1;
  }

  if (playerData.rating < 2400) {
    return K_STEP2;
  }

  return K_STEP3_FINAL;
};

function roundLikePhp(num: number, dec: number) {
  const num_sign = num >= 0 ? 1 : -1;

  return parseFloat(
    (
      Math.round(num * Math.pow(10, dec) + num_sign * 0.0001) /
      Math.pow(10, dec)
    ).toFixed(dec),
  );
}

function getDRFromTable81a(dp: number) {
  const dRAr = [
    800, 677, 589, 538, 501, 470, 444, 422, 401, 383, 366, 351, 336, 322, 309,
    296, 284, 273, 262, 251, 240, 230, 220, 211, 202, 193, 184, 175, 166, 158,
    149, 141, 133, 125, 117, 110, 102, 95, 87, 80, 72, 65, 57, 50, 43, 36, 29,
    21, 14, 7, 0, -7, -14, -21, -29, -36, -43, -50, -57, -65, -72, -80, -87,
    -95, -102, -110, -117, -125, -133, -141, -149, -158, -166, -175, -184, -193,
    -202, -211, -220, -230, -240, -251, -262, -273, -284, -296, -309, -322,
    -336, -351, -366, -383, -401, -422, -444, -470, -501, -538, -589, -677,
    -800,
  ];

  let dpTest = 1;
  let i = 0;
  while (dpTest >= 0) {
    if (dp > dpTest) {
      return dRAr[i];
    }
    i += 1;
    dpTest -= 0.01;
  }

  return -800;
}

const getDPFromTable81b = (dR: number) => {
  if (dR <= 3) {
    return 0.5;
  }
  if (dR <= 10) {
    return 0.51;
  }
  if (dR <= 17) {
    return 0.52;
  }
  if (dR <= 25) {
    return 0.53;
  }
  if (dR <= 32) {
    return 0.54;
  }
  if (dR <= 39) {
    return 0.55;
  }
  if (dR <= 46) {
    return 0.56;
  }
  if (dR <= 53) {
    return 0.57;
  }
  if (dR <= 61) {
    return 0.58;
  }
  if (dR <= 68) {
    return 0.59;
  }
  if (dR <= 76) {
    return 0.6;
  }
  if (dR <= 83) {
    return 0.61;
  }
  if (dR <= 91) {
    return 0.62;
  }
  if (dR <= 98) {
    return 0.63;
  }
  if (dR <= 106) {
    return 0.64;
  }
  if (dR <= 113) {
    return 0.65;
  }
  if (dR <= 121) {
    return 0.66;
  }
  if (dR <= 129) {
    return 0.67;
  }
  if (dR <= 137) {
    return 0.68;
  }
  if (dR <= 145) {
    return 0.69;
  }
  if (dR <= 153) {
    return 0.7;
  }
  if (dR <= 162) {
    return 0.71;
  }
  if (dR <= 170) {
    return 0.72;
  }
  if (dR <= 179) {
    return 0.73;
  }
  if (dR <= 188) {
    return 0.74;
  }
  if (dR <= 197) {
    return 0.75;
  }
  if (dR <= 206) {
    return 0.76;
  }
  if (dR <= 215) {
    return 0.77;
  }
  if (dR <= 225) {
    return 0.78;
  }
  if (dR <= 235) {
    return 0.79;
  }
  if (dR <= 245) {
    return 0.8;
  }
  if (dR <= 256) {
    return 0.81;
  }
  if (dR <= 267) {
    return 0.82;
  }
  if (dR <= 278) {
    return 0.83;
  }
  if (dR <= 290) {
    return 0.84;
  }
  if (dR <= 302) {
    return 0.85;
  }
  if (dR <= 315) {
    return 0.86;
  }
  if (dR <= 328) {
    return 0.87;
  }
  if (dR <= 344) {
    return 0.88;
  }
  if (dR <= 357) {
    return 0.89;
  }
  if (dR <= 374) {
    return 0.9;
  }
  if (dR <= 391) {
    return 0.91;
  }
  if (dR <= 411) {
    return 0.92;
  }
  if (dR <= 432) {
    return 0.93;
  }
  if (dR <= 456) {
    return 0.94;
  }
  if (dR <= 484) {
    return 0.95;
  }
  if (dR <= 517) {
    return 0.96;
  }
  if (dR <= 559) {
    return 0.97;
  }
  if (dR <= 619) {
    return 0.98;
  }
  if (dR <= 735) {
    return 0.99;
  }

  return 1;
};

const getDeltaR = (
  player1R: number,
  player2R: number,
  scoreOfPlayer1: number,
) => {
  const dR = Math.abs(player1R - player2R);
  let dP = getDPFromTable81b(dR);
  if (player1R < player2R) {
    dP = 1 - dP;
  }

  return scoreOfPlayer1 - dP;
};

@Injectable()
export class RatingListsService {
  constructor(
    private usersService: UsersService,
    private playersService: PlayersService,
    @InjectRepository(RatingList)
    private ratingListsRepository: Repository<RatingList>,
    @InjectRepository(Player)
    private playersRepository: Repository<Player>,
    @InjectRepository(Game)
    private gamesRepository: Repository<Game>,
  ) {}

  findAll(userId: number): Promise<RatingList[]> {
    return this.ratingListsRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
    });
  }

  async findOne(userId: number, id: number): Promise<RatingList> {
    const ratingList = await this.ratingListsRepository.findOne({
      where: {
        user: {
          id: userId,
        },
        id,
      },
      relations: {
        players: true,
        games: {
          whitePlayer: true,
          blackPlayer: true,
        },
        user: true,
      },
    });

    if (ratingList === null) {
      throw new BadRequestException('no ratingList by id for user');
    }

    return ratingList;
  }

  async findAllPlayers(userId: number, id: number): Promise<Player[]> {
    const ratingList = await this.ratingListsRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
      relations: {
        players: true,
        user: true,
      },
    });

    if (ratingList === null) {
      throw new BadRequestException('no ratingList by id');
    }

    return ratingList.players;
  }

  async findAllGames(userId: number, id: number): Promise<Game[]> {
    const ratingList = await this.ratingListsRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
      relations: {
        games: {
          whitePlayer: true,
          blackPlayer: true,
        },
        user: true,
      },
    });

    if (ratingList === null) {
      throw new BadRequestException('no ratingList by id');
    }

    return ratingList.games;
  }

  getRatingListName(prefix: string) {
    const currentDate = new Date();
    const formattedDate = `${currentDate.getDate()}-${
      currentDate.getMonth() + 1
    }-${currentDate.getFullYear()}`;

    return prefix + formattedDate;
  }

  async createInitial(userId: number): Promise<RatingList> {
    const allRatingLists = await this.findAll(userId);
    if (allRatingLists.length > 0) {
      throw new BadRequestException(
        'can not create initial ratingList - already exists',
      );
    }
    const user = await this.usersService.findOne(userId);

    const ratingList = this.ratingListsRepository.create({
      name: this.getRatingListName('initial-'),
    });
    ratingList.user = user;

    return await this.ratingListsRepository.save(ratingList);
  }

  async deleteOne(userId: number, id: number): Promise<void> {
    const ratingList = await this.ratingListsRepository.findOne({
      where: {
        user: {
          id: userId,
        },
        id,
      },
    });
    if (!ratingList) {
      throw new NotFoundException('ratingList not found by id');
    }

    const players = await this.findAllPlayers(userId, id);
    if (players.length > 0) {
      throw new BadRequestException('ratingList has players');
    }

    await this.ratingListsRepository.delete({ id });
  }

  async addPlayer(userId: number, id: number, playerId: number): Promise<void> {
    const player = await this.playersRepository.findOne({
      where: {
        user: {
          id: userId,
        },
        id: playerId,
      },
    });
    if (!player) {
      throw new NotFoundException('player not found by id');
    }

    const existingPlayerInRatingList = await this.ratingListsRepository
      .createQueryBuilder()
      .relation(RatingList, 'players')
      .of(id)
      .loadMany();

    const doWeHaveThisPlayerInRatingList = existingPlayerInRatingList.find(
      (player) => {
        return player.id === playerId;
      },
    );

    if (doWeHaveThisPlayerInRatingList) {
      throw new BadRequestException('player already exists in rating list');
    }

    await this.ratingListsRepository
      .createQueryBuilder()
      .relation(RatingList, 'players')
      .of(id)
      .add(playerId);
  }

  async removePlayer(
    userId: number,
    id: number,
    playerId: number,
  ): Promise<void> {
    //todo remove duplicate code (addPlayer())
    const player = await this.playersRepository.findOne({
      where: {
        user: {
          id: userId,
        },
        id: playerId,
      },
    });
    if (!player) {
      throw new NotFoundException('player not found by id');
    }

    const existingPlayerInRatingList = await this.ratingListsRepository
      .createQueryBuilder()
      .relation(RatingList, 'players')
      .of(id)
      .loadMany();

    const doWeHaveThisPlayerInRatingList = existingPlayerInRatingList.find(
      (player) => {
        return player.id === playerId;
      },
    );

    if (!doWeHaveThisPlayerInRatingList) {
      throw new BadRequestException('player does not exist in rating list');
    }

    const gamesCount = await this.gamesRepository
      .createQueryBuilder('game')
      .where('game.ratingList = :ratingListId', { ratingListId: id })
      .andWhere(
        new Brackets((qb) => {
          qb.where('game.whitePlayer = :whitePlayerId', {
            whitePlayerId: playerId,
          }).orWhere('game.blackPlayer = :blackPlayerId', {
            blackPlayerId: playerId,
          });
        }),
      )
      .getCount();

    if (gamesCount > 0) {
      throw new BadRequestException('Player has games');
    }

    await this.ratingListsRepository
      .createQueryBuilder()
      .relation(RatingList, 'players')
      .of(id)
      .remove(playerId);
  }

  async playersNotInRatingList(userId: number, id: number): Promise<Player[]> {
    const ratingListsPlayers = await this.ratingListsRepository
      .createQueryBuilder()
      .relation(RatingList, 'players')
      .of(id)
      .loadMany();

    const allPlayers = await this.playersRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
    });

    const playersInRatingListIds = ratingListsPlayers.map(
      (player) => player.id,
    );

    return allPlayers.filter(
      (player) => !playersInRatingListIds.includes(player.id),
    );
  }

  async addGames(
    userId: number,
    id: number,
    gamesDtos: GameDto[],
  ): Promise<void> {
    const ratingList = await this.findOne(userId, id);

    const games = await Promise.all(
      gamesDtos.map(async (gameDto) => {
        const whitePlayer = await this.playersRepository.findOne({
          where: {
            user: {
              id: userId,
            },
            id: gameDto.whitePlayerId,
          },
        });

        if (!whitePlayer) {
          throw new BadRequestException(
            'white player not found(' + gameDto.whitePlayerId + ')',
          );
        }

        const blackPlayer = await this.playersRepository.findOne({
          where: {
            user: {
              id: userId,
            },
            id: gameDto.blackPlayerId,
          },
        });

        if (!blackPlayer) {
          throw new BadRequestException(
            'black player not found(' + gameDto.blackPlayerId + ')',
          );
        }

        const game = this.gamesRepository.create({ result: gameDto.result });

        game.ratingList = ratingList;
        game.whitePlayer = whitePlayer;
        game.blackPlayer = blackPlayer;

        return game;
      }),
    );

    if (games.length) {
      await this.gamesRepository.save(games);
    }
  }

  async removeGame(userId: number, id: number, gameId: number): Promise<void> {
    const game = await this.gamesRepository.findOne({
      where: {
        ratingList: {
          id,
          user: {
            id: userId,
          },
        },
        id: gameId,
      },
    });
    if (!game) {
      throw new NotFoundException('game not found by id');
    }

    await this.gamesRepository.delete({ id: gameId });
  }

  async gameSwitchPlayers(
    userId: number,
    id: number,
    gameId: number,
  ): Promise<void> {
    const game = await this.gamesRepository.findOne({
      where: {
        ratingList: {
          id,
          user: {
            id: userId,
          },
        },
        id: gameId,
      },
      relations: {
        whitePlayer: true,
        blackPlayer: true,
      },
    });
    if (!game) {
      throw new NotFoundException('game not found by id');
    }

    const tempPlayer = game.whitePlayer;
    game.whitePlayer = game.blackPlayer;
    game.blackPlayer = tempPlayer;

    await this.gamesRepository.save(game);
  }

  async gameNextResult(
    userId: number,
    id: number,
    gameId: number,
  ): Promise<void> {
    const game = await this.gamesRepository.findOne({
      where: {
        ratingList: {
          id,
          user: {
            id: userId,
          },
        },
        id: gameId,
      },
      relations: {
        whitePlayer: true,
        blackPlayer: true,
      },
    });
    if (!game) {
      throw new NotFoundException('game not found by id');
    }

    const clcNextGameResult = (result: number) => {
      if (result > 0.9) {
        return 0.5;
      } else if (result > 0.4) {
        return 0;
      }

      return 1;
    };

    game.result = clcNextGameResult(game.result);

    await this.gamesRepository.save(game);
  }

  async import(
    userId: number,
    id: number,
    importDto: ImportDto,
  ): Promise<{ result: string[] }> {
    const importCsv = importDto.importCsv;

    //just to check if rating list exists
    await this.findOne(userId, id);

    const user = await this.usersService.findOne(userId);

    const lines = papaParse<string[]>(importCsv, {
      skipEmptyLines: true,
    });

    const resultMsgs: string[] = [];
    for (let index = 0; index < lines.data.length; index++) {
      const row = lines.data[index];

      const isOk = row && row.length >= 4;
      if (!isOk) {
        resultMsgs.push(
          `${row.join(',')} - not imported (should be "name, rating, k, n")`,
        );

        continue;
      }

      const errors: string[] = [];

      const name = row[0].trim();
      const rating = parseInt(row[1].trim());
      const k = parseInt(row[2].trim());
      const n = parseInt(row[3].trim());

      const rowAsStr = `${name}, ${rating}, ${k}, ${n}`;

      if (!name) {
        errors.push('bad name');
      }
      if (!rating) {
        errors.push('bad rating');
      }
      if (!k) {
        errors.push('bad k');
      }
      if (!n) {
        errors.push('bad n');
      }

      if (
        await this.playersService.checkIfPlayerWithTheSameNameExists(
          userId,
          name,
        )
      ) {
        errors.push('player already exists');
      }

      if (errors.length > 0) {
        resultMsgs.push(`${rowAsStr} - not imported (${errors.join(',')})`);

        continue;
      }

      const player = this.playersRepository.create({
        name,
        rating: rating,
        k: k,
        n: n,
      });
      player.user = user;

      await this.playersRepository.save(player);

      await this.ratingListsRepository
        .createQueryBuilder()
        .relation(RatingList, 'players')
        .of(id)
        .add(player.id);

      resultMsgs.push(`${rowAsStr} - imported`);
    }

    return {
      result: resultMsgs,
    };
  }

  async importGames(
    userId: number,
    id: number,
    importDto: ImportDto,
  ): Promise<{ result: string[] }> {
    const importCsv = importDto.importCsv;

    const ratingList = await this.findOne(userId, id);

    const lines = papaParse<string[]>(importCsv, {
      skipEmptyLines: true,
    });

    const players = await this.findAllPlayers(userId, id);

    const playerNameToPlayer = new Map<string, Player>();
    players.forEach((player) => {
      playerNameToPlayer.set(player.name, player);
    });

    const resultMsgs: string[] = [];
    for (let index = 0; index < lines.data.length; index++) {
      const row = lines.data[index];

      const isOk = row && row.length >= 3;
      if (!isOk) {
        resultMsgs.push(
          `${row.join(
            ',',
          )} - not imported (should be "name1, name2, result(1-0/1/0-1/0/0.5)")`,
        );

        continue;
      }

      const errors: string[] = [];

      const name1 = row[0].trim();
      const name2 = row[1].trim();
      const result = row[2].trim();

      const rowAsStr = `${name1}, ${name2}, ${result}`;

      if (!name1) {
        errors.push('bad name1');
      }
      if (!name2) {
        errors.push('bad name2');
      }
      if (!result) {
        errors.push('bad result(1-0/1/0-1/0/0.5)');
      }

      const player1 = playerNameToPlayer.get(name1);
      if (!player1) {
        errors.push(`player1 ${name1} not found`);
      }

      const player2 = playerNameToPlayer.get(name2);
      if (!player2) {
        errors.push(`player2 ${name2} not found`);
      }

      let score = -1;
      switch (result) {
        case '1-0':
        case '1':
          score = 1;
          break;

        case '0-1':
        case '0':
          score = 0;
          break;

        case '0.5':
          score = 0.5;
          break;
      }
      if (score < 0) {
        errors.push(`result ${result} is invalid(1-0/1/0-1/0/0.5)`);
      }

      if (errors.length > 0) {
        resultMsgs.push(`${rowAsStr} - not imported (${errors.join(',')})`);

        continue;
      }

      const game = this.gamesRepository.create({ result: score });

      game.ratingList = ratingList;
      if (player1) {
        game.whitePlayer = player1;
      }
      if (player2) {
        game.blackPlayer = player2;
      }

      await this.gamesRepository.save(game);

      resultMsgs.push(`${rowAsStr} - imported`);
    }

    return {
      result: resultMsgs,
    };
  }

  async clc(userId: number, id: number): Promise<PlayerClcType[]> {
    const ratingList = await this.ratingListsRepository.findOne({
      where: {
        id,
        user: {
          id: userId,
        },
      },
      relations: {
        players: true,
        user: true,
      },
    });

    if (ratingList === null) {
      throw new BadRequestException('no ratingList by id');
    }

    const ratingLists: (RatingList | null)[] = [ratingList];
    let ratingListParentId = ratingList.parentId;
    while (ratingListParentId !== 0) {
      const ratingListPrev = await this.ratingListsRepository.findOne({
        where: {
          id: ratingListParentId,
          user: {
            id: userId,
          },
        },
        relations: {
          players: true,
          user: true,
        },
      });

      if (!ratingListPrev) {
        throw new BadRequestException(
          'wrong ratingLists chain(non existent ratingList by parentId)',
        );
      }

      ratingLists.push(ratingListPrev);
      ratingListParentId = ratingListPrev.parentId;
    }

    const ratingListsReversed = ratingLists.reverse();

    const players = await this.playersService.findAll(userId);
    const playersData = players.reduce(
      (acc, player) => {
        acc[player.id] = {
          playerId: player.id,
          rating: player.rating,
          n: player.n,
          dN: 0,
        };

        return acc;
      },
      {} as { [key: number]: PlayerClcType },
    );

    for (const ratingListCurrent of ratingListsReversed) {
      if (!ratingListCurrent) {
        throw new BadRequestException(
          'wrong ratingLists chain(non existent ratingList by parentId) case2',
        );
      }

      const playersDataCopy = JSON.parse(JSON.stringify(playersData));
      for (const player of ratingListCurrent.players) {
        playersData[player.id] = await this.clcPlayer(
          ratingListCurrent,
          playersDataCopy[player.id],
          playersDataCopy,
        );
      }
    }

    return ratingList.players.map((player) => playersData[player.id]);
  }

  async clcPlayer(
    ratingListCurrent: RatingList,
    playerData: PlayerClcType,
    playersData: { [key: number]: PlayerClcType },
  ): Promise<PlayerClcType> {
    let newN = playerData.n;

    let dR = 0;

    let rc = 0;
    let rcN = 0;
    let scoreSum = 0;
    const k = getK(playerData);

    const games = await this.gamesRepository.find({
      relations: {
        whitePlayer: true,
        blackPlayer: true,
        ratingList: true,
      },

      where: [
        {
          whitePlayer: {
            id: playerData.playerId,
          },
          ratingList: {
            id: ratingListCurrent.id,
          },
        },
        {
          blackPlayer: {
            id: playerData.playerId,
          },
          ratingList: {
            id: ratingListCurrent.id,
          },
        },
      ],

      order: {
        id: 'DESC',
      },
    });

    games.forEach((game) => {
      let opponentData = playersData[game.whitePlayer.id];
      let flipResult = true;
      if (playerData.playerId === game.whitePlayer.id) {
        opponentData = playersData[game.blackPlayer.id];
        flipResult = false;
      }
      const result = flipResult ? 1 - game.result : game.result;

      if (opponentData.rating <= 0) {
        return;
      }

      newN += 1;

      if (playerData.rating > 0) {
        dR += getDeltaR(playerData.rating, opponentData.rating, result);
      }

      rc += opponentData.rating;
      rcN += 1;

      scoreSum += result;
    });

    if (!rcN) {
      return {
        playerId: playerData.playerId,
        rating: playerData.rating,
        n: playerData.n,
        dN: rcN,
        k,
      };
    }

    rc /= rcN;

    let newR = 0;
    if (playerData.rating > 0) {
      dR *= k;
      if (dR > 0) {
        dR = Math.round(dR);
      } else {
        // PHP_ROUND_HALF_DOWN
        let tmp = Math.floor(Math.abs(dR) + 0.5);
        if (dR === tmp - 0.5) {
          tmp -= 1;
        }
        dR = dR < 0 ? -tmp : tmp;
      }

      newR = playerData.rating + dR;
    } else {
      if (rc > 0) {
        if (scoreSum > rcN / 2) {
          newR = Math.round(rc + 40 * (scoreSum - rcN / 2));
        } else {
          if (scoreSum < newN / 2) {
            dR = getDRFromTable81a(roundLikePhp(scoreSum / rcN, 2));
            newR = Math.round(rc + dR);
          } else {
            newR = Math.round(rc);
          }
        }
      }
    }

    return {
      playerId: playerData.playerId,
      rating: newR,
      n: playerData.n + rcN,
      dR,
      dN: rcN,
      ra: Math.round(rc),
      score: scoreSum,
      perc: Math.round((scoreSum / rcN) * 100),
      k,
    };
  }

  async createNewRatingList(userId: number, id: number): Promise<RatingList> {
    const latestRatingLists = await this.ratingListsRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
      order: {
        createdAt: 'DESC',
      },
      take: 1,
    });

    if (latestRatingLists.length === 0) {
      throw new BadRequestException(
        'can not create next ratingList - no ratingLists exists yet',
      );
    }

    const latestRatingList = latestRatingLists[0];
    if (latestRatingList.id !== id) {
      throw new BadRequestException('given rating list is not the latest');
    }

    const user = await this.usersService.findOne(userId);

    const ratingList = this.ratingListsRepository.create({
      name: this.getRatingListName('rl-on-'),
      parentId: id,
    });
    ratingList.user = user;
    const newRatingList = await this.ratingListsRepository.save(ratingList);

    const players = await this.findAllPlayers(userId, latestRatingList.id);
    for (const player of players) {
      await this.ratingListsRepository
        .createQueryBuilder()
        .relation(RatingList, 'players')
        .of(newRatingList.id)
        .add(player.id);
    }

    return newRatingList;
  }

  async export(
    userId: number,
    id: number,
    shouldBeLongFormat: boolean,
  ): Promise<{ result: string }> {
    //just to check if rating list exists
    await this.findOne(userId, id);

    const clcRes = await this.clc(userId, id);

    const players = await this.findAllPlayers(userId, id);

    const playerIdToName = new Map<number, string>();
    players.forEach((player) => {
      playerIdToName.set(player.id, player.name);
    });

    if (shouldBeLongFormat) {
      return {
        result: papaUnparse(
          clcRes.map((player) => {
            return [
              playerIdToName.get(player.playerId),
              player.rating,
              player.k,
              player.n,
              player.dR,
              player.dN,
              player.ra,
              player.score,
              player.perc,
            ];
          }),
        ),
      };
    }

    return {
      result: papaUnparse(
        clcRes.map((player) => {
          return [
            playerIdToName.get(player.playerId),
            player.rating,
            player.k,
            player.n,
          ];
        }),
      ),
    };
  }
}

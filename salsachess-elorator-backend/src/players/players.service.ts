import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from '../users/users.service';
import { Repository } from 'typeorm';
import { Player } from './player.entity';
import { PlayerDto } from './dto/playerDto';
import { Game } from '../games/game.entity';

@Injectable()
export class PlayersService {
  constructor(
    private usersService: UsersService,
    @InjectRepository(Player)
    private playersRepository: Repository<Player>,
    @InjectRepository(Game)
    private gamesRepository: Repository<Game>,
  ) {}

  findAll(userId: number): Promise<Player[]> {
    return this.playersRepository.find({
      relations: {
        ratingLists: true,
      },

      where: {
        user: {
          id: userId,
        },
      },
    });
  }

  async checkIfPlayerWithTheSameNameExists(
    userId: number,
    name: string,
    playerId?: number,
  ): Promise<boolean> {
    const existingPlayer = await this.playersRepository.findOne({
      where: {
        name,
        user: {
          id: userId,
        },
      },
    });

    if (!existingPlayer) {
      return false;
    }

    if (playerId) {
      return existingPlayer.id !== playerId;
    }

    return true;
  }

  async create(userId: number, playerDto: PlayerDto): Promise<Player> {
    if (await this.checkIfPlayerWithTheSameNameExists(userId, playerDto.name)) {
      throw new BadRequestException('Player with the same name already exists');
    }

    const user = await this.usersService.findOne(userId);

    const player = this.playersRepository.create(playerDto);
    player.user = user;

    return await this.playersRepository.save(player);
  }

  async update(
    userId: number,
    playerId: number,
    playerDto: PlayerDto,
  ): Promise<Player> {
    if (
      await this.checkIfPlayerWithTheSameNameExists(
        userId,
        playerDto.name,
        playerId,
      )
    ) {
      throw new BadRequestException('Player with the same name already exists');
    }

    const player = await this.playersRepository.findOne({
      where: {
        id: playerId,
        user: {
          id: userId,
        },
      },
    });

    if (!player) {
      throw new NotFoundException('Player not found');
    }

    Object.assign(player, playerDto);

    return await this.playersRepository.save(player);
  }

  async delete(userId: number, playerId: number): Promise<void> {
    const gamesCount = await this.gamesRepository
      .createQueryBuilder('game')
      .where('game.whitePlayer = :whitePlayerId', { whitePlayerId: playerId })
      .orWhere('game.blackPlayer = :blackPlayerId', {
        blackPlayerId: playerId,
      })
      .getCount();

    if (gamesCount > 0) {
      throw new BadRequestException('Player has games');
    }

    const player = await this.playersRepository.findOne({
      where: {
        id: playerId,
        user: {
          id: userId,
        },
      },
    });

    if (!player) {
      throw new NotFoundException('Player not found');
    }

    await this.playersRepository.delete(player);
  }
}

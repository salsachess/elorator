import { User } from '../users/user.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  ManyToMany,
  CreateDateColumn,
} from 'typeorm';
import { Game } from '../games/game.entity';
import { Player } from '../players/player.entity';

@Entity()
export class RatingList {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.ratingLists)
  user: User;

  @Column()
  name: string;

  @OneToMany(() => Game, (game) => game.ratingList)
  games: Game[];

  @ManyToMany(() => Player, (player) => player.ratingLists)
  players: Player[];

  @Column({ default: 0 })
  parentId: number;

  @CreateDateColumn()
  createdAt: Date;
}

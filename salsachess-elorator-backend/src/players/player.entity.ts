import { User } from '../users/user.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Game } from '../games/game.entity';
import { RatingList } from '../ratingLists/ratingList.entity';

@Entity()
export class Player {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.players)
  user: User;

  @Column()
  name: string;

  @Column()
  rating: number;

  @Column({ type: 'int' })
  k: number;

  @Column({ type: 'int' })
  n: number;

  @OneToMany(() => Game, (game) => game.whitePlayer)
  whiteGames: Game[];

  @OneToMany(() => Game, (game) => game.blackPlayer)
  blackGames: Game[];

  @ManyToMany(() => RatingList, (ratingList) => ratingList.players)
  @JoinTable()
  ratingLists: RatingList[];
}

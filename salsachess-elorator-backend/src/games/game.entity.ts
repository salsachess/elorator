import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { RatingList } from '../ratingLists/ratingList.entity';
import { Player } from '../players/player.entity';

@Entity()
export class Game {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Player, (player) => player.whiteGames)
  whitePlayer: Player;

  @ManyToOne(() => Player, (player) => player.blackGames)
  blackPlayer: Player;

  @Column({ type: 'float' })
  result: number;

  @ManyToOne(() => RatingList, (ratingList) => ratingList.games)
  ratingList: RatingList;
}

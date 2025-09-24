import { RatingList } from '../ratingLists/ratingList.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Player } from '../players/player.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column({ nullable: true })
  name: string;

  @Column({ select: false })
  password: string;

  @OneToMany(() => RatingList, (ratingList) => ratingList.user)
  ratingLists: RatingList[];

  @OneToMany(() => Player, (player) => player.user)
  players: Player[];
}

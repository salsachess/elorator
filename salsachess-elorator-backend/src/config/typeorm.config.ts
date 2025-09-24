import { DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { RatingList } from '../ratingLists/ratingList.entity';
import { Player } from '../players/player.entity';
import { Game } from '../games/game.entity';
import { CreateInitialTables1680268017786 } from '../db/migrations/1680268017786-CreateInitialTables';
import { AddParentIdToRatingListTable1685191514632 } from '../db/migrations/1685191514632-AddParentIdToRatingListTable';
import { AddCreateAtToRatingListTable1685257793784 } from '../db/migrations/1685257793784-AddCreateAtToRatingListTable';

dotenv.config();

let logging = false;
if (process.env.DB_LOGGING && process.env.DB_LOGGING !== 'false') {
  logging = true;
}

export const typeOrmConfig: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '', 10),
  username: process.env.DB_USERNAME,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  // TODO check if fixed after update
  // https://github.com/typeorm/typeorm/issues/9766
  // entities: [__dirname + '/../**/*.entity.{js,ts}'],
  entities: [User, RatingList, Player, Game],
  //migrations: [__dirname + '/../db/migrations/*{.ts,.js}'],
  migrations: [
    CreateInitialTables1680268017786,
    AddParentIdToRatingListTable1685191514632,
    AddCreateAtToRatingListTable1685257793784,
  ],
  synchronize: false,
  logging,
};

export const typeOrmConfigForTypeOrmModule: TypeOrmModuleOptions = {
  ...typeOrmConfig,
  // entities: [],
  // autoLoadEntities: true,
};

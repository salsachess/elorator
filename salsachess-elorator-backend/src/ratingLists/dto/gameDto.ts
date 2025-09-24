import { Type } from 'class-transformer';
import { IsNumber, IsInt, IsNotEmpty } from 'class-validator';

export class GameDto {
  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  readonly whitePlayerId: number;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  readonly blackPlayerId: number;

  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber()
  readonly result: number;
}

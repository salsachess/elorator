import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Max, MaxLength } from 'class-validator';

export class PlayerDto {
  @IsNotEmpty()
  @Type(() => String)
  @IsString()
  @MaxLength(255)
  readonly name: string;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  @Max(1000000)
  readonly n: number;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  @Max(1000000)
  readonly k: number;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  @Max(1000000)
  readonly rating: number;
}

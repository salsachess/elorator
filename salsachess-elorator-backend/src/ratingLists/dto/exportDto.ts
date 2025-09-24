import { IsNotEmpty } from 'class-validator';

export class ExportDto {
  @IsNotEmpty()
  readonly long: string;
}

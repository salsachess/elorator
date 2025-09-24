import { IsNotEmpty } from 'class-validator';

export class ImportDto {
  @IsNotEmpty()
  readonly importCsv: string;
}

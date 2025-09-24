import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCreateAtToRatingListTable1685257793784
  implements MigrationInterface
{
  name = 'AddCreateAtToRatingListTable1685257793784';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "rating_list" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "rating_list" DROP COLUMN "createdAt"`,
    );
  }
}

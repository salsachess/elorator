import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddParentIdToRatingListTable1685191514632
  implements MigrationInterface
{
  name = 'AddParentIdToRatingListTable1685191514632';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "rating_list" ADD "parentId" integer NOT NULL DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "rating_list" DROP COLUMN "parentId"`);
  }
}

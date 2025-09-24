import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateInitialTables1680268017786 implements MigrationInterface {
  name = 'CreateInitialTables1680268017786';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "player" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "rating" integer NOT NULL, "k" integer NOT NULL, "n" integer NOT NULL, "userId" integer, CONSTRAINT "PK_65edadc946a7faf4b638d5e8885" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "game" ("id" SERIAL NOT NULL, "result" double precision NOT NULL, "whitePlayerId" integer, "blackPlayerId" integer, "ratingListId" integer, CONSTRAINT "PK_352a30652cd352f552fef73dec5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "rating_list" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "userId" integer, CONSTRAINT "PK_9ccbaef95103e9012aff9726852" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "user" ("id" SERIAL NOT NULL, "email" character varying NOT NULL, "name" character varying, "password" character varying NOT NULL, CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "player_rating_lists_rating_list" ("playerId" integer NOT NULL, "ratingListId" integer NOT NULL, CONSTRAINT "PK_b952e48204068de01801d084f62" PRIMARY KEY ("playerId", "ratingListId"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_2d8345d72c42c0dc8c6a206064" ON "player_rating_lists_rating_list" ("playerId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_b2ad1d48c201dbd8accdde07c4" ON "player_rating_lists_rating_list" ("ratingListId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "player" ADD CONSTRAINT "FK_7687919bf054bf262c669d3ae21" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "game" ADD CONSTRAINT "FK_dfaccdf36ad63a50196aef12ada" FOREIGN KEY ("whitePlayerId") REFERENCES "player"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "game" ADD CONSTRAINT "FK_aeb7adfc37d1757192a10d2c983" FOREIGN KEY ("blackPlayerId") REFERENCES "player"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "game" ADD CONSTRAINT "FK_7ea195f1a6497cad04ed33d362e" FOREIGN KEY ("ratingListId") REFERENCES "rating_list"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "rating_list" ADD CONSTRAINT "FK_5b6a8d5011b2c7a20199ef98ca5" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "player_rating_lists_rating_list" ADD CONSTRAINT "FK_2d8345d72c42c0dc8c6a206064f" FOREIGN KEY ("playerId") REFERENCES "player"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "player_rating_lists_rating_list" ADD CONSTRAINT "FK_b2ad1d48c201dbd8accdde07c48" FOREIGN KEY ("ratingListId") REFERENCES "rating_list"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "player_rating_lists_rating_list" DROP CONSTRAINT "FK_b2ad1d48c201dbd8accdde07c48"`,
    );
    await queryRunner.query(
      `ALTER TABLE "player_rating_lists_rating_list" DROP CONSTRAINT "FK_2d8345d72c42c0dc8c6a206064f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rating_list" DROP CONSTRAINT "FK_5b6a8d5011b2c7a20199ef98ca5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "game" DROP CONSTRAINT "FK_7ea195f1a6497cad04ed33d362e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "game" DROP CONSTRAINT "FK_aeb7adfc37d1757192a10d2c983"`,
    );
    await queryRunner.query(
      `ALTER TABLE "game" DROP CONSTRAINT "FK_dfaccdf36ad63a50196aef12ada"`,
    );
    await queryRunner.query(
      `ALTER TABLE "player" DROP CONSTRAINT "FK_7687919bf054bf262c669d3ae21"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_b2ad1d48c201dbd8accdde07c4"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2d8345d72c42c0dc8c6a206064"`,
    );
    await queryRunner.query(`DROP TABLE "player_rating_lists_rating_list"`);
    await queryRunner.query(`DROP TABLE "user"`);
    await queryRunner.query(`DROP TABLE "rating_list"`);
    await queryRunner.query(`DROP TABLE "game"`);
    await queryRunner.query(`DROP TABLE "player"`);
  }
}

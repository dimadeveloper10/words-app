import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameChooseTranslationExerciseType1795000000000 implements MigrationInterface {
  name = 'RenameChooseTranslationExerciseType1795000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "exercise_types"
      SET "type" = 'select_translation', "name" = 'Select a translation'
      WHERE "type" = 'choose_translation'
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "exercise_types"
      SET "type" = 'choose_translation', "name" = 'Choose translation'
      WHERE "type" = 'select_translation'
    `);
  }
}

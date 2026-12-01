import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCompileWordAudioExerciseType1795100000000 implements MigrationInterface {
  name = 'AddCompileWordAudioExerciseType1795100000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "exercise_types" ("name", "type")
      VALUES ('Compile word audio', 'compile_word_audio')
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM "exercise_types" WHERE "type" = 'compile_word_audio'
    `);
  }
}

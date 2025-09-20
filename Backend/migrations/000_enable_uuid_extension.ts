import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Enable uuid-ossp extension for UUID generation
  return knex.raw('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
}

export async function down(knex: Knex): Promise<void> {
  return knex.raw('DROP EXTENSION IF EXISTS "uuid-ossp"');
}
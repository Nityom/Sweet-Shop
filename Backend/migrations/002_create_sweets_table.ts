import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('sweets', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
    table.string('name').notNullable();
    table.string('category').notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.integer('quantity').notNullable().defaultTo(0);
    table.text('description');
    table.string('image_url');
    table.timestamps(true, true);
    
    // Add indexes for better performance
    table.index(['name']);
    table.index(['category']);
    table.index(['price']);
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable('sweets');
}
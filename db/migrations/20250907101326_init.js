/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema
    .createTable('channel', (table) => {
      table.increments(); // auto-increment id
      table.string('name').notNullable();
      table.timestamps(true, true); // <-- use timestamps (plural)
    })
    .createTable('user', (table) => {
      table.increments();
      table.string('name').notNullable();
      table.string('email').notNullable().unique();
      table
        .integer('channelId')
        .unsigned()
        .references('id')
        .inTable('channel')
        .onDelete('CASCADE'); // optional: delete user if channel is deleted
      table.timestamps(true, true);
    })
    .createTable('video', (table) => {
      table.increments();
      table.string('title').notNullable();
      table
        .integer('channelId')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('channel')
        .onDelete('CASCADE');
      table.timestamps(true, true);
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema
    .dropTableIfExists('video')
    .dropTableIfExists('user')
    .dropTableIfExists('channel');
};

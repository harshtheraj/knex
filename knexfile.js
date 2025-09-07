// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
const {knexSnakeCaseMappers}=require('objection')


module.exports = {
  development: {
    client: 'postgresql',
    connection: {
      database: 'objection',
      user: 'postgres',
      password: 'harsh'
    },
    pool: { min: 2, max: 10 },
    migrations: {
      directory: './db/migrations',   
      tableName: 'knex_migrations'
    }
  }
}
// db/db-setup.js
const knex = require('knex');
const knexfile = require('../knexfile');
const { Model } = require('objection');

function setupDb() {
  const db = knex(knexfile.development);

  // plug db config into objection
  Model.knex(db);

  // test connection
  db.raw('SELECT 1+1 AS result')
    .then(() => console.log('✅ Database connected!'))
    .catch((err) => console.error('❌ Database connection failed:', err));

  return db; // export the db instance for models
}

module.exports = setupDb();
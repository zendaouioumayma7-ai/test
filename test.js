const db = require('./index');

async function testDatabase() {
  try {
    // Test connection
    await db.sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    // Sync models (create tables)
    await db.sequelize.sync({ force: false }); // Set force: true to drop and recreate tables
    console.log('All models were synchronized successfully.');

    // Optionally, create some test data or verify models
    console.log('Models loaded:', Object.keys(db));

    process.exit(0);
  } catch (error) {
    console.error('Unable to connect to the database or sync models:', error);
    process.exit(1);
  }
}

testDatabase();
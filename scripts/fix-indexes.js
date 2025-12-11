const { Client } = require('pg');

const client = new Client({
  host: process.env.DATABASE_HOST || 'sangten-db.c96gosku2wzg.ap-southeast-1.rds.amazonaws.com',
  port: parseInt(process.env.DATABASE_PORT) || 5432,
  database: process.env.DATABASE_NAME || 'postgres',
  user: process.env.DATABASE_USERNAME || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'ciR8uz93uLI4w9EVQbPH',
  ssl: {
    rejectUnauthorized: false
  }
});

async function fixIndexes() {
  try {
    await client.connect();
    console.log('Connected to database');

    // Create foreign key indexes
    const indexes = [
      { name: 'abouts_entity_fk', table: 'abouts', column: 'entity_id' },
      { name: 'articles_entity_fk', table: 'articles', column: 'entity_id' },
      { name: 'areas_entity_fk', table: 'areas', column: 'entity_id' },
      { name: 'authors_entity_fk', table: 'authors', column: 'entity_id' },
      { name: 'categories_entity_fk', table: 'categories', column: 'entity_id' },
      { name: 'globals_entity_fk', table: 'globals', column: 'entity_id' },
      { name: 'homepages_entity_fk', table: 'homepages', column: 'entity_id' },
      { name: 'inquiries_entity_fk', table: 'inquiries', column: 'entity_id' },
      { name: 'likes_entity_fk', table: 'likes', column: 'entity_id' },
      { name: 'listings_entity_fk', table: 'listings', column: 'entity_id' },
      { name: 'reviews_entity_fk', table: 'reviews', column: 'entity_id' },
      { name: 'views_entity_fk', table: 'views', column: 'entity_id' },
    ];

    for (const idx of indexes) {
      try {
        await client.query(`CREATE INDEX IF NOT EXISTS "${idx.name}" ON "${idx.table}" ("${idx.column}");`);
        console.log(`✓ Created index: ${idx.name}`);
      } catch (err) {
        console.log(`⚠ Could not create index ${idx.name}:`, err.message);
      }
    }

    console.log('\nDone! Indexes have been added.');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

fixIndexes();

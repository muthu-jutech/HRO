// Test PostgreSQL connection
import dotenv from 'dotenv';
import { Pool } from 'pg';

// Load environment variables
dotenv.config();

const pool = new Pool({
  host: process.env.PG_HOST || 'localhost',
  port: parseInt(process.env.PG_PORT || '5432'),
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'password',
  database: process.env.PG_DATABASE || 'hro_db',
});

async function testConnection() {
  try {
    console.log('Testing PostgreSQL connection...');
    console.log('Connection config:', {
      host: process.env.PG_HOST || 'localhost',
      port: process.env.PG_PORT || '5432',
      user: process.env.PG_USER || 'postgres',
      password: process.env.PG_PASSWORD ? '***' : 'not set',
      database: process.env.PG_DATABASE || 'hro_db'
    });
    
    const client = await pool.connect();
    console.log('✓ Successfully connected to PostgreSQL');
    
    const result = await client.query('SELECT NOW()');
    console.log('✓ Database time:', result.rows[0].now);
    
    const tables = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    console.log('✓ Existing tables:', tables.rows.map(row => row.table_name));
    
    client.release();
    console.log('✓ Connection test successful');
    process.exit(0);
  } catch (error) {
    console.error('✗ Connection test failed:', error instanceof Error ? error.message : error);
    console.error('Please ensure:');
    console.error('1. PostgreSQL is installed and running');
    console.error('2. Database "hro_db" exists');
    console.error('3. User credentials in .env are correct');
    process.exit(1);
  }
}

testConnection();
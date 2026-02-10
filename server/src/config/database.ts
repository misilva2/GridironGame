import { DataSource } from 'typeorm';
import dotenv from 'dotenv';

dotenv.config();

/**
 * TypeORM PostgreSQL Configuration
 * 
 * Relational database for structured player data, stats, and team information.
 */

export const PostgresDataSource = new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  username: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || '',
  database: process.env.POSTGRES_DB || 'gridiron_legacy',
  synchronize: process.env.NODE_ENV === 'development', // Auto-sync in dev only
  logging: process.env.NODE_ENV === 'development',
  entities: ['src/models/postgres/*.ts'],
  migrations: ['src/database/migrations/*.ts'],
  subscribers: [],
});

// Initialize connection
export const initializePostgres = async (): Promise<void> => {
  try {
    await PostgresDataSource.initialize();
    console.log('✅ PostgreSQL connection established');
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error);
    throw error;
  }
};

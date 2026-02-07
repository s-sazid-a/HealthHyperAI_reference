import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';

import { log } from './vite';
import * as schema from '@shared/schema';

const { Pool } = pg;

// Connect to the database using the environment variables
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL || undefined,
  host: process.env.PGHOST,
  port: process.env.PGPORT ? parseInt(process.env.PGPORT) : undefined,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

// Create a Drizzle client
export const db = drizzle(pool, { schema });

// Initialize the database with tables
export async function initDatabase() {
  try {
    log('Initializing database connection...', 'database');
    
    // Create tables if they don't exist
    await db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        email TEXT,
        name TEXT,
        avatar TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
      
      DO $$ BEGIN
        CREATE TYPE goal_status AS ENUM ('not_started', 'in_progress', 'completed', 'abandoned');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
      
      DO $$ BEGIN
        CREATE TYPE meal_type AS ENUM ('breakfast', 'lunch', 'dinner', 'snack');
      EXCEPTION
        WHEN duplicate_object THEN null;
      END $$;
      
      CREATE TABLE IF NOT EXISTS health_profiles (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        age INTEGER,
        height DECIMAL,
        weight DECIMAL,
        target_weight DECIMAL,
        activity_level TEXT,
        dietary_preferences JSONB,
        allergies JSONB,
        medical_conditions JSONB,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
      
      CREATE TABLE IF NOT EXISTS food_items (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        brand TEXT,
        barcode TEXT,
        calories INTEGER,
        protein DECIMAL,
        carbs DECIMAL,
        fat DECIMAL,
        fiber DECIMAL,
        sugar DECIMAL,
        sodium DECIMAL,
        allergens JSONB,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
      
      CREATE TABLE IF NOT EXISTS meals (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        name TEXT NOT NULL,
        meal_type meal_type NOT NULL,
        total_calories INTEGER,
        image_url TEXT,
        consumed_at TIMESTAMP DEFAULT NOW(),
        created_at TIMESTAMP DEFAULT NOW()
      );
      
      CREATE TABLE IF NOT EXISTS meal_items (
        id SERIAL PRIMARY KEY,
        meal_id INTEGER NOT NULL REFERENCES meals(id),
        food_item_id INTEGER NOT NULL REFERENCES food_items(id),
        serving_size DECIMAL NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );
      
      CREATE TABLE IF NOT EXISTS health_metrics (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        weight DECIMAL,
        body_fat DECIMAL,
        blood_pressure_systolic INTEGER,
        blood_pressure_diastolic INTEGER,
        heart_rate INTEGER,
        sleep_hours DECIMAL,
        steps_count INTEGER,
        recorded_at TIMESTAMP DEFAULT NOW(),
        created_at TIMESTAMP DEFAULT NOW()
      );
      
      CREATE TABLE IF NOT EXISTS health_goals (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        title TEXT NOT NULL,
        description TEXT,
        target_value DECIMAL,
        current_value DECIMAL,
        unit TEXT,
        start_date TIMESTAMP DEFAULT NOW(),
        end_date TIMESTAMP,
        status goal_status DEFAULT 'not_started',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
      
      CREATE TABLE IF NOT EXISTS ai_recommendations (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        recommendation_type TEXT NOT NULL,
        content TEXT NOT NULL,
        priority INTEGER DEFAULT 0,
        is_actioned BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    
    log('Database initialized successfully', 'database');
  } catch (error) {
    log(`Failed to initialize database: ${error}`, 'database');
    throw error;
  }
}
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class Database {
  constructor() {
    this.db = null;
    this.dbPath = process.env.DB_PATH || join(__dirname, '../database/ucv_tutor.db');
  }

  async connect() {
    return new Promise((resolve, reject) => {
      // Ensure database directory exists
      const dbDir = dirname(this.dbPath);
      if (!fs.existsSync(dbDir)) {
        fs.mkdirSync(dbDir, { recursive: true });
      }

      this.db = new sqlite3.Database(this.dbPath, (err) => {
        if (err) {
          console.error('Error opening database:', err.message);
          reject(err);
        } else {
          console.log('✅ Connected to SQLite database');
          this.db.run('PRAGMA foreign_keys = ON');
          resolve();
        }
      });
    });
  }

  async close() {
    return new Promise((resolve, reject) => {
      if (this.db) {
        this.db.close((err) => {
          if (err) {
            reject(err);
          } else {
            console.log('📦 Database connection closed');
            resolve();
          }
        });
      } else {
        resolve();
      }
    });
  }

  async run(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.run(sql, params, function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, changes: this.changes });
        }
      });
    });
  }

  async get(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.get(sql, params, (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  async all(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  async initTables() {
    const tables = [
      // Users table for admin authentication
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT DEFAULT 'admin',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,

      // Texts table for i18n content management
      `CREATE TABLE IF NOT EXISTS texts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        key TEXT NOT NULL,
        namespace TEXT NOT NULL DEFAULT 'general',
        language TEXT NOT NULL DEFAULT 'es',
        content TEXT NOT NULL,
        description TEXT,
        status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
        version INTEGER DEFAULT 1,
        created_by INTEGER,
        updated_by INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(key, namespace, language),
        FOREIGN KEY (created_by) REFERENCES users (id),
        FOREIGN KEY (updated_by) REFERENCES users (id)
      )`,

      // Subjects table for educational content
      `CREATE TABLE IF NOT EXISTS subjects (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        icon TEXT NOT NULL,
        color TEXT NOT NULL,
        description TEXT NOT NULL,
        topics TEXT NOT NULL, -- JSON string array
        status TEXT DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,

      // Lessons table for tutorial content
      `CREATE TABLE IF NOT EXISTS lessons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        topic TEXT NOT NULL,
        subject_id TEXT NOT NULL,
        tutor_name TEXT NOT NULL,
        tutor_img TEXT NOT NULL,
        title TEXT NOT NULL,
        nodes TEXT NOT NULL, -- JSON string with lesson conversation flow
        status TEXT DEFAULT 'active',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (subject_id) REFERENCES subjects(id)
      )`,

      // Indexes for better performance
      `CREATE INDEX IF NOT EXISTS idx_texts_key_namespace ON texts (key, namespace)`,
      `CREATE INDEX IF NOT EXISTS idx_texts_language ON texts (language)`,
      `CREATE INDEX IF NOT EXISTS idx_texts_status ON texts (status)`,
      `CREATE INDEX IF NOT EXISTS idx_texts_updated_at ON texts (updated_at DESC)`,
      `CREATE INDEX IF NOT EXISTS idx_subjects_status ON subjects (status)`,
      `CREATE INDEX IF NOT EXISTS idx_lessons_subject_id ON lessons (subject_id)`,
      `CREATE INDEX IF NOT EXISTS idx_lessons_topic ON lessons (topic)`,
      `CREATE INDEX IF NOT EXISTS idx_lessons_status ON lessons (status)`
    ];

    for (const table of tables) {
      await this.run(table);
    }

    console.log('✅ Database tables initialized');
  }
}

// Singleton instance
const database = new Database();

// Initialize database function
export const initializeDatabase = async () => {
  await database.connect();
  await database.initTables();
};

export default database;
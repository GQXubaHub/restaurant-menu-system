import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbFile = path.join(__dirname, '..', 'database.sqlite3');
const initSqlPath = path.join(__dirname, 'init.sql');
const initSql = fs.readFileSync(initSqlPath, 'utf8');

if (fs.existsSync(dbFile)) {
  console.log('Database already exists at', dbFile);
  process.exit(0);
}

const db = new DatabaseSync(dbFile);
db.exec(initSql);
db.close();

console.log('Database created at', dbFile);

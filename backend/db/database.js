import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '..', 'database.sqlite3');
const initSqlPath = path.join(__dirname, 'init.sql');
const exists = fs.existsSync(dbPath);
const db = new DatabaseSync(dbPath);

if (!exists) {
  const initSql = fs.readFileSync(initSqlPath, 'utf8');
  db.exec(initSql);
}

export default db;

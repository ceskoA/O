const Database = require('better-sqlite3');

const db = new Database('baza.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS student (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ime TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE)
`);

module.exports = db;
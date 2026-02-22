const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

function initializeDatabase() {
    // Create workers table
    db.run(`
        CREATE TABLE IF NOT EXISTS workers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            profession TEXT NOT NULL,
            phone TEXT NOT NULL,
            location TEXT NOT NULL,
            experience INTEGER DEFAULT 0,
            hourly_rate REAL DEFAULT 0,
            available INTEGER DEFAULT 1,
            language TEXT DEFAULT 'en',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Create jobs table
    db.run(`
        CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            customer_phone TEXT NOT NULL,
            service_type TEXT NOT NULL,
            description TEXT,
            location TEXT NOT NULL,
            budget REAL,
            status TEXT DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Insert sample data if table is empty
    db.get("SELECT COUNT(*) as count FROM workers", (err, row) => {
        if (row.count === 0) {
            insertSampleData();
        }
    });
}

function insertSampleData() {
    const sampleWorkers = [
        ['John Smith', 'plumber', '555-0101', 'Downtown', 10, 45, 1, 'en'],
        ['Maria Garcia', 'plumber', '555-0102', 'Westside', 8, 40, 1, 'es'],
        ['Ahmed Hassan', 'electrician', '555-0201', 'Downtown', 12, 50, 1, 'ar'],
        ['Priya Sharma', 'electrician', '555-0202', 'Northside', 6, 45, 1, 'hi'],
        ['Robert Johnson', 'carpenter', '555-0301', 'Eastside', 15, 55, 1, 'en'],
        ['Chen Wei', 'carpenter', '555-0302', 'Downtown', 10, 50, 1, 'zh'],
        ['Sofia Santos', 'plumber', '555-0103', 'Southside', 5, 35, 1, 'pt'],
        ['Kumar Patel', 'electrician', '555-0203', 'Westside', 9, 48, 1, 'hi']
    ];

    const stmt = db.prepare("INSERT INTO workers (name, profession, phone, location, experience, hourly_rate, available, language) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    
    sampleWorkers.forEach(worker => {
        stmt.run(worker);
    });
    
    stmt.finalize();
    console.log('Sample worker data inserted');
}

module.exports = db;
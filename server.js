const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes

// Get all workers with optional filters
app.get('/api/workers', (req, res) => {
    const { profession, location, language } = req.query;
    let query = "SELECT * FROM workers WHERE available = 1";
    const params = [];

    if (profession) {
        query += " AND profession = ?";
        params.push(profession);
    }
    if (location) {
        query += " AND location LIKE ?";
        params.push(`%${location}%`);
    }
    if (language) {
        query += " AND language = ?";
        params.push(language);
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Get single worker by ID
app.get('/api/workers/:id', (req, res) => {
    db.get("SELECT * FROM workers WHERE id = ?", [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(row);
    });
});

// Create new worker
app.post('/api/workers', (req, res) => {
    const { name, profession, phone, location, experience, hourly_rate, language } = req.body;
    
    const sql = `INSERT INTO workers (name, profession, phone, location, experience, hourly_rate, language) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [name, profession, phone, location, experience, hourly_rate, language || 'en'], 
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ id: this.lastID, message: 'Worker added successfully' });
        });
});

// Get all jobs
app.get('/api/jobs', (req, res) => {
    db.all("SELECT * FROM jobs ORDER BY created_at DESC", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Create new job
app.post('/api/jobs', (req, res) => {
    const { customer_name, customer_phone, service_type, description, location, budget } = req.body;
    
    const sql = `INSERT INTO jobs (customer_name, customer_phone, service_type, description, location, budget) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [customer_name, customer_phone, service_type, description, location, budget], 
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ id: this.lastID, message: 'Job posted successfully' });
        });
});

// Update job status
app.patch('/api/jobs/:id', (req, res) => {
    const { status } = req.body;
    
    db.run("UPDATE jobs SET status = ? WHERE id = ?", [status, req.params.id], 
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ message: 'Job status updated' });
        });
});

// Get statistics
app.get('/api/stats', (req, res) => {
    db.serialize(() => {
        const stats = {};
        
        db.get("SELECT COUNT(*) as count FROM workers", (err, row) => {
            stats.totalWorkers = row.count;
            
            db.get("SELECT COUNT(*) as count FROM jobs", (err, row) => {
                stats.totalJobs = row.count;
                
                db.get("SELECT COUNT(*) as count FROM jobs WHERE status = 'pending'", (err, row) => {
                    stats.pendingJobs = row.count;
                    
                    res.json(stats);
                });
            });
        });
    });
});

// Serve the main page
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
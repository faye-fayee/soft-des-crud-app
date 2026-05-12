const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

// --- MIDDLEWARE (Section VI.3) ---
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// --- DB CONNECTION SETTINGS (Section VIII.1) ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fullstack_db'
});

// --- ESTABLISHING THE CONNECTION (Section VIII.2) ---
db.connect(err => {
    if (err) {
        console.error("MySQL Connection Failed: " + err.message);
        return;
    }
    console.log("MySQL Connected");
});

// --- API ROUTES (Section IX) ---
// 1. CREATE
// --- API ROUTES ---

// 1. CREATE (Add User)
app.post('/add-user', (req, res) => {
    const { name } = req.body;
    // We add 'active' as the default status for new users
    db.query("INSERT INTO users (name, status) VALUES (?, 'active')", [name], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "User added" });
    });
});

// 2. READ (Get Users with Status)
app.get('/users', (req, res) => {
    // Merged the two GET routes into one clear query
    db.query("SELECT id, name, status FROM users", (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    });
});

// 3. UPDATE (Edit User Information)
app.put('/update-user/:id', (req, res) => {
    const { name } = req.body;
    const { id } = req.params;
    db.query("UPDATE users SET name=? WHERE id=?", [name, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "User updated" });
    });
});

// 4. DISABLE (Soft Delete - Update status instead of deleting row)
app.put('/disable-user/:id', (req, res) => {
    const { id } = req.params;
    db.query("UPDATE users SET status='disabled' WHERE id=?", [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "User account disabled" });
    });
});

// 5. DELETE (Hard Delete - optional, but kept for Section IX.4)
app.delete('/delete-user/:id', (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM users WHERE id=?", [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "User permanently deleted" });
    });
});

// --- START SERVER ---
// This must be at the very end of your file!
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
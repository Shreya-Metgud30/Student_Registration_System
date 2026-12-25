
const express = require('express');
const db = require('./db');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Get all registered students
app.get('/api/students', (req, res) => {
    db.query('SELECT * FROM students ORDER BY id DESC', (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }

        res.json(results);
    });
});

// Register a new student
app.post('/api/students', (req, res) => {
    const { name, usn, email, branch, semester } = req.body;

    if (!name || !usn || !email || !branch || !semester) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const sql = 'INSERT INTO students (name, usn, email, branch, semester) VALUES (?, ?, ?, ?, ?)';

    db.query(sql, [name, usn, email, branch, semester], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Unable to register student' });
        }

        res.status(201).json({
            message: 'Student registered successfully',
            id: result.insertId
        });
    });
});

// Delete a student
app.delete('/api/students/:id', (req, res) => {
    const sql = 'DELETE FROM students WHERE id = ?';

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully' });
    });
});

// Start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

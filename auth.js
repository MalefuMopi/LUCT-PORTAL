const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
let pool = null;
try { pool = require('../db'); } catch (e) { console.log('DB not available - auth will fall back to stub'); }

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'mysecret_change_me';

// Register
router.post('/register', async(req, res) => {
    try {
        const { full_name, email, password, role } = req.body;
        if (!email || !password) return res.status(400).json({ error: 'email and password required' });
        const hash = await bcrypt.hash(password, 10);
        if (!pool) return res.json({ message: 'registered (stub)', user: { full_name, email, role } });

        const [result] = await pool.query(
            'INSERT INTO users (full_name, email, password, role) VALUES (?,?,?,?)', [full_name, email, hash, role || 'student']
        );
        const id = result.insertId;
        const token = jwt.sign({ id, email }, JWT_SECRET, { expiresIn: '8h' });
        res.json({ token, user: { id, full_name, email, role } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

// Login
router.post('/login', async(req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ error: 'email and password required' });
        if (!pool) {
            if (password === 'password') return res.json({ token: 'stub-token', user: { email } });
            return res.status(401).json({ error: 'invalid credentials (stub)' });
        }
        const [rows] = await pool.query('SELECT id, full_name, email, password, role FROM users WHERE email = ? LIMIT 1', [email]);
        if (!rows || rows.length === 0) return res.status(401).json({ error: 'invalid credentials' });
        const user = rows[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ error: 'invalid credentials' });
        const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
        res.json({ token, user: { id: user.id, full_name: user.full_name, email: user.email, role: user.role } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
router.post('/', async (req, res) => {
  const { email, password, full_name, faculty } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  try {
    const [exists] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (exists.length) return res.status(400).json({ error: 'Email exists' });
    const hash = await bcrypt.hash(password, 10);
    const [r] = await db.query('INSERT INTO users (email,password,full_name,role,faculty) VALUES (?,?,?,?,?)', [email, hash, full_name||'', 'student', faculty||'']);
    res.json({ id: r.insertId, email, full_name, role:'student', faculty: faculty||'' });
  } catch (err) { console.error(err); res.status(500).json({ error:'Server error' }); }
});
module.exports = router;

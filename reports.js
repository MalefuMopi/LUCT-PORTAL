const express = require('express');
let pool = null;
try { pool = require('../db'); } catch (e) { console.log('DB not available - reports fallback'); }

const router = express.Router();

router.get('/', async(req, res) => {
    try {
        if (!pool) return res.json([{ id: 1, title: 'Monthly Attendance', date: '2025-09-01', summary: 'Attendance report', author: 'Palesa Mahlatsi' }]);
        const [rows] = await pool.query('SELECT id, title, date, summary, author FROM reports ORDER BY date DESC LIMIT 500');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

module.exports = router;
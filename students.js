const express = require('express');
let pool = null;
try { pool = require('../db'); } catch (e) { console.log('DB not available - students fallback'); }

const router = express.Router();

router.get('/', async(req, res) => {
    try {
        if (!pool) return res.json([
            { id: 1, full_name: 'Thabo Mokoena', email: 'thabo@luct.edu.ls' },
            { id: 2, full_name: 'Palesa Mahlatsi', email: 'palesa@luct.edu.ls' }
        ]);
        const [rows] = await pool.query('SELECT id, full_name, email, faculty, year FROM students LIMIT 500');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

module.exports = router;
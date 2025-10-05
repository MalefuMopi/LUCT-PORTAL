const express = require('express');
let pool = null;
try { pool = require('../db'); } catch (e) { console.log('DB not available - lecturers fallback'); }

const router = express.Router();

router.get('/', async(req, res) => {
    try {
        if (!pool) return res.json([{ id: 1, full_name: 'Lehlohonolo Ramabitsa', email: 'lehlohonolo@luct.edu.ls' }]);
        const [rows] = await pool.query('SELECT id, full_name, email, department FROM lecturers LIMIT 500');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

module.exports = router;
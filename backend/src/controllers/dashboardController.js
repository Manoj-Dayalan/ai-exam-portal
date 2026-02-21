const { getPool } = require('../models/db');

async function getDashboard(req, res, next) {
  try {
    const userId = req.user && req.user.sub;
    if (!userId) return res.status(401).json({ error: 'unauthenticated' });
    const pool = await getPool();
    const [rows] = await pool.query(
      `SELECT s.id as session_id, sc.id as score_id, sc.band, sc.section_score, sc.model_version, sc.created_at
       FROM sessions s
       JOIN submissions sb ON sb.session_id = s.id
       JOIN scores sc ON sc.submission_id = sb.id
       WHERE s.user_id = ?
       ORDER BY sc.created_at DESC
       LIMIT 50`,
      [userId]
    );
    res.json({ items: rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboard };

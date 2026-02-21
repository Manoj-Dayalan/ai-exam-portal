const { getPool } = require('../models/db');

async function getResult(req, res, next) {
  try {
    const resultId = req.params.resultId; // map to score id
    const pool = await getPool();
    const [scores] = await pool.query('SELECT * FROM scores WHERE id = ?', [resultId]);
    if (!scores || scores.length === 0) return res.status(404).json({ error: 'not_found' });
    const score = scores[0];
    const [fb] = await pool.query('SELECT * FROM feedback WHERE score_id = ?', [score.id]);
    res.json({ score, feedback: fb && fb[0] ? fb[0] : null });
  } catch (err) {
    next(err);
  }
}

module.exports = { getResult };

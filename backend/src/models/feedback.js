const { getPool } = require('./db');

async function createFeedback(scoreId, items) {
  const pool = await getPool();
  const [res] = await pool.query('INSERT INTO feedback (score_id, items) VALUES (?, ?)', [scoreId, JSON.stringify(items || [])]);
  return { id: res.insertId };
}

module.exports = { createFeedback };

const { getPool } = require('./db');

async function createScore(submissionId, sectionScore, band, modelVersion, seed, components) {
  const pool = await getPool();
  const [res] = await pool.query(
    'INSERT INTO scores (submission_id, section_score, band, model_version, seed, components) VALUES (?, ?, ?, ?, ?, ?)',
    [submissionId, sectionScore, band, modelVersion, seed, JSON.stringify(components || {})]
  );
  return { id: res.insertId };
}

async function getScoreById(id) {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM scores WHERE id = ?', [id]);
  return rows[0];
}

module.exports = { createScore, getScoreById };

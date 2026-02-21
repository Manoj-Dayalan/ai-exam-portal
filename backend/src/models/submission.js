const { getPool } = require('./db');

async function createSubmission(sessionId, section, payload) {
  const pool = await getPool();
  const [res] = await pool.query(
    'INSERT INTO submissions (session_id, section, payload_ref, answer_text, audio_ref, validation_state) VALUES (?, ?, ?, ?, ?, ?)',
    [sessionId, section, payload.payload_ref || null, payload.answer_text || null, payload.audio_ref || null, JSON.stringify(payload.validation_state || {})]
  );
  return { id: res.insertId };
}

async function getSubmissionById(id) {
  const pool = await getPool();
  const [rows] = await pool.query('SELECT * FROM submissions WHERE id = ?', [id]);
  return rows[0];
}

module.exports = { createSubmission, getSubmissionById };

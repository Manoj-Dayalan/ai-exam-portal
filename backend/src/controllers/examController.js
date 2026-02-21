const { getPool } = require('../models/db');

async function startExam(req, res, next) {
  try {
    const examId = req.params.examId;
    const userId = req.user && req.user.sub;
    if (!userId) return res.status(401).json({ error: 'unauthenticated' });
    const pool = await getPool();
    // create session
    const [result] = await pool.query('INSERT INTO sessions (exam_id, user_id, status) VALUES (?, ?, ?)', [examId, userId, 'in_progress']);
    const sessionId = result.insertId;
    res.status(201).json({ sessionId });
  } catch (err) {
    next(err);
  }
}

module.exports = { startExam };

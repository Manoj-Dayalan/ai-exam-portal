const { getPool } = require('../models/db');

async function autosave(req, res, next) {
  try {
    const sessionId = req.params.sessionId;
    const snapshot = req.body.progress_snapshot;
    const pool = await getPool();
    await pool.query('UPDATE sessions SET progress_snapshot = ? WHERE id = ?', [JSON.stringify(snapshot || {}), sessionId]);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { autosave };

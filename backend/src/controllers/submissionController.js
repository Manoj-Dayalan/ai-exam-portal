const { createSubmission } = require('../models/submission');
const queue = require('../workers/queue');

async function submitSection(req, res, next) {
  try {
    const sessionId = req.params.sessionId;
    const { section, payload_ref, answer_text, audio_ref } = req.body;
    const sub = await createSubmission(sessionId, section, { payload_ref, answer_text, audio_ref });
    // enqueue scoring job
    queue.enqueue({ submissionId: sub.id });
    res.status(202).json({ submissionId: sub.id });
  } catch (err) {
    next(err);
  }
}

module.exports = { submitSection };

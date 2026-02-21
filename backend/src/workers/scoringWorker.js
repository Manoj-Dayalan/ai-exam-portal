const queue = require('./queue');
const { processScoringJob } = require('../services/scoringService');

let running = false;

async function runOnce() {
  const job = queue.dequeue();
  if (!job) return;
  try {
    await processScoringJob(job);
  } catch (err) {
    console.error('scoring job failed', err);
    // In production, implement retry/backoff and dead-letter queue.
  }
}

function start(intervalMs = 2000) {
  if (running) return;
  running = true;
  setInterval(runOnce, intervalMs);
}

module.exports = { start }; 

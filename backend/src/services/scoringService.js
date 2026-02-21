const { callModel } = require('../ai/cerebrasClient');
const { parseScoringOutput } = require('../ai/parsingService');
const { generateModelMetadata } = require('../ai/versioning');
const { createScore } = require('../models/score');
const { createFeedback } = require('../models/feedback');
const { getSubmissionById } = require('../models/submission');

async function processScoringJob(job) {
  // job: { submissionId }
  const submission = await getSubmissionById(job.submissionId);
  if (!submission) throw new Error('submission_not_found');

  const { model_version, seed } = generateModelMetadata();
  // Build a prompt based on section and content (simplified)
  const prompt = `Score the following ${submission.section} response and provide a JSON with band, section_score, components: ${submission.answer_text || submission.audio_ref}`;

  const raw = await callModel(prompt, { model: model_version, temperature: 0.0, max_tokens: 800 });
  const parsed = parseScoringOutput(raw);
  const section_score = parsed.section_score || parsed.band || 0;
  const band = parsed.band || section_score;
  const components = parsed.components || {};

  const score = await createScore(submission.id, section_score, band, model_version, seed, components);
  await createFeedback(score.id, parsed.raw || { text: raw });
}

module.exports = { processScoringJob };

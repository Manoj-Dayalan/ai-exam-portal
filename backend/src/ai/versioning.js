function generateModelMetadata() {
  return {
    model_version: process.env.CEREBRAS_MODEL || 'gpt-oss-120b@latest',
    seed: process.env.SCORING_SEED || String(Date.now())
  };
}

module.exports = { generateModelMetadata };

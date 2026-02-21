function parseScoringOutput(raw) {
  // raw: expected to be an object from the model with structured fields
  // This is a defensive parser that attempts to extract band and component scores.
  if (!raw) return null;
  // If the model returns a text field, attempt to parse JSON inside
  let payload = raw;
  if (typeof raw === 'string') {
    try { payload = JSON.parse(raw); } catch (e) { payload = { text: raw }; }
  }
  const result = {
    band: null,
    section_score: null,
    components: {},
    raw: payload
  };
  if (payload.band) result.band = Number(payload.band);
  if (payload.section_score) result.section_score = Number(payload.section_score);
  if (payload.components) result.components = payload.components;
  // Fallback: try to parse textual cues
  if (!result.band && payload.text) {
    const m = payload.text.match(/overall\s*band\s*[:=]?\s*(\d+(?:\.\d+)?)/i);
    if (m) result.band = Number(m[1]);
  }
  return result;
}

module.exports = { parseScoringOutput };

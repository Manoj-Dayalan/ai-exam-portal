const fetch = global.fetch || require('node-fetch');

const BASE = process.env.CEREBRAS_API_URL || 'https://api.cerebras.ai';
const API_KEY = process.env.CEREBRAS_API_KEY;

if (!API_KEY) {
  console.warn('CEREBRAS_API_KEY is not set; AI calls will fail until configured');
}

async function callModel(prompt, options = {}) {
  const model = options.model || process.env.CEREBRAS_MODEL || 'gpt-oss-120b';
  const payload = {
    model,
    prompt,
    max_tokens: options.max_tokens || 512,
    temperature: typeof options.temperature === 'number' ? options.temperature : 0.0,
    top_p: typeof options.top_p === 'number' ? options.top_p : 1.0,
    stop: options.stop || null
  };
  const res = await fetch(`${BASE}/v1/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Cerebras API error ${res.status}: ${txt}`);
  }
  const data = await res.json();
  return data;
}

module.exports = { callModel };

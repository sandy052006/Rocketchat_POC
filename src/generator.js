import { RC_SYSTEM_PROMPT } from './prompt.js';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile';

export async function generateRCApp({ description, appName, apiKey }) {
  const userPrompt = `
Create a Rocket.Chat App with the following details:

App Name: ${appName}
Description: ${description}

Generate all necessary files for a complete, working Rocket.Chat app based on this description.
Choose the appropriate features (slash commands, webhooks, persistence, event handlers, settings) based on what makes sense for this app.

IMPORTANT: Return ONLY a valid JSON object. No markdown, no explanation, no code fences. Just raw JSON.
`;

  const requestBody = {
    model: GROQ_MODEL,
    temperature: 0.2,
    max_tokens: 8192,
    messages: [
      { role: 'system', content: RC_SYSTEM_PROMPT },
      { role: 'user', content: userPrompt }
    ]
  };

  const response = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Groq API error ${response.status}: ${errText}`);
  }

  const data = await response.json();

  // Extract text from Groq response (OpenAI-compatible format)
  const rawText = data?.choices?.[0]?.message?.content;
  if (!rawText) {
    throw new Error('Empty response from Groq. Try again or check your API key.');
  }

  // Parse the JSON response
  let parsed;
  try {
    // Strip markdown fences if present
    const cleaned = rawText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    parsed = JSON.parse(cleaned);
  } catch (e) {
    throw new Error(`Failed to parse response as JSON: ${e.message}\n\nRaw response:\n${rawText.slice(0, 500)}`);
  }

  if (!parsed.files || !Array.isArray(parsed.files)) {
    throw new Error('Unexpected response structure — missing "files" array.');
  }

  return parsed;
}
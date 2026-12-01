import '../config/loadEnv.js';
import { GoogleGenAI } from '@google/genai';

async function test() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const model = (process.env.GEMINI_MODEL || 'gemini-3.8-flash').trim();

  console.log('Testing with model:', model);
  console.log('API Key present?', Boolean(apiKey), 'Length:', apiKey.length);

  const ai = new GoogleGenAI({ apiKey });

  // Test 1: Interactions API
  console.log('\n--- 1. Testing Interactions API ---');
  try {
    const interaction = await ai.interactions.create({
      model: model,
      input: 'Say Hello in one word',
    });
    console.log('Interactions API Success!');
    console.log('Interaction ID:', interaction.id);
    console.log('Output Text:', interaction.output_text);
  } catch (err) {
    console.log('Interactions API Error:', err.message);
  }

  // Test 2: Models generateContent API
  console.log('\n--- 2. Testing Models generateContent API ---');
  try {
    const res = await ai.models.generateContent({
      model: model,
      contents: 'Say Hello in one word',
    });
    console.log('Models generateContent Success!');
    console.log('Response text:', res.text);
  } catch (err) {
    console.log('Models generateContent Error:', err.message);
  }

  // Test 3: REST generateContent
  console.log('\n--- 3. Testing REST API ---');
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: 'Say Hello in one word' }] }],
      }),
    });
    const data = await r.json();
    if (!r.ok) {
      console.log('REST Error status:', r.status, data);
    } else {
      console.log('REST Success:', data.candidates?.[0]?.content?.parts?.[0]?.text);
    }
  } catch (err) {
    console.log('REST fetch error:', err.message);
  }
}

test();

import '../config/loadEnv.js';
import { questGuideAI } from '../controllers/aiController.js';

const runQuery = async (label, message, conversationHistory = [], language = 'en', interactionId = null) => {
  console.log(`\n========================================`);
  console.log(`TESTING [${label}]: "${message}" (lang: ${language})`);
  console.log(`========================================`);

  let statusCode = 200;
  let responseData = null;

  const req = {
    body: {
      message,
      conversationHistory,
      language,
      interactionId,
    },
    user: null,
  };

  const res = {
    status: (code) => {
      statusCode = code;
      return res;
    },
    json: (data) => {
      responseData = data;
      return res;
    },
  };

  await questGuideAI(req, res);

  console.log(`Status: ${statusCode}`);
  console.log(`Success: ${responseData?.success}`);
  console.log(`Provider: ${responseData?.provider}`);
  console.log(`Model: ${responseData?.model}`);
  console.log(`Interaction ID: ${responseData?.interactionId}`);
  if (responseData?.reply) {
    console.log(`\nResponse (First 300 chars):`);
    console.log(responseData.reply.slice(0, 300) + '...');
  } else {
    console.log('Error Message:', responseData?.message);
    console.log('Raw Error:', responseData?.rawError);
  }

  return responseData;
};

async function main() {
  console.log('Starting Gemini 3.8 Flash Real API Verification...');
  console.log('Model from env:', process.env.GEMINI_MODEL);

  // 1. Tell me about the Chola Dynasty
  const res1 = await runQuery('1. Dynasty Overview', 'Tell me about the Chola Dynasty.');

  // If rate limit hit, wait 20s
  if (res1?.rawError?.includes('429') || res1?.rawError?.includes('503')) {
    console.log('Rate limit/traffic encounter, waiting 20s before continuing...');
    await new Promise((r) => setTimeout(r, 20000));
  }

  // 2. Follow-up: Who was its most famous ruler?
  const history = [
    { role: 'user', content: 'Tell me about the Chola Dynasty.' },
    { role: 'model', content: res1?.reply || 'The Chola Dynasty was a prominent Tamil dynasty...' },
  ];
  await runQuery('2. Follow-up Context', 'Who was its most famous ruler?', history, 'en', res1?.interactionId);

  // 3. Explain the Kalinga War
  await runQuery('3. Kalinga War', 'Explain the Kalinga War.');

  // 4. Generate five MCQs about the Mughal Empire
  await runQuery('4. Quiz Generation', 'Generate five MCQs about the Mughal Empire.');

  // 5. Create a historical quest about the Indian freedom struggle
  await runQuery('5. Custom Quest Generation', 'Create a historical quest about the Indian freedom struggle.');

  // 6. Explain the Indus Valley Civilization in Hindi
  await runQuery('6. Hindi Mode', 'हड़प्पा और सिंधु घाटी सभ्यता के बारे में विस्तार से समझाइए।', [], 'hi');
}

main().catch(console.error);

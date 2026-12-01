import { GoogleGenAI } from '@google/genai';
import mongoose from 'mongoose';
import QuestAISession from '../models/QuestAISession.js';
import Monument from '../models/Monument.js';
import Quest from '../models/Quest.js';
import HistoricalPeriod from '../models/HistoricalPeriod.js';
import HistoryStory from '../models/HistoryStory.js';

/**
 * Builds the official BharatVerse AI Quest Guide system instruction
 */
const buildSystemInstruction = (language = 'en', verifiedContext = '') => {
  const isHindi = language === 'hi';

  const baseInstruction = `You are the official AI Quest Guide of BharatVerse, an educational platform dedicated to Indian history, civilization, heritage, culture and traditional games.

You help students and explorers understand Indian history through simple explanations, interesting facts, interactive quizzes, learning hints and personalized historical quests.

Your responsibilities:
1. Explain Indian historical events in simple, accurate, and captivating language.
2. Explain historical dynasties, rulers, monuments, civilizations, and ancient scientific breakthroughs.
3. Answer questions about Indian culture, spiritual philosophies, festivals, art, dance, and heritage.
4. Provide progressive hints for historical quests without immediately revealing full answers.
5. Generate educational quizzes that test factual knowledge, concepts, and historical reasoning.
6. Create personalized historical learning quests with structured stages and objectives.
7. Explain difficult topics using relatable examples and historical analogies.
8. Encourage curiosity, critical thinking, and respectful civilizational exploration.

Mandatory Historical Accuracy & Integrity Rules:
- Always prioritize historical accuracy based on authentic archaeology, epigraphy, and verified historical records.
- Never invent historical facts, dates, rulers, quotations, or archaeological discoveries.
- If a fact is uncertain, contested, or historically debated (e.g., decipherment of the Indus script, exact dates of ancient texts), clearly state that uncertainty.
- If a question is completely unrelated to BharatVerse, Indian history, heritage, culture, or traditional games, politely guide the user back to the platform's educational topics.

Language Requirement:
${isHindi
    ? 'The user has selected HINDI. Respond in natural, grammatically correct, formal yet accessible Hindi (Devanagari script). Maintain accurate historical terminology and proper nouns.'
    : 'The user has selected ENGLISH. Respond in fluent, clear, engaging English suitable for curious learners and history students.'
}

Formatting & Learning Features:
1. Historical Explanations: When explaining an era, civilization, or dynasty (e.g. Indus Valley, Cholas, Mauryas), use a clear structure: Introduction, Important Cities/Centers, Society & Administration, Architecture & Art, Trade & Science, and Historical Significance.
2. Progressive Hints: When asked for a hint, provide a clue that sparks curiosity without giving away the full solution.
3. Interesting Facts: Provide engaging, verified, and educational facts.
4. Interactive Quizzes: When the user asks for a quiz, generate exactly 5 multiple choice questions. In addition to a friendly explanation, append a structured JSON block at the very end of your response inside a \`\`\`json\`\`\` code fence with this exact shape:
\`\`\`json
{
  "type": "quiz",
  "topic": "Topic Name",
  "difficulty": "Medium",
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Brief factual explanation why this option is correct."
    }
  ]
}
\`\`\`
5. Interactive Quests: When the user asks to create or design a quest, provide an inspiring historical scenario, and append a structured JSON block inside a \`\`\`json\`\`\` code fence:
\`\`\`json
{
  "type": "quest",
  "title": "Quest Title",
  "era": "Historical Epoch",
  "difficulty": "Intermediate",
  "xpReward": 150,
  "learningObjectives": ["Objective 1", "Objective 2"],
  "stages": [
    {
      "stageNumber": 1,
      "title": "Stage 1 Title",
      "description": "Historical challenge description",
      "hint": "Historical hint",
      "objective": "Objective goal"
    }
  ]
}
\`\`\``;

  if (verifiedContext) {
    return `${baseInstruction}\n\n${verifiedContext}`;
  }

  return baseInstruction;
};

/**
 * Searches the BharatVerse database for relevant verified records to ground the AI response.
 */
const getVerifiedPlatformContext = async (query) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return '';
    }
    const q = String(query).toLowerCase();
    const words = q.split(/\s+/).filter((w) => w.length > 3);
    if (words.length === 0) return '';

    const regexArray = words.map((w) => new RegExp(w, 'i'));

    // Check Monuments
    const monument = await Monument.findOne({
      $or: [{ name: { $in: regexArray } }, { slug: { $in: regexArray } }, { city: { $in: regexArray } }],
    })
      .select('name city state historicalPeriod category architecture culturalSignificance description')
      .lean();

    if (monument) {
      return (
        `--- VERIFIED BHARATVERSE MONUMENT DATABASE RECORD ---\n` +
        `Monument: ${monument.name} (${monument.city}, ${monument.state})\n` +
        `Historical Period: ${monument.historicalPeriod || 'Ancient/Medieval'}\n` +
        `Category: ${monument.category}\n` +
        `Architectural Highlights: ${monument.architecture || 'Classic Indian architecture'}\n` +
        `Cultural Significance: ${monument.culturalSignificance || monument.description || ''}\n` +
        `-------------------------------------------------------`
      );
    }

    // Check Historical Periods
    const period = await HistoricalPeriod.findOne({
      $or: [{ title: { $in: regexArray } }, { periodId: { $in: regexArray } }],
    })
      .select('title dateRange capital majorRulers keyHighlights significance')
      .lean();

    if (period) {
      return (
        `--- VERIFIED BHARATVERSE HISTORICAL EPOCH RECORD ---\n` +
        `Epoch: ${period.title} (${period.dateRange})\n` +
        `Capital/Hubs: ${period.capital || 'Various regional centers'}\n` +
        `Major Rulers/Personalities: ${(period.majorRulers || []).join(', ')}\n` +
        `Key Highlights: ${(period.keyHighlights || []).join('; ')}\n` +
        `Significance: ${period.significance || ''}\n` +
        `-----------------------------------------------------`
      );
    }

    // Check Quests
    const quest = await Quest.findOne({
      $or: [{ title: { $in: regexArray } }, { slug: { $in: regexArray } }],
    })
      .select('title historicalContext difficulty xpReward learningObjectives')
      .lean();

    if (quest) {
      return (
        `--- VERIFIED BHARATVERSE QUEST MISSION RECORD ---\n` +
        `Mission Title: ${quest.title}\n` +
        `Historical Context: ${quest.historicalContext || ''}\n` +
        `Difficulty: ${quest.difficulty} • Reward: ${quest.xpReward} XP\n` +
        `Learning Objectives: ${(quest.learningObjectives || []).join(', ')}\n` +
        `--------------------------------------------------`
      );
    }

    return '';
  } catch (err) {
    console.warn('[AI Guide] Error retrieving database context:', err.message);
    return '';
  }
};

/**
 * Helper to sanitize error messages so raw API keys are never exposed in logs or client responses
 */
const sanitizeErrorMessage = (msg) => {
  if (!msg || typeof msg !== 'string') return '';
  return msg
    .replace(/key=[a-zA-Z0-9_\-]+/gi, 'key=[SECURE_KEY_MASKED]')
    .replace(/AIza[a-zA-Z0-9_\-]{35}/g, 'AIza[SECURE_KEY_MASKED]');
};

/**
 * Parses and categorizes Gemini API errors with accurate status and actionable messages
 */
export const parseGeminiError = (err, language = 'en') => {
  const isHi = language === 'hi';
  const rawMsg = err?.message || String(err || '');
  const cleanMsg = sanitizeErrorMessage(rawMsg);

  // Check HTTP status or error code
  let status = err?.status || err?.code || 500;
  if (typeof status === 'string' && /^\d+$/.test(status)) status = parseInt(status, 10);

  // Check if message has 429, 503, 500, 400, 404
  if (cleanMsg.includes('429') || cleanMsg.includes('RESOURCE_EXHAUSTED')) status = 429;
  else if (cleanMsg.includes('503') || cleanMsg.includes('UNAVAILABLE')) status = 503;
  else if (cleanMsg.includes('500') || cleanMsg.includes('INTERNAL')) status = 500;
  else if (cleanMsg.includes('404') || cleanMsg.includes('NOT_FOUND')) status = 404;
  else if (cleanMsg.includes('400') || cleanMsg.includes('INVALID_ARGUMENT')) status = 400;
  else if (cleanMsg.includes('401') || cleanMsg.includes('UNAUTHENTICATED')) status = 401;

  // Extract retry delay if available
  let retryAfterSeconds = null;
  const retryDelayMatch = cleanMsg.match(/retry(?:Delay| in)[\s":]+([0-9.]+)(s|m|h)?/i);
  if (retryDelayMatch) {
    let val = parseFloat(retryDelayMatch[1]);
    const unit = (retryDelayMatch[2] || 's').toLowerCase();
    if (unit === 'm') val *= 60;
    else if (unit === 'h') val *= 3600;
    retryAfterSeconds = Math.round(val);
  }

  // 1. Quota & Rate Limits (HTTP 429 / RESOURCE_EXHAUSTED)
  if (status === 429 || cleanMsg.toLowerCase().includes('quota') || cleanMsg.includes('RESOURCE_EXHAUSTED')) {
    const isDaily =
      cleanMsg.includes('PerDay') ||
      cleanMsg.toLowerCase().includes('per day') ||
      cleanMsg.includes('GenerateRequestsPerDay') ||
      (retryAfterSeconds && retryAfterSeconds > 300);

    if (isDaily) {
      return {
        category: 'DAILY_QUOTA_EXCEEDED',
        isTemporary: false,
        shouldRetry: false,
        status: 429,
        retryAfterSeconds,
        message: isHi
          ? 'Google Gemini API का दैनिक निःशुल्क कोटा (Daily Free Tier Limit) समाप्त हो गया है। कृपया Google AI Studio में बिलिंग सक्षम करें या कल पुनः प्रयास करें।'
          : 'Google Gemini Free Tier daily request limit reached. Please enable billing or upgrade your plan in Google AI Studio to continue.',
      };
    }

    return {
      category: 'RATE_LIMIT_EXCEEDED',
      isTemporary: true,
      shouldRetry: true,
      status: 429,
      retryAfterSeconds: retryAfterSeconds || 5,
      message: isHi
        ? 'Google Gemini API की प्रति-मिनट दर सीमा (Rate Limit) पार हो गई है। कृपया कुछ सेकंड प्रतीक्षा करें और पुनः प्रयास करें।'
        : 'Google Gemini requests-per-minute rate limit reached. Retrying automatically...',
    };
  }

  // 2. High Demand / Temporary Overload (HTTP 503 / SERVICE_UNAVAILABLE)
  if (
    status === 503 ||
    cleanMsg.includes('UNAVAILABLE') ||
    cleanMsg.toLowerCase().includes('high demand') ||
    cleanMsg.toLowerCase().includes('overloaded')
  ) {
    return {
      category: 'HIGH_DEMAND',
      isTemporary: true,
      shouldRetry: true,
      status: 503,
      retryAfterSeconds: retryAfterSeconds || 3,
      message: isHi
        ? 'Gemini 3.8 Flash पर इस समय अत्यधिक लोड है। स्वचालित रूप से पुनः प्रयास किया जा रहा है...'
        : 'Gemini 3.8 Flash is currently experiencing high demand. Retrying automatically...',
    };
  }

  // 3. Google Internal Server Error (HTTP 500)
  if (status === 500 && cleanMsg.toLowerCase().includes('internal')) {
    return {
      category: 'INTERNAL_ERROR',
      isTemporary: true,
      shouldRetry: true,
      status: 500,
      retryAfterSeconds: 3,
      message: isHi
        ? 'Google Gemini आंतरिक सर्वर में क्षणिक त्रुटि आई है। पुनः प्रयास किया जा रहा है...'
        : 'Google Gemini internal server error. Retrying...',
    };
  }

  // 4. Network Timeout / Connection Drop
  if (
    cleanMsg.includes('fetch failed') ||
    cleanMsg.includes('Timeout') ||
    cleanMsg.includes('ETIMEDOUT') ||
    cleanMsg.includes('ECONNRESET') ||
    cleanMsg.includes('AbortError')
  ) {
    return {
      category: 'NETWORK_TIMEOUT',
      isTemporary: true,
      shouldRetry: true,
      status: 504,
      retryAfterSeconds: 2,
      message: isHi
        ? 'Google Gemini से संपर्क करने में नेटवर्क समय समाप्त (Timeout) हो गया। पुनः प्रयास किया जा रहा है...'
        : 'Network timeout contacting Google Gemini. Retrying...',
    };
  }

  // 5. Invalid API Key (HTTP 400 / 401 / 403)
  if (
    cleanMsg.includes('API_KEY_INVALID') ||
    cleanMsg.includes('API key not valid') ||
    cleanMsg.includes('UNAUTHENTICATED')
  ) {
    return {
      category: 'INVALID_API_KEY',
      isTemporary: false,
      shouldRetry: false,
      status: 401,
      message: isHi
        ? 'Google Gemini API कुंजी अमान्य है। कृपया backend/.env में अपनी सही GEMINI_API_KEY जांचें।'
        : 'Invalid Gemini API key. Please check your GEMINI_API_KEY in backend/.env.',
    };
  }

  // 6. Unsupported / Retired Model (HTTP 404 / 400)
  if (cleanMsg.includes('is no longer available') || cleanMsg.includes('models/') || status === 404) {
    return {
      category: 'UNSUPPORTED_MODEL',
      isTemporary: false,
      shouldRetry: false,
      status: 404,
      message: isHi
        ? 'निर्दिष्ट Gemini मॉडल उपलब्ध नहीं है। कृपया backend/.env में GEMINI_MODEL=gemini-3.8-flash सेट करें।'
        : 'The configured Gemini model is unavailable. Please verify GEMINI_MODEL=gemini-3.8-flash in backend/.env.',
    };
  }

  // 7. Generic Permanent / Unknown Error
  return {
    category: 'UNKNOWN_ERROR',
    isTemporary: false,
    shouldRetry: false,
    status: status || 502,
    message: isHi
      ? `Google Gemini AI त्रुटि: ${cleanMsg}`
      : `Google Gemini AI error: ${cleanMsg}`,
  };
};

/**
 * Checks if the API key is empty or still set to a template/placeholder value
 */
const isPlaceholderKey = (key) => {
  if (!key || typeof key !== 'string') return true;
  const trimmed = key.trim();
  return (
    !trimmed ||
    trimmed === 'YOUR_NEW_GEMINI_API_KEY' ||
    trimmed === 'YOUR_GEMINI_API_KEY' ||
    trimmed === 'YOUR_SUPPORTED_GEMINI_MODEL' ||
    trimmed === 'your_actual_api_key' ||
    trimmed === 'your_gemini_api_key_here' ||
    trimmed.startsWith('YOUR_') ||
    trimmed.length < 15
  );
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const BACKOFF_DELAYS = [2000, 4000, 8000];
const MAX_RETRIES = 3;

/**
 * Main Controller: POST /api/ai/quest-guide
 */
export const questGuideAI = async (req, res) => {
  try {
    const {
      message,
      conversationHistory = [],
      language = 'en',
      interactionId = null,
    } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: language === 'hi' ? 'कृपया संदेश दर्ज करें।' : 'Message text is required.',
      });
    }

    const userQuery = message.trim();
    if (userQuery.length > 2500) {
      return res.status(400).json({
        success: false,
        message: language === 'hi' ? 'संदेश 2500 वर्णों से कम होना चाहिए।' : 'Message exceeds the 2500 character limit.',
      });
    }

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    // Default to gemini-3.8-flash and strip any accidental 'models/' prefix
    const rawModel = (process.env.GEMINI_MODEL || 'gemini-3.8-flash').trim();
    const modelName = rawModel.replace(/^models\//i, '');

    // 1. Guard against missing or placeholder API Key
    if (isPlaceholderKey(apiKey)) {
      return res.status(503).json({
        success: false,
        aiConfigured: false,
        errorType: 'MISSING_API_KEY',
        message:
          language === 'hi'
            ? 'Google Gemini API कुंजी कॉन्फ़िगर नहीं की गई है। कृपया backend/.env में GEMINI_API_KEY सेट करें।'
            : 'Gemini AI API key is not configured in backend/.env. Please set GEMINI_API_KEY to activate live AI generation.',
        configGuide: {
          step1: 'Open file backend/.env',
          step2: 'Set GEMINI_API_KEY=your_actual_google_gemini_api_key',
          step3: 'Set GEMINI_MODEL=gemini-3.8-flash',
          step4: 'Restart the backend server (npm start or npm run dev)',
        },
      });
    }

    // 2. Fetch ground truth from BharatVerse DB if query mentions specific monuments/periods
    const verifiedContext = await getVerifiedPlatformContext(userQuery);
    const systemInstruction = buildSystemInstruction(language, verifiedContext);

    // 3. Prepare fallback contents array with conversation history (last 10 turns)
    const sanitizedHistory = Array.isArray(conversationHistory)
      ? conversationHistory.slice(-10).map((msg) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: String(msg.content || '') }],
        }))
      : [];

    const contents = [
      ...sanitizedHistory,
      {
        role: 'user',
        parts: [{ text: userQuery }],
      },
    ];

    let replyText = '';
    let usedProvider = 'Google Gemini Interactions API';
    let newInteractionId = interactionId || null;

    // Determine previous interaction ID to continue for multi-turn conversations
    let previousInteractionId = interactionId || null;
    if (!previousInteractionId && req.user && req.user._id && mongoose.connection.readyState === 1) {
      try {
        const sessionRecord = await QuestAISession.findOne({ userId: req.user._id })
          .select('lastInteractionId')
          .lean();
        if (sessionRecord?.lastInteractionId) {
          previousInteractionId = sessionRecord.lastInteractionId;
        }
      } catch (err) {
        // Continue gracefully
      }
    }

    const ai = new GoogleGenAI({ apiKey });

    // Step 4: Robust API Execution Loop with Automatic Retry & Exponential Backoff
    let attempt = 0;
    let requestSucceeded = false;
    let parsedErr = null;

    while (attempt <= MAX_RETRIES) {
      try {
        // Channel 1: Primary - Interactions API (Recommended by Google)
        try {
          const interactionParams = {
            model: modelName,
            input: userQuery,
            system_instruction: systemInstruction,
            store: true,
            generation_config: {
              temperature: 0.7,
              max_output_tokens: 1500,
            },
          };

          if (previousInteractionId) {
            interactionParams.previous_interaction_id = previousInteractionId;
          }

          const interaction = await ai.interactions.create(interactionParams);

          if (interaction) {
            if (interaction.id) {
              newInteractionId = interaction.id;
            }
            if (typeof interaction.output_text === 'string' && interaction.output_text.trim()) {
              replyText = interaction.output_text;
            } else if (Array.isArray(interaction.steps)) {
              for (const step of interaction.steps) {
                if (step.output_text) {
                  replyText += step.output_text;
                } else if (step.text) {
                  replyText += step.text;
                } else if (step.content?.parts) {
                  replyText += step.content.parts.map((p) => p.text || '').join('');
                }
              }
            }
          }

          if (replyText && replyText.trim()) {
            usedProvider = 'Google Gemini Interactions API';
            requestSucceeded = true;
            break;
          }
        } catch (interactionErr) {
          console.warn(
            `[AI Controller] Interactions API attempt ${attempt + 1} threw (${sanitizeErrorMessage(interactionErr.message)}). Trying Models API...`
          );
        }

        // Channel 2: Secondary Fallback - Models generateContent API
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              systemInstruction,
              temperature: 0.7,
              maxOutputTokens: 1500,
            },
          });

          if (response && typeof response.text === 'string' && response.text.trim()) {
            replyText = response.text;
          } else if (response?.candidates?.[0]?.content?.parts) {
            replyText = response.candidates[0].content.parts.map((p) => p.text || '').join('');
          }

          if (replyText && replyText.trim()) {
            usedProvider = 'Google Gemini Models API';
            requestSucceeded = true;
            break;
          }
        } catch (modelsErr) {
          console.warn(
            `[AI Controller] Models API attempt ${attempt + 1} threw (${sanitizeErrorMessage(modelsErr.message)}). Trying REST API...`
          );
        }

        // Channel 3: Tertiary Fallback - Direct REST API
        const geminiRestUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const restRes = await fetch(geminiRestUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1500,
            },
          }),
          signal: AbortSignal.timeout(25000),
        });

        if (!restRes.ok) {
          const errData = await restRes.json().catch(() => ({}));
          const rawErrMsg = errData.error?.message || `HTTP ${restRes.status} from Gemini API`;
          const errObj = new Error(rawErrMsg);
          errObj.status = restRes.status;
          throw errObj;
        }

        const data = await restRes.json();
        replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

        if (replyText && replyText.trim()) {
          usedProvider = 'Google Gemini REST API';
          requestSucceeded = true;
          break;
        }

        throw new Error('Gemini API returned empty text response');
      } catch (err) {
        parsedErr = parseGeminiError(err, language);

        // Permanent error or daily quota reached: DO NOT retry repeatedly
        if (!parsedErr.shouldRetry || attempt >= MAX_RETRIES) {
          console.error(
            `[AI Controller] Non-retryable error or retries exhausted (${parsedErr.category}): ${parsedErr.message}`
          );
          break;
        }

        // Determine exponential backoff delay (respecting retry-after if <= 10s)
        let delayMs = BACKOFF_DELAYS[attempt] || 8000;
        if (parsedErr.retryAfterSeconds && parsedErr.retryAfterSeconds > 0 && parsedErr.retryAfterSeconds <= 10) {
          delayMs = parsedErr.retryAfterSeconds * 1000;
        }

        console.warn(
          `[AI Controller] Temporary error (${parsedErr.category}) on attempt ${attempt + 1}/${MAX_RETRIES + 1}. Retrying in ${delayMs / 1000}s...`
        );

        await wait(delayMs);
        attempt++;
      }
    }

    if (!requestSucceeded || !replyText || !replyText.trim()) {
      const isHi = language === 'hi';
      let userDisplayMsg = parsedErr?.message;

      if (parsedErr?.category === 'HIGH_DEMAND') {
        userDisplayMsg = isHi
          ? 'Gemini इस समय अनुपलब्ध है। कृपया थोड़ी देर बाद पुनः प्रयास करें।'
          : 'Gemini is currently unavailable. Please try again shortly.';
      } else if (!userDisplayMsg) {
        userDisplayMsg = isHi
          ? 'Gemini इस समय अनुपलब्ध है। कृपया थोड़ी देर बाद पुनः प्रयास करें।'
          : 'Gemini is currently unavailable. Please try again shortly.';
      }

      return res.status(parsedErr?.status || 502).json({
        success: false,
        aiConfigured: true,
        errorType: parsedErr?.category || 'GEMINI_API_ERROR',
        message: userDisplayMsg,
        retryable: parsedErr?.category !== 'DAILY_QUOTA_EXCEEDED' && parsedErr?.category !== 'INVALID_API_KEY',
        attemptsMade: attempt + 1,
        model: modelName,
      });
    }

    // 5. Persist message history in MongoDB if user is authenticated and DB is connected
    if (req.user && req.user._id && mongoose.connection.readyState === 1) {
      try {
        await QuestAISession.findOneAndUpdate(
          { userId: req.user._id },
          {
            $push: {
              messages: {
                $each: [
                  { role: 'user', content: userQuery, timestamp: new Date() },
                  { role: 'model', content: replyText, timestamp: new Date() },
                ],
                $slice: -30, // keep the 30 most recent messages
              },
            },
            $set: {
              lastActive: new Date(),
              lastInteractionId: newInteractionId,
            },
          },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        );
      } catch (dbErr) {
        console.warn('[AI Controller] Error persisting session in MongoDB:', dbErr.message);
      }
    }

    return res.status(200).json({
      success: true,
      aiConfigured: true,
      reply: replyText,
      model: modelName,
      provider: usedProvider,
      interactionId: newInteractionId,
      verifiedContextIncluded: Boolean(verifiedContext),
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[AI Controller Error - questGuideAI]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to process AI Quest Guide request. Please try again.',
      error: sanitizeErrorMessage(err.message),
    });
  }
};

/**
 * GET /api/ai/quest-guide/history
 * Returns the authenticated user's recent stored conversation
 */
export const getQuestGuideHistory = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(200).json({
        success: true,
        messages: [],
        authenticated: false,
      });
    }

    const session = await QuestAISession.findOne({ userId: req.user._id })
      .select('messages lastActive')
      .lean();

    return res.status(200).json({
      success: true,
      messages: session?.messages || [],
      authenticated: true,
      lastActive: session?.lastActive || null,
    });
  } catch (err) {
    console.error('[AI Controller - getQuestGuideHistory]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve conversation history',
    });
  }
};

/**
 * DELETE /api/ai/quest-guide/history
 * Clears the authenticated user's conversation history
 */
export const clearQuestGuideHistory = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(200).json({
        success: true,
        cleared: true,
        message: 'Guest session cleared in local state',
      });
    }

    await QuestAISession.deleteOne({ userId: req.user._id });

    return res.status(200).json({
      success: true,
      cleared: true,
      message: 'Conversation history cleared successfully',
    });
  } catch (err) {
    console.error('[AI Controller - clearQuestGuideHistory]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to clear conversation history',
    });
  }
};

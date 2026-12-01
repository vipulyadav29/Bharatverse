import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import historyRoutes from './routes/historyRoutes.js';
import QuizAttempt from './models/QuizAttempt.js';
import User from './models/User.js';
import UserProgress from './models/UserProgress.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/history', historyRoutes);

const PORT = 5055;
const API_BASE = `http://localhost:${PORT}/api`;

const request = async (path, method = 'GET', body = null, token = null) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
};

async function runVerification() {
  console.log('========================================================');
  console.log('  BHARATVERSE DYNAMIC QUIZ PERFORMANCE VERIFICATION   ');
  console.log('========================================================\n');

  await connectDB();
  const server = app.listen(PORT);
  console.log(`✓ Verification test server started on port ${PORT}\n`);

  try {
    const timestamp = Date.now();
    const emailA = `student_a_${timestamp}@bharatverse.test`;
    const emailB = `student_b_${timestamp}@bharatverse.test`;
    const password = 'StrongPassword@123';

    // -------------------------------------------------------------------------
    // STEP 1: Register and Authenticate Account A
    // -------------------------------------------------------------------------
    console.log('[STEP 1] Creating User Account A...');
    const regA = await request('/auth/register', 'POST', {
      fullName: 'Aarav Sharma (Student A)',
      email: emailA,
      password,
      confirmPassword: password,
      dateOfBirth: '2004-03-21',
      interest: 'Indian History',
      acceptedTerms: true,
    });
    if (regA.status !== 201) throw new Error(`Register A failed: ${JSON.stringify(regA.data)}`);

    const loginA = await request('/auth/login', 'POST', {
      email: emailA,
      password,
      userType: 'student',
    });
    if (loginA.status !== 200 || !loginA.data.token) throw new Error(`Login A failed: ${JSON.stringify(loginA.data)}`);
    const tokenA = loginA.data.token;
    console.log('✓ Account A authenticated with JWT token\n');

    // -------------------------------------------------------------------------
    // STEP 2: Verify Initial Empty Performance State for Account A
    // -------------------------------------------------------------------------
    console.log('[STEP 2] Fetching initial quiz performance for Account A...');
    const perfA0 = await request('/quiz/performance', 'GET', null, tokenA);
    if (perfA0.status !== 200 || !perfA0.data.success) {
      throw new Error(`Failed to fetch initial performance: ${JSON.stringify(perfA0.data)}`);
    }
    console.log('Initial Performance Data:', perfA0.data.data);
    if (
      perfA0.data.data.totalQuizzes !== 0 ||
      perfA0.data.data.totalQuestions !== 0 ||
      perfA0.data.data.accuracy !== 0 ||
      perfA0.data.data.lastAttemptDate !== null
    ) {
      throw new Error('Initial performance must be zero/null');
    }
    console.log('✓ Empty quiz history handled gracefully with zero values\n');

    // -------------------------------------------------------------------------
    // STEP 3: Fetch Questions and Submit Quiz Attempt 1 (80% score: 4/5 correct)
    // -------------------------------------------------------------------------
    console.log('[STEP 3] Fetching quiz questions to know exact correctOptionIndex...');
    const qRes = await request('/quiz/questions');
    if (!qRes.data.questions) throw new Error('Failed to get quiz questions');
    const questions = qRes.data.questions;
    console.log(`✓ Loaded ${questions.length} questions from database`);

    // Build answers: first 4 correct, last 1 incorrect
    const answersA1 = questions.map((q, idx) => {
      if (idx < 4) {
        return { questionIndex: idx, selectedOptionIndex: q.correctOptionIndex };
      } else {
        // Pick an incorrect option
        const wrongIdx = q.correctOptionIndex === 0 ? 1 : 0;
        return { questionIndex: idx, selectedOptionIndex: wrongIdx };
      }
    });

    console.log('Submitting Quiz Attempt 1 for Account A (4/5 Correct = 80%)...');
    const submitA1 = await request('/quiz/submit', 'POST', { answers: answersA1 }, tokenA);

    if (submitA1.status !== 200 || !submitA1.data.success) {
      throw new Error(`Submit A1 failed: ${JSON.stringify(submitA1.data)}`);
    }
    console.log(`✓ Attempt 1 Recorded: Score = ${submitA1.data.score} pts, Correct = ${submitA1.data.correctCount}/${submitA1.data.totalQuestions} (${submitA1.data.percentage}%)\n`);

    // Verify Account A performance after attempt 1
    const perfA1 = await request('/quiz/performance', 'GET', null, tokenA);
    const dataA1 = perfA1.data.data;
    console.log('[Account A Performance After Attempt 1]:', dataA1);
    if (
      dataA1.totalQuizzes !== 1 ||
      dataA1.totalQuestions !== 5 ||
      dataA1.totalCorrect !== 4 ||
      dataA1.totalIncorrect !== 1 ||
      dataA1.accuracy !== 80 ||
      dataA1.averageScore !== 80 ||
      dataA1.bestScore !== 80 ||
      dataA1.latestScore !== 80
    ) {
      throw new Error(`Data mismatch after Attempt 1: ${JSON.stringify(dataA1)}`);
    }
    console.log('✓ Dynamic metrics match expected values after Attempt 1\n');

    // -------------------------------------------------------------------------
    // STEP 4: Complete Quiz Attempt 2 for Account A (5/5 Correct = 100%)
    // -------------------------------------------------------------------------
    console.log('[STEP 4] Account A submits Quiz Attempt 2 (5/5 Correct = 100%)...');
    const answersA2 = questions.map((q, idx) => ({
      questionIndex: idx,
      selectedOptionIndex: q.correctOptionIndex,
    }));
    const submitA2 = await request('/quiz/submit', 'POST', { answers: answersA2 }, tokenA);

    if (submitA2.status !== 200) throw new Error(`Submit A2 failed: ${JSON.stringify(submitA2.data)}`);
    console.log(`✓ Attempt 2 Recorded: Score = ${submitA2.data.score} pts, Correct = ${submitA2.data.correctCount}/${submitA2.data.totalQuestions} (${submitA2.data.percentage}%)\n`);

    // Verify Account A cumulative performance
    const perfA2 = await request('/quiz/performance', 'GET', null, tokenA);
    const dataA2 = perfA2.data.data;
    console.log('[Account A Performance After Attempt 2]:', dataA2);
    // Total quizzes = 2, total questions = 10, total correct = 9, total incorrect = 1
    // Accuracy = 9/10 = 90%
    // Average score = (80 + 100) / 2 = 90%
    // Best score = 100%
    // Latest score = 100%
    if (
      dataA2.totalQuizzes !== 2 ||
      dataA2.totalQuestions !== 10 ||
      dataA2.totalCorrect !== 9 ||
      dataA2.totalIncorrect !== 1 ||
      dataA2.accuracy !== 90 ||
      dataA2.averageScore !== 90 ||
      dataA2.bestScore !== 100 ||
      dataA2.latestScore !== 100
    ) {
      throw new Error(`Cumulative calculations mismatch: ${JSON.stringify(dataA2)}`);
    }
    console.log('✓ Cumulative calculations (Total Quizzes: 2, Accuracy: 90%, Best: 100%) verified successfully!\n');

    // -------------------------------------------------------------------------
    // STEP 5: Register and Test Account B for Multi-User Isolation
    // -------------------------------------------------------------------------
    console.log('[STEP 5] Creating User Account B (Priya Patel) & verifying isolation...');
    const regB = await request('/auth/register', 'POST', {
      fullName: 'Priya Patel (Student B)',
      email: emailB,
      password,
      confirmPassword: password,
      dateOfBirth: '2005-08-10',
      interest: 'Indian Culture',
      acceptedTerms: true,
    });
    if (regB.status !== 201) throw new Error(`Register B failed: ${JSON.stringify(regB.data)}`);

    const loginB = await request('/auth/login', 'POST', {
      email: emailB,
      password,
      userType: 'student',
    });
    const tokenB = loginB.data.token;

    // Verify Account B starts with clean slate (unaffected by Account A)
    const perfB0 = await request('/quiz/performance', 'GET', null, tokenB);
    console.log('[Account B Initial Performance]:', perfB0.data.data);
    if (perfB0.data.data.totalQuizzes !== 0 || perfB0.data.data.accuracy !== 0) {
      throw new Error('Account B must have 0 quizzes despite Account A having taken 2 quizzes!');
    }
    console.log('✓ Account B has completely isolated data (0 quizzes, untouched by Account A)\n');

    // Account B takes 1 quiz: 3/5 correct (60%)
    console.log('[STEP 6] Account B submits 1 quiz (3/5 Correct = 60%)...');
    const answersB = questions.map((q, idx) => {
      if (idx < 3) {
        return { questionIndex: idx, selectedOptionIndex: q.correctOptionIndex };
      } else {
        const wrongIdx = q.correctOptionIndex === 0 ? 1 : 0;
        return { questionIndex: idx, selectedOptionIndex: wrongIdx };
      }
    });
    const submitB = await request('/quiz/submit', 'POST', { answers: answersB }, tokenB);

    const perfB1 = await request('/quiz/performance', 'GET', null, tokenB);
    const dataB1 = perfB1.data.data;
    console.log('[Account B Performance]:', dataB1);
    if (
      dataB1.totalQuizzes !== 1 ||
      dataB1.totalQuestions !== 5 ||
      dataB1.totalCorrect !== 3 ||
      dataB1.totalIncorrect !== 2 ||
      dataB1.accuracy !== 60
    ) {
      throw new Error(`Account B metrics mismatch: ${JSON.stringify(dataB1)}`);
    }
    console.log('✓ Account B metrics (Total: 1, Accuracy: 60%) verified independently\n');

    // -------------------------------------------------------------------------
    // STEP 7: Reset Account A's Quiz Performance
    // -------------------------------------------------------------------------
    console.log('[STEP 7] Testing Reset Progress for Account A (POST /api/quiz/reset)...');
    const resetA = await request('/quiz/reset', 'POST', {}, tokenA);
    if (resetA.status !== 200 || !resetA.data.success) {
      throw new Error(`Reset failed: ${JSON.stringify(resetA.data)}`);
    }
    console.log(`✓ Reset response: ${resetA.data.message} (Deleted attempts: ${resetA.data.deletedAttempts})`);

    // Verify Account A is reset
    const perfAReset = await request('/quiz/performance', 'GET', null, tokenA);
    const dataAReset = perfAReset.data.data;
    console.log('[Account A Performance After Reset]:', dataAReset);
    if (
      dataAReset.totalQuizzes !== 0 ||
      dataAReset.totalQuestions !== 0 ||
      dataAReset.totalCorrect !== 0 ||
      dataAReset.totalIncorrect !== 0 ||
      dataAReset.accuracy !== 0 ||
      dataAReset.lastAttemptDate !== null
    ) {
      throw new Error(`Account A data not reset: ${JSON.stringify(dataAReset)}`);
    }
    console.log('✓ Account A quiz performance successfully reset to 0\n');

    // -------------------------------------------------------------------------
    // STEP 8: Confirm Account B is UNTOUCHED by Account A's Reset
    // -------------------------------------------------------------------------
    console.log('[STEP 8] Confirming Account B remains completely untouched after Account A reset...');
    const perfBCheck = await request('/quiz/performance', 'GET', null, tokenB);
    const dataBCheck = perfBCheck.data.data;
    console.log('[Account B Performance After Account A Reset]:', dataBCheck);
    if (
      dataBCheck.totalQuizzes !== 1 ||
      dataBCheck.totalQuestions !== 5 ||
      dataBCheck.totalCorrect !== 3 ||
      dataBCheck.accuracy !== 60
    ) {
      throw new Error(`Account B was improperly affected by Account A reset! Data: ${JSON.stringify(dataBCheck)}`);
    }
    console.log('✓ Account B preserved 100% of its quiz data! Zero cross-account contamination verified.\n');

    console.log('========================================================');
    console.log('  ALL VERIFICATION TESTS PASSED SUCCESSFULLY! (8/8)     ');
    console.log('========================================================');
  } catch (error) {
    console.error('❌ Verification Test Failed:', error);
    process.exit(1);
  } finally {
    server.close();
    await mongoose.disconnect();
  }
}

runVerification();

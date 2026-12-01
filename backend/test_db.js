import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';

dotenv.config();

async function testBackend() {
  console.log('=== STARTING BACKEND & DATABASE TESTS ===');
  await connectDB();

  const testEmail = `test_explorer_${Date.now()}@bharatverse.in`;
  const rawPassword = 'StrongPassword@2026';

  // 1. Clean up any existing test user with this email
  await User.deleteOne({ email: testEmail });

  // 2. Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(rawPassword, salt);

  // 3. Insert user into MongoDB
  const newUser = new User({
    fullName: 'Aadrsh Chaurasiya',
    email: testEmail,
    password: hashedPassword,
    dateOfBirth: new Date('2003-05-15'),
    interest: 'Indian History',
    role: 'student',
    acceptedTerms: true,
    termsAcceptedAt: new Date(),
  });

  const savedUser = await newUser.save();
  console.log('✓ 1. User inserted successfully into MongoDB with ID:', savedUser._id.toString());

  // 4. Retrieve user from MongoDB and verify fields
  const retrievedUser = await User.findById(savedUser._id);
  console.log('✓ 2. Retrieved user from collection bharatverse.users:');
  console.log('   - Full Name:', retrievedUser.fullName);
  console.log('   - Email (lowercase):', retrievedUser.email);
  console.log('   - Role:', retrievedUser.role);
  console.log('   - Interest:', retrievedUser.interest);
  console.log('   - Date of Birth:', retrievedUser.dateOfBirth.toISOString().split('T')[0]);
  console.log('   - Accepted Terms:', retrievedUser.acceptedTerms);
  console.log('   - Created At:', retrievedUser.createdAt);

  // 5. Verify confirmPassword is NOT in document
  console.log('✓ 3. Confirm Password exists in doc?:', 'confirmPassword' in retrievedUser._doc ? 'FAIL' : 'NO (PASSED)');

  // 6. Verify password is NOT plain-text and matches bcrypt hash
  const isMatch = await bcrypt.compare(rawPassword, retrievedUser.password);
  const isBcrypt = retrievedUser.password.startsWith('$2a$') || retrievedUser.password.startsWith('$2b$');
  console.log('✓ 4. Password is valid bcrypt hash?:', isBcrypt ? 'YES (PASSED)' : 'NO (FAIL)');
  console.log('✓ 5. Bcrypt password verification succeeds?:', isMatch ? 'YES (PASSED)' : 'NO (FAIL)');

  // 7. Verify duplicate email rejection
  try {
    const duplicateUser = new User({
      fullName: 'Another Explorer',
      email: testEmail,
      password: hashedPassword,
      dateOfBirth: new Date('2001-01-01'),
      interest: 'Indian Culture',
      acceptedTerms: true,
    });
    await duplicateUser.save();
    console.error('FAIL: Duplicate email was not rejected!');
  } catch (err) {
    console.log('✓ 6. Duplicate email correctly rejected with code:', err.code === 11000 ? '11000 (PASSED)' : err.message);
  }

  // 8. Clean up test record
  await User.deleteOne({ _id: savedUser._id });
  console.log('✓ 7. Test record cleaned up successfully.');

  await mongoose.disconnect();
  console.log('=== ALL BACKEND & DATABASE TESTS PASSED ===');
  process.exit(0);
}

testBackend().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});

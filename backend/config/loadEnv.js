import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly resolve and load backend/.env regardless of process working directory
const backendEnvPath = path.resolve(__dirname, '../.env');
dotenv.config({ path: backendEnvPath });

// Also load from current working directory as fallback
dotenv.config();

export default process.env;

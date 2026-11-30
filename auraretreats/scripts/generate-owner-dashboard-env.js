const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '../.env');
const outputPath = path.resolve(__dirname, '../owner-bookings-env.js');

if (!fs.existsSync(envPath)) {
  console.error('.env file not found at', envPath);
  process.exit(1);
}

const envText = fs.readFileSync(envPath, 'utf8');
const env = envText.split(/\r?\n/).reduce((acc, line) => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) return acc;
  const [key, ...rest] = trimmed.split('=');
  if (!key) return acc;
  acc[key] = rest.join('=');
  return acc;
}, {});

const supabaseUrl = env.EXPO_PUBLIC_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = env.EXPO_PUBLIC_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase environment variables not found in .env');
  process.exit(1);
}

const output = `window.OWNER_BOOKINGS_ENV = {
  SUPABASE_URL: ${JSON.stringify(supabaseUrl)},
  SUPABASE_ANON_KEY: ${JSON.stringify(supabaseAnonKey)},
};\n`;

fs.writeFileSync(outputPath, output, 'utf8');
console.log('Generated owner-bookings-env.js from .env');

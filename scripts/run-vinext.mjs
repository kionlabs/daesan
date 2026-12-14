import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const command = process.argv[2];
if (command !== 'build' && command !== 'deploy') {
  console.error('Usage: node scripts/run-vinext.mjs <build|deploy>');
  process.exit(1);
}

const explicitEnvFile = process.env.DAESAN_ENV_FILE;
const envFile = resolve(explicitEnvFile || '.env.local');

if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
} else if (explicitEnvFile) {
  console.error('DAESAN_ENV_FILE points to a file that does not exist.');
  process.exit(1);
}

const required = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  ...(command === 'deploy' ? ['TEAM_COMPARE_SECRET'] : []),
];
const missing = required.filter((key) => !process.env[key]?.trim());

if (missing.length > 0) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  console.error('Configure them in .env.local, DAESAN_ENV_FILE, or the CI build environment.');
  process.exit(1);
}

let supabaseUrl;
try {
  supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL);
} catch {
  console.error('NEXT_PUBLIC_SUPABASE_URL is not a valid URL.');
  process.exit(1);
}

if (
  supabaseUrl.protocol !== 'https:' ||
  !supabaseUrl.hostname.endsWith('.supabase.co') ||
  supabaseUrl.hostname === 'placeholder.supabase.co'
) {
  console.error('NEXT_PUBLIC_SUPABASE_URL must be a real HTTPS Supabase project URL.');
  process.exit(1);
}

const cliPath = command === 'build'
  ? resolve('node_modules/vite/bin/vite.js')
  : resolve('node_modules/@vinext/cloudflare/dist/cli.js');
const args = command === 'build' ? ['build'] : ['deploy'];

console.log(`Validated ${required.length} required environment variables for vinext ${command}.`);
const result = spawnSync(process.execPath, [cliPath, ...args], {
  stdio: 'inherit',
  env: process.env,
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);

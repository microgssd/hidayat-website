// Usage: npm run make-admin you@example.com   (create the account on the site or in the app first)
// Works on .data/ or, when SUPABASE_URL and SUPABASE_SECRET_KEY are set in .env.local, on Supabase.
import { store } from '../lib/store'; import type { User } from '../lib/auth';
async function main() {
  const email = (process.argv[2] ?? '').trim().toLowerCase(); const id = email ? await store().get<string>('emails', email) : null;
  if (!id) { console.error(`No account for "${email}". Create it first, then run this again.`); process.exit(1); }
  await store().update<User>('users', id, (u) => u && { ...u, admin: true }); console.log(`${email} is now an admin.`);
}
main().catch((e) => { console.error(e.message); process.exit(1); });

import fs from 'node:fs'; import path from 'node:path';
// Usage: npm run make-admin you@example.com   (create the account on the site first)
const email = (process.argv[2] ?? '').trim().toLowerCase(); const dir = process.env.HIDAYAT_DATA_DIR || path.join(process.cwd(), '.data');
const read = (f: string) => { try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch { return {}; } };
const id = read('emails.json')[email]; const users = read('users.json');
if (!id || !users[id]) { console.error(`No account for "${email}". Create it on the site first, then run this again.`); process.exit(1); }
users[id].admin = true; fs.writeFileSync(path.join(dir, 'users.json'), JSON.stringify(users)); console.log(`${email} is now an admin.`);

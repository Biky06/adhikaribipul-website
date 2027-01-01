// Builds the GitHub Pages bundle. GitHub Pages has no server, so the API routes,
// the admin CMS and the auth middleware are moved aside for the export and put
// back afterwards — a normal `next build` still produces the full app.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const relocated = [
  ['app/api', 'app/_api'],
  ['app/admin', 'app/_admin'],
  ['middleware.ts', 'middleware.ts.bak'],
];

const relocate = (from, to) => {
  const source = path.join(root, from);
  const target = path.join(root, to);
  if (fs.existsSync(source)) fs.renameSync(source, target);
};

// `force-dynamic` needs a server, so the export build swaps it for `force-static`.
// The original file contents are restored in the `finally` block below.
const DYNAMIC_FROM = "export const dynamic = 'force-dynamic';";
const loosened = ['app/layout.tsx', 'app/sitemap.ts'].map((relative) => ({
  file: path.join(root, relative),
  original: null,
}));

const loosen = ({ file }) => {
  if (!fs.existsSync(file)) return;
  const original = fs.readFileSync(file, 'utf8');
  if (!original.includes(DYNAMIC_FROM)) return;
  fs.writeFileSync(file, original.replace(DYNAMIC_FROM, "export const dynamic = 'force-static';"));
  return original;
};

let built = false;
try {
  for (const [from, to] of relocated) relocate(from, to);
  for (const entry of loosened) entry.original = loosen(entry);

  // Stale dev route types still point at the relocated admin/API routes, which
  // would fail the export's type check.
  fs.rmSync(path.join(root, '.next/dev'), { recursive: true, force: true });
  fs.rmSync(path.join(root, 'out'), { recursive: true, force: true });

  execSync('npx next build', {
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: 'true',
      NEXT_PUBLIC_STATIC_EXPORT: 'true',
    },
  });
  built = true;
} finally {
  for (const [from, to] of relocated) relocate(to, from);
  for (const entry of loosened) {
    if (entry.original) fs.writeFileSync(entry.file, entry.original);
  }
}

if (!built) process.exit(1);

// GitHub Pages runs Jekyll by default, which ignores files starting with "_".
const outDir = path.join(root, 'out');
fs.writeFileSync(path.join(outDir, '.nojekyll'), '');

console.log(`\nStatic export ready → ${outDir}`);

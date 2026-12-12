// One-command deployment: builds the site and pushes dist/ to the
// production branch, which aaPanel auto-deploys via webhook.
// Usage: npm run deploy
import { execSync } from 'node:child_process';
import { existsSync, rmSync, cpSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WT = '../pfdeploy';
const run = (cmd, cwd) => {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: 'inherit', cwd });
};

// 1. build fresh
run('npm run build');

// 2. clean any stale worktree
try {
  if (existsSync(WT)) rmSync(WT, { recursive: true, force: true });
  execSync('git worktree prune', { stdio: 'ignore' });
} catch {}

// 3. check out production branch in a side worktree
run(`git worktree add ${WT} production`);

// 4. wipe its contents (except .git) and copy the fresh build in
for (const entry of readdirSync(WT)) {
  if (entry !== '.git') rmSync(join(WT, entry), { recursive: true, force: true });
}
cpSync('dist', WT, { recursive: true });
writeFileSync(join(WT, '.gitignore'), 'dist/\nnode_modules/\n');

// 5. commit + push only if anything changed
run('git add -A', WT);
try {
  execSync('git diff --cached --quiet', { cwd: WT });
  console.log('No changes — already up to date.');
} catch {
  run('git -c user.name="Devin" -c user.email="158243242+devin-ai-integration[bot]@users.noreply.github.com" commit -m "Production build"', WT);
  run('git push origin production', WT);
  console.log('\nDeployed — aaPanel webhook will take it live within ~1 minute.');
  console.log('Remember: Cloudflare → Caching → Purge Everything if pages look stale.');
}

// 6. clean up
try {
  rmSync(WT, { recursive: true, force: true });
  execSync('git worktree prune', { stdio: 'ignore' });
} catch {}

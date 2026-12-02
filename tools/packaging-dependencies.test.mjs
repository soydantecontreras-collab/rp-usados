import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { mkdir, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const themeRequire = createRequire(resolve(root, 'theme/rp-usados/package.json'));
const archiveRequire = createRequire(themeRequire.resolve('archiver'));
const utilityRequire = createRequire(archiveRequire.resolve('archiver-utils'));
const glob = utilityRequire('glob');
const globRequire = createRequire(utilityRequire.resolve('glob'));
const { Minimatch } = globRequire('minimatch');
const utilities = archiveRequire('archiver-utils');
const base = resolve(root, 'tools/.preview');
async function fixture(run) {
  await mkdir(base, { recursive: true });
  const cwd = await mkdtemp(resolve(base, 'packaging-contract-'));
  try {
    for (const name of ['a/main.php', 'a/read me.txt', 'a/UPPER.PHP', 'b/photo.png', 'b/nested/view.php', '.hidden.php', 'área/modelo.php']) {
      const file = resolve(cwd, name);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, 'SYNTHETIC PACKAGING TEST');
    }
    await run(cwd);
  } finally {
    assert(relative(base, cwd).startsWith('packaging-contract-'));
    await rm(cwd, { recursive: true, force: true });
  }
}

test('Archiver utility retains CommonJS synchronous expansion and mapping contracts', async () => fixture(async cwd => {
  assert.equal(typeof themeRequire('archiver'), 'function');
  assert.equal(typeof glob.sync, 'function');
  const options = { cwd, nodir: true, nocase: false, posix: true };
  assert.deepEqual(glob.sync('**/*.php', options).sort(), ['a/main.php', 'b/nested/view.php', 'área/modelo.php']);
  assert.deepEqual(utilities.file.expand(options, ['**/*.php', '!b/**']).sort(), ['a/main.php', 'área/modelo.php']);
  assert.deepEqual(utilities.file.expand({ ...options, dot: true, ignore: 'b/**' }, '**/*.php').sort(), ['.hidden.php', 'a/main.php', 'área/modelo.php']);
  assert.deepEqual(utilities.file.expand({ ...options, nocase: true }, 'a/*.php').sort(), ['a/UPPER.PHP', 'a/main.php']);
  assert.deepEqual(utilities.file.expandMapping('a/*.php', 'target', options), [{ src: [resolve(cwd, 'a/main.php').replaceAll('\\', '/')], dest: 'target/a/main.php' }]);
}));

test('glob cancellation stops further filesystem reads after rejection', async () => fixture(async cwd => {
  const controller = new AbortController(), reason = new Error('EXPECTED TEST CANCELLATION');
  let reads = 0;
  const counted = { ...fs, readdir(...args) {
    reads++;
    if (reads === 1) controller.abort(reason);
    return fs.readdir(...args);
  } };
  await assert.rejects(glob.glob('**', { cwd, signal: controller.signal, fs: counted }), error => error === reason);
  assert(reads > 0, 'The test traversed a real directory before cancellation');
  const atRejection = reads;
  await new Promise(done => setTimeout(done, 50));
  assert.equal(reads, atRejection, 'No background directory traversal after cancellation');
}));

test('minimatch bounds optimization expansion while preserving ordinary matches', () => {
  const pattern = Array(30).fill('**/../a/b').join('/');
  // Patched minimatch rejects excessive expansion instead of silently truncating.
  assert.throws(() => new Minimatch(pattern, { optimizationLevel: 2, braceExpandMax: 64 }), { name: 'RangeError', message: /too many patterns/ });
  const ordinary = new Minimatch('**/../a/b/**/../c/d', { optimizationLevel: 2 });
  assert.equal(ordinary.set.length, 4);
  assert(ordinary.match('../a/b/../c/d'));
  assert(ordinary.match('x/a/b/y/c/d'));
  assert(new Minimatch('**/*.php').match('área/modelo.php'));
  assert(!new Minimatch('**/*.php').match('a/read me.txt'));
});

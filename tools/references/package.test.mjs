import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { assemble, verify } from './package.mjs';

const revision = 'a'.repeat(40);
const read = path => readFileSync(new URL('../../' + path, import.meta.url));
const files = assemble(revision, read);
const manifest = JSON.parse(files['manifest.json']);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('preserves all twelve sources in the published group order', () => {
  assert.deepEqual(manifest.bundles.map(b => b.documents.map(d => d.id)), [
    ['VRK-000','VRK-001','PRI-001','PRI-002','PRI-003','PRI-004','PRI-005','GOV-003'],
    ['GOV-001'], ['ROL-001','ROL-002','ROL-003'],
  ]);
  for (const bundle of manifest.bundles) {
    assert.equal(hash(files[bundle.name]), bundle.sha256);
    const blocks = files[bundle.name].toString().trimEnd().split(/\n\n\n(?=SOURCE https:)/);
    assert.equal(blocks.length, bundle.documents.length);
    bundle.documents.forEach(({ path, sourceSha256 }, i) => {
      assert.equal(sourceSha256, hash(read(path)));
      assert.equal(blocks[i], 'SOURCE https://github.com/zerogravit1/verksted/blob/' +
        revision + '/' + path + '\n\n' + read(path).toString().replaceAll('\r\n','\n').trimEnd());
    });
  }
});

test('same inputs reproduce every byte', () => assert.deepEqual(assemble(revision, read), files));

for (const [name, change, reason] of [
  ['wrong ID', s => s.replace('VRK-000','PRI-001'), /identity/],
  ['missing version', s => s.replace('version:', 'other:'), /version/],
  ['duplicate status', s => s.replace('status:', 'status: draft\nstatus:'), /status/],
  ['unbundled reference', s => s + '[missing](docs/new.md)', /unpackaged/],
  ['missing document', () => { throw Error('missing'); }, /missing/],
]) {
  test('rejects ' + name, () => assert.throws(() => assemble(revision, path =>
    path === 'README.md' ? Buffer.from(change(read(path).toString())) : read(path)), reason));
}

test('detects revision drift, edited files, missing and extra files', t => {
  const dir = mkdtempSync(join(tmpdir(), 'references-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [name, bytes] of Object.entries(files)) writeFileSync(join(dir, name), bytes);
  verify(dir, files);
  assert.throws(() => verify(dir, assemble('b'.repeat(40), read)), /changed/);
  const extra = join(dir, 'old.txt');
  writeFileSync(extra, 'extra');
  assert.throws(() => verify(dir, files), /count/);
  rmSync(extra);
  for (const name of Object.keys(files)) {
    const path = join(dir, name);
    writeFileSync(path, 'edited');
    assert.throws(() => verify(dir, files), /changed/);
    rmSync(path);
    assert.throws(() => verify(dir, files), /count/);
    writeFileSync(path, files[name]);
  }
});

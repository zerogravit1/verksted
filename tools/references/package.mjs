import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const groups = {
  '01-foundations-and-governance.txt': {
    'README.md': 'VRK-000',
    'docs/NORTH_STAR.md': 'VRK-001',
    'docs/principles/knowledge.md': 'PRI-001',
    'docs/principles/authority.md': 'PRI-002',
    'docs/principles/evidence.md': 'PRI-003',
    'docs/principles/traceability.md': 'PRI-004',
    'docs/principles/adaptability.md': 'PRI-005',
    'docs/governance/governance.md': 'GOV-003',
  },
  '02-lifecycle.txt': { 'docs/governance/SDLC.md': 'GOV-001' },
  '03-participant-charters.txt': {
    'docs/roles/counterweight.md': 'ROL-001',
    'docs/roles/byggmester.md': 'ROL-002',
    'docs/roles/gransker.md': 'ROL-003',
  },
};
const paths = new Set(Object.values(groups).flatMap(Object.keys));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const repository = 'https://github.com/zerogravit1/verksted';

function metadata(path, id, text) {
  const header = /^---\n([\s\S]+?)\n---\n/.exec(text);
  if (!header || !text.slice(header[0].length).trim()) throw Error('Missing header or body in ' + path);
  function field(key, pattern) {
    const lines = header[1].split('\n').filter(line => line.startsWith(key + ':'));
    const value = lines[0]?.slice(key.length + 1).trim();
    if (lines.length !== 1 || !pattern.test(value)) throw Error(path + ' invalid ' + key);
    return value;
  }
  if (field('document_id', /^\w+-\d+$/) !== id) throw Error('Unexpected identity in ' + path);
  return {
    id, version: field('version', /^\d+\.\d+\.\d+$/),
    status: field('status', /^[\w-]+$/),
    approvedAt: field('approved_at', /^(null|\d{4}-\d{2}-\d{2})$/).replace(/^null$/, '') || null,
  };
}

export function assemble(revision, read) {
  if (!/^[a-f0-9]{40}$/.test(revision)) throw Error('Expected full Git revision');
  const files = {};
  const manifest = { format: 1, repository, revision, bundles: [] };
  for (const [name, sources] of Object.entries(groups)) {
    const documents = [];
    const blocks = Object.entries(sources).map(([path, id]) => {
      const raw = read(path);
      const text = new TextDecoder('utf-8', { fatal: true }).decode(raw).replaceAll('\r\n', '\n');
      for (const [, link] of text.matchAll(/\]\(([^\s)#]+\.md)(?:#[^)]*)?\)/g)) {
        if (!link.includes('://') && !paths.has(posix.join(posix.dirname(path), link))) {
          throw Error(path + ' references unpackaged document ' + link);
        }
      }
      const url = repository + '/blob/' + revision + '/' + path;
      documents.push({ path, url, ...metadata(path, id, text), sourceSha256: sha256(raw) });
      return 'SOURCE ' + url + '\n\n' + text.replace(/\n+$/, '');
    });
    files[name] = Buffer.from(blocks.join('\n\n\n') + '\n');
    manifest.bundles.push({ name, sha256: sha256(files[name]), documents });
  }
  files['manifest.json'] = Buffer.from(JSON.stringify(manifest, null, 2) + '\n');
  return files;
}

export function verify(directory, files) {
  const entries = readdirSync(directory, { withFileTypes: true });
  if (entries.length !== Object.keys(files).length) throw Error('Unexpected file count');
  for (const entry of entries) {
    if (!entry.isFile() || !Object.hasOwn(files, entry.name) ||
        !files[entry.name].equals(readFileSync(join(directory, entry.name)))) {
      throw Error('Unexpected or changed file ' + entry.name);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, directory, ...extra] = process.argv.slice(2);
  if (!['build', 'verify'].includes(command) || !directory || extra.length) {
    throw Error('Usage: node tools/references/package.mjs build|verify DIRECTORY');
  }
  const cwd = dirname(fileURLToPath(import.meta.url));
  const git = (...args) => execFileSync('git', args, { cwd });
  // Reading committed blobs avoids local edits and checkout newline conversions.
  const revision = git('rev-parse', 'HEAD').toString().trim();
  const files = assemble(revision, path => git('show', revision + ':' + path));
  if (command === 'build') {
    mkdirSync(directory);
    for (const [name, bytes] of Object.entries(files)) writeFileSync(join(directory, name), bytes, { flag: 'wx' });
  }
  verify(directory, files);
  console.log('Verified 12 documents in 3 bundles against ' + revision);
}

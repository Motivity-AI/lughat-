import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ID_PATTERN = /^LGT-\d{4}-[A-F0-9]{16}$/;
const LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1']);
const REGISTRY_PATH = fileURLToPath(new URL('../certificates/registry.json', import.meta.url));

export function applyCertificateAction(registry, input, actor, now = new Date().toISOString()) {
  if (!registry || typeof registry !== 'object' || !Array.isArray(registry.certificates)) {
    throw new Error('Certificate registry is malformed.');
  }
  const id = String(input.id || '').trim().toUpperCase();
  if (!ID_PATTERN.test(id)) throw new Error('Certificate ID format is invalid.');
  const action = String(input.action || '');
  const existingIndex = registry.certificates.findIndex(item => item && item.id === id);

  if (action === 'register') {
    if (existingIndex !== -1) throw new Error('Certificate ID already exists in the registry.');
    const level = String(input.level || '').toUpperCase();
    if (!LEVELS.has(level)) throw new Error('A valid CEFR level (A1–C1) is required.');
    const date = String(input.date || '');
    const parsedDate = new Date(date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
      throw new Error('Issue date must be a real calendar date in YYYY-MM-DD format.');
    }
    const lessons = Number(input.lessons);
    if (!Number.isInteger(lessons) || lessons < 1 || lessons > 200) throw new Error('Lesson count must be an integer from 1 to 200.');
    const name = String(input.name || '').trim();
    if (name.length > 80 || /[\u0000-\u001f\u007f]/.test(name)) throw new Error('Learner name is too long or contains control characters.');
    registry.certificates.push({
      id, status: 'valid', level, date, lessons,
      ...(name ? { name } : {}),
      registeredAt: now, registeredBy: String(actor || 'unknown')
    });
  } else if (action === 'revoke') {
    if (existingIndex === -1) throw new Error('Certificate ID was not found.');
    const record = registry.certificates[existingIndex];
    if (record.status !== 'valid') throw new Error('Only a currently valid certificate can be revoked.');
    record.status = 'revoked';
    record.revokedAt = now;
    record.revokedBy = String(actor || 'unknown');
  } else {
    throw new Error('Action must be register or revoke.');
  }
  registry.updatedAt = now;
  return registry;
}

function main() {
  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  const input = {
    action: process.env.CERT_ACTION,
    id: process.env.CERTIFICATE_ID,
    level: process.env.CERTIFICATE_LEVEL,
    date: process.env.CERTIFICATE_DATE,
    lessons: process.env.CERTIFICATE_LESSONS,
    name: process.env.CERTIFICATE_NAME
  };
  const next = applyCertificateAction(registry, input, process.env.GITHUB_ACTOR);
  const temporary = path.join(path.dirname(REGISTRY_PATH), '.registry.next.json');
  fs.writeFileSync(temporary, JSON.stringify(next, null, 2) + '\n', { flag: 'w' });
  fs.renameSync(temporary, REGISTRY_PATH);
  process.stdout.write(input.action === 'register'
    ? 'Certificate registered in the public issuer registry.\n'
    : 'Certificate marked as revoked in the public issuer registry.\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

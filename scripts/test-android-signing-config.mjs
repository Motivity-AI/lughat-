import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const temp = await mkdtemp(path.join(os.tmpdir(), 'lughat-android-signing-'));
const script = fileURLToPath(new URL('./configure-android-signing.mjs', import.meta.url));
const gradlePath = path.join(temp, 'android/app/build.gradle');
const fixture = [
  "plugins { id 'com.android.application' }",
  'android {',
  "  namespace 'com.motivity.lughatglobal'",
  '  compileSdk 36',
  '  defaultConfig {',
  "    applicationId 'com.motivity.lughatglobal'",
  '    minSdk 26',
  '    targetSdk 36',
  '    versionCode 1',
  "    versionName '1.0'",
  '  }',
  '  buildTypes {',
  '    release {',
  '      minifyEnabled false',
  '    }',
  '  }',
  '}',
  'repositories { google(); mavenCentral() }',
  'dependencies { }'
].join('\n');

const env = {
  ...process.env,
  ANDROID_KEYSTORE_PATH: '/tmp/test-upload-key.jks',
  ANDROID_KEYSTORE_PASSWORD: 'test-store-password',
  ANDROID_KEY_ALIAS: 'test-upload',
  ANDROID_KEY_PASSWORD: 'test-key-password',
  ANDROID_VERSION_NAME: '1.0.0',
  ANDROID_VERSION_CODE: '17'
};

try {
  await mkdir(path.dirname(gradlePath), { recursive: true });
  await writeFile(gradlePath, fixture);
  const first = spawnSync(process.execPath, [script], { cwd: temp, env, encoding: 'utf8' });
  assert.equal(first.status, 0, first.stderr || first.stdout);
  let result = await readFile(gradlePath, 'utf8');
  assert.ok(result.indexOf('signingConfigs {') < result.indexOf('buildTypes {'), 'signingConfigs must be inside android and precede buildTypes');
  assert.match(result, /release\s*\{\s*signingConfig signingConfigs\.release/);
  assert.match(result, /versionCode 17/);
  assert.match(result, /versionName '1\.0\.0'/);
  assert.equal((result.match(/LUGHAT_RELEASE_SIGNING/g) || []).length, 1);

  const second = spawnSync(process.execPath, [script], {
    cwd: temp,
    env: { ...env, ANDROID_VERSION_NAME: '1.0.1', ANDROID_VERSION_CODE: '18' },
    encoding: 'utf8'
  });
  assert.equal(second.status, 0, second.stderr || second.stdout);
  result = await readFile(gradlePath, 'utf8');
  assert.equal((result.match(/signingConfigs \{/g) || []).length, 1, 're-running must not duplicate signing config');
  assert.match(result, /versionCode 18/);
  assert.match(result, /versionName '1\.0\.1'/);
  assert.ok(!result.includes('test-store-password'), 'secrets must be read from environment, not written into Gradle source');
  console.log('PASS — Android signing config placement, release versioning, and idempotent updates.');
} finally {
  await rm(temp, { recursive: true, force: true });
}

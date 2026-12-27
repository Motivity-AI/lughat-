import { readFile, writeFile } from 'node:fs/promises';

const file = 'android/app/build.gradle';
const required = ['ANDROID_KEYSTORE_PATH', 'ANDROID_KEYSTORE_PASSWORD', 'ANDROID_KEY_ALIAS', 'ANDROID_KEY_PASSWORD', 'ANDROID_VERSION_NAME', 'ANDROID_VERSION_CODE'];
for (const name of required) {
  if (!process.env[name]) throw new Error('Missing required Android release environment variable: ' + name);
}
if (!/^\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.-]+)?$/.test(process.env.ANDROID_VERSION_NAME)) {
  throw new Error('ANDROID_VERSION_NAME must be a semantic version such as 1.0.0.');
}
const versionCode = Number(process.env.ANDROID_VERSION_CODE);
if (!Number.isSafeInteger(versionCode) || versionCode < 1) throw new Error('ANDROID_VERSION_CODE must be a positive integer.');

let gradle = await readFile(file, 'utf8');
const marker = '// LUGHAT_RELEASE_SIGNING';
if (!gradle.includes(marker)) {
  const androidStart = gradle.indexOf('android {');
  if (androidStart < 0) throw new Error('Could not locate the Android Gradle configuration block.');
  const buildTypesStart = gradle.indexOf('buildTypes {', androidStart);
  if (buildTypesStart < 0) throw new Error('Could not locate Android release buildTypes.');
  const signing = [
    marker,
    'signingConfigs {',
    '  release {',
    "    storeFile file(System.getenv('ANDROID_KEYSTORE_PATH'))",
    "    storePassword System.getenv('ANDROID_KEYSTORE_PASSWORD')",
    "    keyAlias System.getenv('ANDROID_KEY_ALIAS')",
    "    keyPassword System.getenv('ANDROID_KEY_PASSWORD')",
    '  }',
    '}'
  ].join('\n');
  gradle = gradle.slice(0, buildTypesStart) + signing + '\n    ' + gradle.slice(buildTypesStart);
}
const androidStart = gradle.indexOf('android {');
const buildTypesStart = gradle.indexOf('buildTypes {', androidStart);
const releaseStart = gradle.indexOf('release {', buildTypesStart);
if (releaseStart < 0) throw new Error('Could not locate the release build type.');
const releaseBody = releaseStart + 'release {'.length;
if (!gradle.slice(releaseBody, releaseBody + 180).includes('signingConfig signingConfigs.release')) {
  gradle = gradle.slice(0, releaseBody) + '\n      signingConfig signingConfigs.release' + gradle.slice(releaseBody);
}
if (!/versionCode\s+\d+/.test(gradle) || !/versionName\s+['"][^'"]+['"]/.test(gradle)) {
  throw new Error('Could not locate versionCode and versionName in defaultConfig.');
}
gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode ' + versionCode);
gradle = gradle.replace(/versionName\s+['"][^'"]+['"]/, "versionName '" + process.env.ANDROID_VERSION_NAME + "'");
await writeFile(file, gradle);
console.log('Configured signed Android release ' + process.env.ANDROID_VERSION_NAME + ' (versionCode ' + versionCode + ') using environment-only credentials.');

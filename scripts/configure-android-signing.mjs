import { readFile, writeFile } from 'node:fs/promises';

const file = 'android/app/build.gradle';
const required = ['ANDROID_KEYSTORE_PATH', 'ANDROID_KEYSTORE_PASSWORD', 'ANDROID_KEY_ALIAS', 'ANDROID_KEY_PASSWORD'];
for (const name of required) {
  if (!process.env[name]) throw new Error('Missing required Android signing environment variable: ' + name);
}

let gradle = await readFile(file, 'utf8');
const marker = '// LUGHAT_RELEASE_SIGNING';
if (gradle.includes(marker)) {
  console.log('Android release signing is already configured.');
  process.exit(0);
}

const close = gradle.lastIndexOf('}');
if (close < 0) throw new Error('Could not locate the Android Gradle configuration block.');

const signing = `
  ${marker}
  signingConfigs {
    release {
      storeFile file(System.getenv('ANDROID_KEYSTORE_PATH'))
      storePassword System.getenv('ANDROID_KEYSTORE_PASSWORD')
      keyAlias System.getenv('ANDROID_KEY_ALIAS')
      keyPassword System.getenv('ANDROID_KEY_PASSWORD')
    }
  }
  buildTypes {
    release {
      signingConfig signingConfigs.release
    }
  }
`;

gradle = gradle.slice(0, close) + signing + gradle.slice(close);
await writeFile(file, gradle);
console.log('Configured Android release signing from environment variables; no credentials were written to source files.');

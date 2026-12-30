# LUGHAT GLOBAL — Android upload signing setup

This guide creates a **new upload keystore** for the Android package
`com.motivity.lughatglobal`. Run the commands on your own trusted computer.
Never commit, email, or paste the keystore or its passwords into chat.

## 1. Create the keystore

Install a trusted JDK (Java 21 or later) and open PowerShell, Terminal, or a shell
in a private folder that is backed up securely. Run:

```sh
keytool -genkeypair -v -keystore lughat-upload-key.jks -alias lughat-upload -keyalg RSA -keysize 4096 -validity 10000
```

When prompted, create a strong keystore password and key password. Keep both
private. Record the alias exactly as `lughat-upload`. Complete the certificate
identity prompts with accurate information. Do not put passwords on the command
line; let keytool prompt for them.

Verify the keystore locally:

```sh
keytool -list -v -keystore lughat-upload-key.jks -alias lughat-upload
```

## 2. Encode the keystore as one Base64 line

Choose only the command for your operating system:

**Windows PowerShell**
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("$PWD/lughat-upload-key.jks")) | Set-Clipboard
```

**macOS**
```sh
base64 -i lughat-upload-key.jks | pbcopy
```

**Linux**
```sh
base64 -w 0 lughat-upload-key.jks
```

The Base64 text is still a private credential. Do not send it to anyone or commit
it to the repository. On Linux, copy the complete one-line output directly into
GitHub's secret value field.

## 3. Add four GitHub Actions repository secrets

Open:
https://github.com/Motivity-AI/lughat-/settings/secrets/actions

Select **New repository secret** and add these names exactly:

| Secret name | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | The complete Base64 value from step 2 |
| `ANDROID_KEYSTORE_PASSWORD` | The keystore password from step 1 |
| `ANDROID_KEY_ALIAS` | `lughat-upload` |
| `ANDROID_KEY_PASSWORD` | The key password from step 1 |

Add each separately under **Repository secrets**, not Variables. Never paste
secret values into an issue, pull request, workflow input, or chat.

## 4. Build the signed Android App Bundle

After all four secrets are saved, open:
https://github.com/Motivity-AI/lughat-/actions/workflows/android-signed-release.yml

Choose **Run workflow**. Use:
- Release version: `1.0.0` for the first store candidate, unless the release
  metadata has since been updated.
- Release code: the next unused positive integer confirmed in Google Play
  Console. Do not guess or reuse a version code already uploaded.

Start the workflow. A successful run creates an artifact named
`lughat-global-android-1.0.0` containing `app-release.aab`. Download that
artifact and keep a secure backup of the original keystore and both passwords.

## Important

- The keystore is not the app itself. It signs future Android releases.
- Losing the upload key can block updates unless Google Play App Signing and
  its upload-key reset process are available for the app.
- A successful GitHub build does not mean Google Play has approved or published
  the app. Complete Play Console testing, Data safety, store assets, and policy
  declarations before production rollout.
- Do not upload the `.jks` file to this repository or include it in a public
  artifact. The release workflow decodes it temporarily and removes it after
  the build.

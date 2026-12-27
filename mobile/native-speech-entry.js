import { SpeechRecognition } from '@capacitor-community/speech-recognition';

if (globalThis.Capacitor?.isNativePlatform?.()) {
  globalThis.LUGHAT_NATIVE_SPEECH = SpeechRecognition;
}

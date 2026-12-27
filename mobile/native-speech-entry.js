import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { Printer } from '@capgo/capacitor-printer';

if (globalThis.Capacitor?.isNativePlatform?.()) {
  globalThis.LUGHAT_NATIVE_SPEECH = SpeechRecognition;
  globalThis.LUGHAT_NATIVE_PRINTER = Printer;
}

// Language configurations
export type Language = "en" | "ta" | "hi" | "te" | "kn" | "ml";

export const languageMap: Record<Language, { name: string; code: string; flag: string }> = {
  en: { name: "English", code: "en-US", flag: "🇺🇸" },
  ta: { name: "Tamil", code: "ta-IN", flag: "🇮🇳" },
  hi: { name: "Hindi", code: "hi-IN", flag: "🇮🇳" },
  te: { name: "Telugu", code: "te-IN", flag: "🇮🇳" },
  kn: { name: "Kannada", code: "kn-IN", flag: "🇮🇳" },
  ml: { name: "Malayalam", code: "ml-IN", flag: "🇮🇳" },
};

export const wakeWords = ["hey farmer", "hello farmer", "hey siri", "hey google"];

// Check if browser supports Web Speech API
export const isSpeechRecognitionSupported = (): boolean => {
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  return !!SpeechRecognition;
};

// Check if browser supports Speech Synthesis API
export const isSpeechSynthesisSupported = (): boolean => {
  return "speechSynthesis" in window;
};

// Speak text using Web Speech API
export const speak = (text: string, language: Language = "en"): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!isSpeechSynthesisSupported()) {
      reject(new Error("Speech synthesis not supported"));
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageMap[language].code;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => resolve();
    utterance.onerror = (event) => reject(new Error(event.error));

    window.speechSynthesis.speak(utterance);
  });
};

// Stop speech
export const stopSpeech = (): void => {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
};

// Detect wake words in recognized speech
export const detectWakeWord = (transcript: string): boolean => {
  const lowerTranscript = transcript.toLowerCase();
  return wakeWords.some((word) => lowerTranscript.includes(word));
};

// Initialize speech recognition with wake word detection
export const initiateSpeechRecognition = (
  language: Language = "en",
  onWakeWordDetected?: () => void
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      reject(new Error("Speech recognition not supported"));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = languageMap[language].code;
    recognition.continuous = true;
    recognition.interimResults = true;

    let finalTranscript = "";

    recognition.onresult = (event: any) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      // Check for wake word
      if (interimTranscript && detectWakeWord(interimTranscript)) {
        onWakeWordDetected?.();
      }
    };

    recognition.onerror = (event: any) => {
      reject(new Error(event.error));
    };

    recognition.onend = () => {
      resolve(finalTranscript.trim());
    };

    recognition.start();

    // Return abort function
    return () => recognition.abort();
  });
};

// Get available voices for a language
export const getVoicesForLanguage = (language: Language): SpeechSynthesisVoice[] => {
  if (!isSpeechSynthesisSupported()) {
    return [];
  }

  const voices = window.speechSynthesis.getVoices();
  const langCode = languageMap[language].code;
  return voices.filter((voice) => voice.lang.startsWith(langCode.split("-")[0]));
};

// Preload voices (fixes issue where voices aren't available immediately)
export const preloadVoices = (): Promise<void> => {
  return new Promise((resolve) => {
    if (!isSpeechSynthesisSupported()) {
      resolve();
      return;
    }

    if (window.speechSynthesis.getVoices().length > 0) {
      resolve();
      return;
    }

    window.speechSynthesis.onvoiceschanged = () => {
      resolve();
    };
  });
};

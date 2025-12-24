import { useState, useEffect } from "react";
import { Mic, Loader2 } from "lucide-react";
import {
  speak,
  stopSpeech,
  Language,
  isSpeechSynthesisSupported,
  isSpeechRecognitionSupported,
} from "@/utils/voice";
import { cn } from "@/lib/utils";

interface VoiceAssistantProps {
  language?: Language;
  onTranscript?: (text: string) => void;
  size?: "sm" | "md" | "lg";
  showWaveform?: boolean;
}

export const VoiceAssistant = ({
  language = "en",
  onTranscript,
  size = "md",
  showWaveform = true,
}: VoiceAssistantProps) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [supportsSpeech, setSupportsSpeech] = useState(true);
  const [supportsRecognition, setSupportsRecognition] = useState(true);

  useEffect(() => {
    setSupportsSpeech(isSpeechSynthesisSupported());
    setSupportsRecognition(isSpeechRecognitionSupported());
  }, []);

  const handleSpeak = async (text: string) => {
    if (!supportsSpeech) return;

    try {
      setIsSpeaking(true);
      await speak(text, language);
    } catch (error) {
      console.error("Speech error:", error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleMicClick = async () => {
    if (!supportsRecognition) {
      // Fallback: just speak a welcome message
      await handleSpeak("Hello, I am your farming assistant. How can I help you today?");
      return;
    }

    if (isListening) {
      stopSpeech();
      setIsListening(false);
      return;
    }

    setIsListening(true);

    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setIsListening(false);
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.continuous = false;
      recognition.interimResults = false;

      let finalTranscript = "";

      recognition.onresult = (event: any) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (finalTranscript) {
          onTranscript?.(finalTranscript);
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognition.start();
    } catch (error) {
      console.error("Error initiating recognition:", error);
      setIsListening(false);
    }
  };

  const sizeClasses = {
    sm: "h-14 w-14",
    md: "h-20 w-20",
    lg: "h-28 w-28",
  };

  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Main Mic Button */}
      <button
        onClick={handleMicClick}
        disabled={!supportsSpeech && !supportsRecognition}
        className={cn(
          sizeClasses[size],
          "relative flex items-center justify-center rounded-full transition-all duration-300 active:scale-95",
          "bg-gradient-to-br from-growth-500 via-growth-500 to-growth-600 hover:from-growth-600 hover:to-growth-700 shadow-lg hover:shadow-xl",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          (isListening || isSpeaking) && "ring-4 ring-growth-300 animate-pulse-glow"
        )}
        aria-label={isListening ? "Stop listening" : "Start listening"}
      >
        {isListening || isSpeaking ? (
          <Loader2 className={cn(iconSizes[size], "text-white animate-spin")} />
        ) : (
          <Mic className={cn(iconSizes[size], "text-white")} />
        )}
      </button>

      {/* Waveform Visualization */}
      {showWaveform && (isListening || isSpeaking) && (
        <div className="flex items-center gap-1 h-8">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-gradient-to-t from-growth-500 to-growth-400 rounded-full"
              style={{
                height: `${Math.random() * 20 + 8}px`,
                animation: `waveform 0.6s ease-in-out ${i * 0.1}s infinite`,
              }}
            />
          ))}
        </div>
      )}

      {/* Status Text */}
      <div className="text-sm font-medium text-center">
        {isListening && <span className="text-growth-600">Listening...</span>}
        {isSpeaking && <span className="text-growth-600">Speaking...</span>}
        {!isListening && !isSpeaking && !supportsSpeech && (
          <span className="text-muted-foreground text-xs">Voice not supported</span>
        )}
      </div>

      {/* Speak button for testing */}
      {supportsSpeech && (
        <button
          onClick={() =>
            handleSpeak(
              "Welcome to GrowSmart AI. I can help you with crop information, soil analysis, fertilizer recommendations, and farming techniques."
            )
          }
          className="text-xs px-3 py-1 rounded-full bg-harvest-100 text-harvest-700 hover:bg-harvest-200 transition-colors font-medium"
        >
          Speak Guide
        </button>
      )}
    </div>
  );
};

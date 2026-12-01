import { useCallback, useEffect, useRef, useState } from "react";

const SPEECH_ERROR_MESSAGES = {
  "not-allowed":
    "Microphone access was blocked. Please allow microphone permission in your browser settings and retry.",
  "service-not-allowed":
    "Speech recognition service is not permitted in this browser context. Open the app over localhost or HTTPS.",
  "no-speech":
    "No speech was detected. Please speak clearly near your microphone and try again.",
  "audio-capture":
    "No working microphone was detected on this device. You can use the text search bar instead.",
  network:
    "Speech recognition requires an active network connection in Chrome/Edge. Check your connection or use text search.",
  aborted: "Voice listening was stopped.",
};

/**
 * Custom hook wrapping browser Web Speech Recognition & Speech Synthesis.
 * Performs feature detection and avoids simulating results when unsupported.
 */
export function useVoiceNavigation({ onTranscript } = {}) {
  const SpeechRecognitionCtor =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const isSpeechSupported = Boolean(SpeechRecognitionCtor);
  const isSynthesisSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const [voiceStatus, setVoiceStatus] = useState("idle"); // idle | listening | processing | speaking | error | unsupported
  const [transcript, setTranscript] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const recognitionRef = useRef(null);
  const onTranscriptRef = useRef(onTranscript);
  const statusRef = useRef(voiceStatus);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    statusRef.current = voiceStatus;
  }, [voiceStatus]);

  useEffect(() => {
    if (!SpeechRecognitionCtor) {
      setVoiceStatus("unsupported");
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setErrorMessage("");
      setVoiceStatus("listening");
    };

    recognition.onresult = (event) => {
      const spokenText = event.results?.[0]?.[0]?.transcript?.trim() || "";
      setTranscript(spokenText);

      if (!spokenText) {
        setVoiceStatus("error");
        setErrorMessage("Could not recognize any words. Please try again.");
        return;
      }

      setVoiceStatus("processing");
      if (onTranscriptRef.current) {
        Promise.resolve(onTranscriptRef.current(spokenText)).finally(() => {
          if (statusRef.current === "processing") {
            setVoiceStatus("idle");
          }
        });
      } else {
        setVoiceStatus("idle");
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") {
        setVoiceStatus("idle");
        return;
      }
      setVoiceStatus("error");
      setErrorMessage(
        SPEECH_ERROR_MESSAGES[event.error] ||
          `Voice recognition error (${event.error}). Please retry or use text search.`
      );
    };

    recognition.onend = () => {
      if (statusRef.current === "listening") {
        setVoiceStatus("idle");
      }
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.abort();
      } catch {
        // Ignore cleanup errors when recognition was never started.
      }
      if (isSynthesisSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [SpeechRecognitionCtor, isSynthesisSupported]);

  const stopSpeaking = useCallback(() => {
    if (!isSynthesisSupported) {
      return;
    }
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    if (statusRef.current === "speaking") {
      setVoiceStatus("idle");
    }
  }, [isSynthesisSupported]);

  const speakText = useCallback(
    (text) => {
      if (!isSynthesisSupported || !text) {
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-IN";
      utterance.rate = 0.98;

      utterance.onstart = () => {
        setIsSpeaking(true);
        setVoiceStatus("speaking");
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        if (statusRef.current === "speaking") {
          setVoiceStatus("idle");
        }
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        if (statusRef.current === "speaking") {
          setVoiceStatus("idle");
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSynthesisSupported]
  );

  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      setVoiceStatus("unsupported");
      setErrorMessage(
        "Voice recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge, or use the text search bar."
      );
      return;
    }

    stopSpeaking();
    setErrorMessage("");

    if (statusRef.current === "listening") {
      return;
    }

    try {
      recognitionRef.current.start();
    } catch {
      // Recover cleanly if browser recognition state has not fully reset yet.
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      setVoiceStatus("error");
      setErrorMessage("Microphone was busy. Please tap Retry to start again.");
    }
  }, [stopSpeaking]);

  const stopListening = useCallback(() => {
    if (!recognitionRef.current) {
      return;
    }
    try {
      recognitionRef.current.stop();
    } catch {
      // Ignore if already stopped
    }
    setVoiceStatus("idle");
  }, []);

  const retryListening = useCallback(() => {
    setTranscript("");
    setErrorMessage("");
    startListening();
  }, [startListening]);

  return {
    isSpeechSupported,
    isSynthesisSupported,
    isListening: voiceStatus === "listening",
    isProcessing: voiceStatus === "processing",
    isSpeaking,
    voiceStatus,
    transcript,
    errorMessage,
    startListening,
    stopListening,
    retryListening,
    speakText,
    stopSpeaking,
  };
}

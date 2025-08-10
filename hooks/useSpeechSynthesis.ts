import { useState, useCallback, useEffect } from 'react';
import { useTranslation } from '../i18n/TranslationContext';

interface SpeakOptions {
  text: string;
}

export const useSpeechSynthesis = () => {
  const { language } = useTranslation();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const synthRef = useState(typeof window !== 'undefined' ? window.speechSynthesis : null)[0];

  const updateVoices = useCallback(() => {
    if (synthRef) {
      setVoices(synthRef.getVoices());
    }
  }, [synthRef]);

  useEffect(() => {
    if (!synthRef) return;
    
    // Voices are loaded asynchronously. We need to listen for the 'voiceschanged' event.
    synthRef.onvoiceschanged = updateVoices;
    updateVoices(); // Call it once to get the initial list (might be empty)

    return () => {
      synthRef.onvoiceschanged = null;
    };
  }, [synthRef, updateVoices]);

  const handleEnd = () => {
    setIsSpeaking(false);
  };

  const speak = useCallback(({ text }: SpeakOptions) => {
    if (!synthRef || isSpeaking) return;

    // If the synth is already speaking, cancel it before starting a new one.
    if (synthRef.speaking) {
      synthRef.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = handleEnd;
    utterance.onerror = (event: SpeechSynthesisErrorEvent) => {
        // Ignore 'canceled' and 'interrupted' errors which are normal during operation.
        if (event.error && event.error !== 'canceled' && event.error !== 'interrupted') {
            console.error('SpeechSynthesisUtterance.onerror:', event.error, 'at char', event.charIndex);
        }
        // Ensure speaking state is reset on error
        handleEnd();
    };

    // --- Smart Voice Selection Logic ---
    
    // Always set the language on the utterance itself. This is a critical hint for the speech engine.
    utterance.lang = language;
    
    const candidates = voices.filter(voice => voice.lang.startsWith(language));
    let selectedVoice: SpeechSynthesisVoice | null = null;
    
    if (candidates.length > 0) {
        // We have voices for the target language. Let's pick the best one.
        // 1. Prioritize 'Google' voices as they are often high quality.
        selectedVoice = candidates.find(voice => voice.name.includes('Google')) || null;
        
        // 2. If no Google voice, find the one marked as 'default' by the system.
        if (!selectedVoice) {
            selectedVoice = candidates.find(voice => voice.default) || null;
        }

        // 3. If still no voice, just grab the first one available for that language.
        if (!selectedVoice) {
            selectedVoice = candidates[0];
        }
    } else if (language !== 'en') {
        // IMPORTANT: If the target language is not English and we have NO voices for it,
        // it's better to let the browser attempt with `utterance.lang` than to force an English voice.
        // Forcing an English voice on non-English text sounds terrible.
        console.warn(`No dedicated voice found for language: ${language}. The browser will attempt to use its default for this language.`);
    } else {
        // If the target language IS English and we still found no candidates (highly unlikely),
        // let's do a broader search for any English voice as a fallback.
        selectedVoice = voices.find(voice => voice.lang.startsWith('en-')) || null;
    }
    
    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }
    
    // Fine-tuned for a more natural, expressive voice.
    utterance.pitch = 1.1; // Slightly higher pitch, less monotone (range 0-2).
    utterance.rate = 1;   // Default rate for clarity (range 0.1-10).
    utterance.volume = 1; // Max volume.

    // A delay can sometimes help ensure the voice is ready, especially after a cancel.
    setTimeout(() => {
        synthRef.speak(utterance);
        setIsSpeaking(true);
    }, 100);

  }, [synthRef, isSpeaking, voices, language]);

  const cancel = useCallback(() => {
    if (!synthRef) return;
    synthRef.cancel();
    setIsSpeaking(false);
  }, [synthRef]);

  // Cleanup effect to stop speaking when the component unmounts.
  useEffect(() => {
    return () => {
      if (synthRef && synthRef.speaking) {
        synthRef.cancel();
      }
    };
  }, [synthRef]);

  return { isSpeaking, speak, cancel };
};

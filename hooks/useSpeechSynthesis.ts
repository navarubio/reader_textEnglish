import { useState, useEffect, useCallback, useRef } from 'react';
import { SpeechStatus } from '../types';

export const useSpeechSynthesis = () => {
  const [status, setStatus] = useState<SpeechStatus>(SpeechStatus.IDLE);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [currentCharIndex, setCurrentCharIndex] = useState(-1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const textOffsetRef = useRef<number>(0);

  const populateVoiceList = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
        const availableVoices = window.speechSynthesis.getVoices();
        const englishVoices = availableVoices.filter(voice => voice.lang.startsWith('en'));
        setVoices(englishVoices);

        if (englishVoices.length > 0 && !selectedVoice) {
            // Prefer a high-quality Google voice if available, otherwise pick the first one.
            const googleVoice = englishVoices.find(v => v.name.includes('Google') && v.lang === 'en-US');
            setSelectedVoice(googleVoice || englishVoices[0]);
        }
    }
  }, [selectedVoice]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
      populateVoiceList();
      // The voices list is often populated asynchronously.
      window.speechSynthesis.onvoiceschanged = populateVoiceList;
    }

    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [populateVoiceList]);

  const handlePlay = (text: string, rate: number, offset: number = 0) => {
    if (status === SpeechStatus.PLAYING || !isSupported || !text) return;

    window.speechSynthesis.cancel(); // Clear any previous utterance

    textOffsetRef.current = offset;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = selectedVoice;
    utterance.rate = rate;
    
    utterance.onstart = () => {
      setStatus(SpeechStatus.PLAYING);
      setCurrentCharIndex(offset);
    };
    utterance.onpause = () => setStatus(SpeechStatus.PAUSED);
    utterance.onresume = () => setStatus(SpeechStatus.PLAYING);
    utterance.onend = () => {
      setStatus(SpeechStatus.IDLE);
      setCurrentCharIndex(-1);
      textOffsetRef.current = 0;
    };
    utterance.onerror = () => {
      setStatus(SpeechStatus.IDLE);
      setCurrentCharIndex(-1);
      textOffsetRef.current = 0;
    };
    utterance.onboundary = (event) => {
      setCurrentCharIndex(textOffsetRef.current + event.charIndex);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };
  
  const handlePause = () => {
    if (status === SpeechStatus.PLAYING) {
      window.speechSynthesis.pause();
    }
  };
  
  const handleResume = () => {
    if (status === SpeechStatus.PAUSED) {
      window.speechSynthesis.resume();
    }
  };
  
  const handleCancel = () => {
    if (status !== SpeechStatus.IDLE) {
      window.speechSynthesis.cancel();
      setStatus(SpeechStatus.IDLE);
      setCurrentCharIndex(-1);
      textOffsetRef.current = 0;
    }
  };

  const handleVoiceChange = (voiceURI: string) => {
    const voice = voices.find(v => v.voiceURI === voiceURI);
    if (voice) {
        setSelectedVoice(voice);
    }
  };

  return { 
    status, 
    voices,
    selectedVoice,
    setSelectedVoice: handleVoiceChange,
    play: handlePlay, 
    pause: handlePause, 
    resume: handleResume,
    cancel: handleCancel,
    isSupported,
    currentCharIndex,
  };
};
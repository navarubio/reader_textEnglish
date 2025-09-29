export enum SpeechStatus {
  IDLE,
  PLAYING,
  PAUSED,
}

export interface WordAnalysis {
  translation: string;
  grammaticalCategory?: string;
  usageRules?: string;
  contextualExplanation?: string;
  antonym?: string;
}

export interface VocabularyItem {
  id: string;
  englishText: string;
  spanishText: string;
}

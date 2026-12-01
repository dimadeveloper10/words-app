import { useCallback, useEffect, useState } from 'react';
import { speakWord, stopSpeaking } from '../../words/speakWord';
import type { Word } from '../../words/words.types';
import type { PendingWordAnswer } from '../../word-answers/word-answer.types';
import { EXERCISE_TYPES } from '../../word-answers/word-answers.api';
import {
  createPendingAnswer,
  pickRandom,
  shuffle,
  useAnswerTimer,
  useAutoAdvance,
} from '../exerciseRound';

const OPTION_COUNT = 4;
const NEXT_WORD_DELAY_MS = 1000;

export type SelectStatus = 'choosing' | 'correct' | 'wrong';

interface Round {
  word: Word;
  options: Word[];
}

interface RoundState extends Round {
  step: number;
  selectedId: string | null;
  status: SelectStatus;
  select: (wordId: string) => void;
  getStartedAt: () => Date | null;
  nextWord: () => void;
}

interface AnswerLog {
  answers: PendingWordAnswer[];
  addAnswer: (
    wordId: string,
    startedAt: Date | null,
    isCorrect: boolean,
  ) => void;
  clearAnswers: () => void;
}

export interface SelectTranslationExerciseState {
  word: Word;
  options: Word[];
  selectedId: string | null;
  status: SelectStatus;
  step: number;
  answers: PendingWordAnswer[];
  correctCount: number;
  selectOption: (wordId: string) => void;
  playAgain: () => void;
}

function createRound(words: Word[]): Round {
  const word = pickRandom(words);
  const others = shuffle(words.filter((w) => w.id !== word.id)).slice(
    0,
    OPTION_COUNT - 1,
  );
  return { word, options: shuffle([word, ...others]) };
}

function toStatus(selectedId: string | null, wordId: string): SelectStatus {
  if (selectedId === null) {
    return 'choosing';
  }
  return selectedId === wordId ? 'correct' : 'wrong';
}

function useRound(words: Word[]): RoundState {
  const [round, setRound] = useState(() => createRound(words));
  const [step, setStep] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const startedAt = useAnswerTimer(step);
  const status = toStatus(selectedId, round.word.id);

  const nextWord = useCallback(() => {
    startedAt.current = null;
    setRound(createRound(words));
    setStep((s) => s + 1);
    setSelectedId(null);
  }, [words, startedAt]);

  useAutoAdvance(status === 'correct', nextWord, NEXT_WORD_DELAY_MS);

  return {
    ...round,
    step,
    selectedId,
    status,
    select: setSelectedId,
    getStartedAt: () => startedAt.current,
    nextWord,
  };
}

function useAnswers(lessonId: string): AnswerLog {
  const [answers, setAnswers] = useState<PendingWordAnswer[]>([]);

  return {
    answers,
    addAnswer: (wordId, startedAt, isCorrect) => {
      const answer = createPendingAnswer({
        wordId,
        lessonId,
        exerciseType: EXERCISE_TYPES.selectTranslation,
        startedAt,
        isCorrect,
      });
      setAnswers((prev) => [...prev, answer]);
    },
    clearAnswers: () => setAnswers([]),
  };
}

export function useSelectTranslationExercise(
  words: Word[],
  lessonId: string,
): SelectTranslationExerciseState {
  const { select, getStartedAt, nextWord, ...view } = useRound(words);
  const { answers, addAnswer, clearAnswers } = useAnswers(lessonId);

  useEffect(() => stopSpeaking, []);

  function selectOption(wordId: string): void {
    if (view.selectedId !== null) {
      return;
    }
    const isCorrect = wordId === view.word.id;
    select(wordId);
    addAnswer(view.word.id, getStartedAt(), isCorrect);
    if (isCorrect) {
      speakWord(view.word.word);
    }
  }

  function playAgain(): void {
    nextWord();
    clearAnswers();
  }

  return {
    ...view,
    answers,
    correctCount: answers.filter((a) => a.isCorrect).length,
    selectOption,
    playAgain,
  };
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { speakWord, stopSpeaking } from '../words/speakWord';
import type { Word } from '../words/words.types';
import type { PendingWordAnswer } from '../word-answers/word-answer.types';
import { EXERCISE_TYPES } from '../word-answers/word-answers.api';
import type { AnswerStatus } from './useCompileWordExercise';
import {
  createPendingAnswer,
  pickRandom,
  useAnswerTimer,
  useAutoAdvance,
} from './exerciseRound';

const NEXT_WORD_DELAY_MS = 1500;
const SPEAK_DELAY_MS = 1000;

type AnswerInput = {
  answer: string;
  changeAnswer: (value: string) => void;
  getStartedAt: () => Date | null;
  reset: () => void;
};

type Round = Omit<AnswerInput, 'reset'> & {
  word: Word;
  step: number;
  status: AnswerStatus;
  markAnswered: (isCorrect: boolean) => void;
  nextWord: () => void;
};

type AnswerLog = {
  answers: PendingWordAnswer[];
  submitAnswer: (value?: string) => void;
  clear: () => void;
};

export type CompileWordAudioExerciseState = {
  word: Word;
  step: number;
  answer: string;
  answers: PendingWordAnswer[];
  status: AnswerStatus;
  correctCount: number;
  changeAnswer: (value: string) => void;
  submitAnswer: (value?: string) => void;
  playWord: () => void;
  playAgain: () => void;
};

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function useAnswerInput(step: number, status: AnswerStatus): AnswerInput {
  const [answer, setAnswer] = useState('');
  const startedAt = useAnswerTimer(step);

  const reset = useCallback(() => {
    startedAt.current = null;
    setAnswer('');
  }, [startedAt]);

  function changeAnswer(value: string): void {
    if (status === 'typing') {
      startedAt.current ??= new Date();
      setAnswer(value);
    }
  }

  function getStartedAt(): Date | null {
    return startedAt.current;
  }

  return { answer, changeAnswer, getStartedAt, reset };
}

function useSpeakOnStep(text: string, step: number): void {
  useEffect(() => {
    const timer = setTimeout(() => speakWord(text), SPEAK_DELAY_MS);
    return () => clearTimeout(timer);
  }, [text, step]);
}

function useRound(words: Word[]): Round {
  const [word, setWord] = useState(() => pickRandom(words));
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<AnswerStatus>('typing');
  const { reset, ...input } = useAnswerInput(step, status);

  const nextWord = useCallback(() => {
    reset();
    setWord(pickRandom(words));
    setStep((s) => s + 1);
    setStatus('typing');
  }, [words, reset]);

  useAutoAdvance(status === 'correct', nextWord, NEXT_WORD_DELAY_MS);
  useSpeakOnStep(word.word, step);

  function markAnswered(isCorrect: boolean): void {
    setStatus(isCorrect ? 'correct' : 'wrong');
  }

  return { ...input, word, step, status, markAnswered, nextWord };
}

function useAnswerLog(round: Round, lessonId: string): AnswerLog {
  const [answers, setAnswers] = useState<PendingWordAnswer[]>([]);
  const answeredStep = useRef<number | null>(null);

  function submitAnswer(value: string = round.answer): void {
    const { word, status, step } = round;
    if (
      status !== 'typing' ||
      normalize(value) === '' ||
      answeredStep.current === step
    ) {
      return;
    }
    answeredStep.current = step;

    const isCorrect = normalize(value) === normalize(word.word);
    const pending = createPendingAnswer({
      wordId: word.id,
      lessonId,
      exerciseType: EXERCISE_TYPES.compileWordAudio,
      startedAt: round.getStartedAt(),
      isCorrect,
    });
    setAnswers((prev) => [...prev, pending]);
    round.markAnswered(isCorrect);
    if (isCorrect) {
      speakWord(word.word);
    }
  }

  return { answers, submitAnswer, clear: () => setAnswers([]) };
}

export function useCompileWordAudioExercise(
  words: Word[],
  lessonId: string,
): CompileWordAudioExerciseState {
  const round = useRound(words);
  const log = useAnswerLog(round, lessonId);

  useEffect(() => stopSpeaking, []);

  function playAgain(): void {
    round.nextWord();
    log.clear();
  }

  return {
    word: round.word,
    step: round.step,
    answer: round.answer,
    answers: log.answers,
    status: round.status,
    correctCount: log.answers.filter((a) => a.isCorrect).length,
    changeAnswer: round.changeAnswer,
    submitAnswer: log.submitAnswer,
    playWord: () => speakWord(round.word.word),
    playAgain,
  };
}

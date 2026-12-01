import { type RefObject, useEffect, useRef } from 'react';
import type { PendingWordAnswer } from '../word-answers/word-answer.types';

const START_DELAY_MS = 2000;

export type AnswerStatus = 'typing' | 'correct' | 'wrong';

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

type NewAnswer = Pick<
  PendingWordAnswer,
  'wordId' | 'lessonId' | 'exerciseType' | 'isCorrect'
> & { startedAt: Date | null };

export function createPendingAnswer({
  startedAt,
  ...fields
}: NewAnswer): PendingWordAnswer {
  const answeredAt = new Date();
  return {
    ...fields,
    id: crypto.randomUUID(),
    startedAt: startedAt ?? answeredAt,
    answeredAt,
  };
}

export function useAnswerTimer(step: number): RefObject<Date | null> {
  const startedAt = useRef<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      startedAt.current ??= new Date();
    }, START_DELAY_MS);
    return () => clearTimeout(timer);
  }, [step]);

  return startedAt;
}

export function useAutoAdvance(
  isCorrect: boolean,
  nextWord: () => void,
  delayMs: number,
): void {
  useEffect(() => {
    if (!isCorrect) {
      return;
    }
    const timer = setTimeout(nextWord, delayMs);
    return () => clearTimeout(timer);
  }, [isCorrect, nextWord, delayMs]);
}

import { useAnswersStore } from '../../stores/answers';
import { syncAnswers } from '../word-answers/useAnswersSync';
import type {
  PendingWordAnswer,
  WordAnswerDto,
} from '../word-answers/word-answer.types';

function toWordAnswerDto(answer: PendingWordAnswer): WordAnswerDto {
  return {
    id: answer.id,
    wordId: answer.wordId,
    lessonId: answer.lessonId,
    exerciseType: answer.exerciseType,
    isCorrect: answer.isCorrect,
    pointsAwarded: answer.isCorrect ? 1 : 0,
    startedAt: answer.startedAt.toISOString(),
    answeredAt: answer.answeredAt.toISOString(),
  };
}

type SaveAnswers = (answers: PendingWordAnswer[]) => void;

export function useSaveWordAnswers(): SaveAnswers {
  const enqueue = useAnswersStore((state) => state.enqueue);

  return function saveAnswers(answers) {
    if (answers.length === 0) {
      return;
    }
    enqueue(answers.map(toWordAnswerDto));
    syncAnswers();
  };
}

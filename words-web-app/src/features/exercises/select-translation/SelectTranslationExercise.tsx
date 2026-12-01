import { type JSX, type MouseEvent, useState } from 'react';
import { useGoBack } from '../../../components/useGoBack';
import { formatTranslation } from '../../words/formatTranslation';
import type { Word } from '../../words/words.types';
import {
  type SelectStatus,
  useSelectTranslationExercise,
} from './useSelectTranslationExercise';
import { useSaveWordAnswers } from '../useSaveWordAnswers';
import { ExerciseHeader } from '../shared/ExerciseHeader';
import { FinishExerciseDialog } from '../shared/FinishExerciseDialog';
import { WordOptions } from './WordOptions';
import './SelectTranslationExercise.css';

interface SelectTranslationExerciseProps {
  lessonId: string;
  words: Word[];
}

const TITLE_ID = 'select-translation-title';

export function SelectTranslationExercise({
  lessonId,
  words,
}: SelectTranslationExerciseProps): JSX.Element {
  const lessonPath = `/lessons/${lessonId}`;
  const goBack = useGoBack();
  const {
    word,
    options,
    selectedId,
    status,
    step,
    answers,
    correctCount,
    selectOption,
    playAgain,
  } = useSelectTranslationExercise(words, lessonId);
  const saveAnswers = useSaveWordAnswers();
  const [finishOpen, setFinishOpen] = useState(false);

  function handlePlayAgain(): void {
    saveAnswers(answers);
    setFinishOpen(false);
    playAgain();
  }

  function handleFinish(event: MouseEvent<HTMLAnchorElement>): void {
    saveAnswers(answers);
    goBack(event);
  }

  return (
    <main
      className="page select-translation-exercise"
      aria-labelledby={TITLE_ID}
    >
      <ExerciseHeader
        id={TITLE_ID}
        title={String(correctCount)}
        closeTo={lessonPath}
        confirmClose={answers.length > 0}
        onConfirmClose={() => saveAnswers(answers)}
      />
      <div className="select-translation-exercise__body">
        <p className="select-translation-exercise__translation">
          {formatTranslation(word)}
        </p>
      </div>
      <p role="status" className="visually-hidden">
        {announce(status, word.word)}
      </p>
      <div className="select-translation-exercise__panel">
        <div className="select-translation-exercise__panel-inner">
          <WordOptions
            key={step}
            options={options}
            correctId={word.id}
            selectedId={selectedId}
            onSelect={selectOption}
          />
          {status === 'wrong' && (
            <button
              type="button"
              className="button button--primary select-translation-exercise__continue"
              autoFocus
              onClick={() => setFinishOpen(true)}
            >
              Continue
            </button>
          )}
        </div>
      </div>
      <FinishExerciseDialog
        open={finishOpen}
        correctCount={correctCount}
        finishTo={lessonPath}
        onFinish={handleFinish}
        onPlayAgain={handlePlayAgain}
      />
    </main>
  );
}

function announce(status: SelectStatus, word: string): string {
  switch (status) {
    case 'correct':
      return 'Correct';
    case 'wrong':
      return `Wrong. The correct word is ${word}`;
    case 'choosing':
      return '';
  }
}

import {
  type FormEvent,
  type JSX,
  type MouseEvent,
  useRef,
  useState,
} from 'react';
import { useGoBack } from '../../../components/useGoBack';
import { formatTranslation } from '../../words/formatTranslation';
import type { Word } from '../../words/words.types';
import { useCompileWordExercise } from './useCompileWordExercise';
import { useInputMode } from '../useInputMode';
import { useSaveWordAnswers } from '../useSaveWordAnswers';
import { CompileWordFeedback } from '../shared/CompileWordFeedback';
import { ExerciseFooter } from '../shared/ExerciseFooter';
import { ExerciseHeader } from '../shared/ExerciseHeader';
import { FinishExerciseDialog } from '../shared/FinishExerciseDialog';
import { InputModeToggle } from '../shared/InputModeToggle';
import { LetterPicker } from '../shared/LetterPicker';
import './CompileWordExercise.css';

interface CompileWordExerciseProps {
  lessonId: string;
  words: Word[];
}

const TITLE_ID = 'compile-word-title';
const PROMPT_ID = 'compile-word-prompt';
const ANSWER_ID = 'compile-word-answer';

export function CompileWordExercise({
  lessonId,
  words,
}: CompileWordExerciseProps): JSX.Element {
  const lessonPath = `/lessons/${lessonId}`;
  const goBack = useGoBack();
  const {
    word,
    step,
    answer,
    answers,
    status,
    correctCount,
    changeAnswer,
    submitAnswer,
    playAgain,
  } = useCompileWordExercise(words, lessonId);
  const saveAnswers = useSaveWordAnswers();
  const { isLetters, toggleInputMode } = useInputMode();
  const inputRef = useRef<HTMLInputElement>(null);
  const [finishOpen, setFinishOpen] = useState(false);
  const showPicker = isLetters && status === 'typing';
  const showFooter = status === 'wrong';

  function handleToggleInputMode(): void {
    toggleInputMode();
    if (isLetters) {
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    submitAnswer();
  }

  function handlePlayAgain(): void {
    saveAnswers(answers);
    setFinishOpen(false);
    playAgain();
    if (!isLetters) {
      inputRef.current?.focus();
    }
  }

  function handleFinish(event: MouseEvent<HTMLAnchorElement>): void {
    saveAnswers(answers);
    goBack(event);
  }

  return (
    <main
      className={pageClassName(showPicker, showFooter)}
      aria-labelledby={TITLE_ID}
    >
      <ExerciseHeader
        id={TITLE_ID}
        title={String(correctCount)}
        closeTo={lessonPath}
        confirmClose={answers.length > 0}
        onConfirmClose={() => saveAnswers(answers)}
        actions={
          <InputModeToggle
            isLetters={isLetters}
            disabled={answer.length > 0 || status !== 'typing'}
            onToggle={handleToggleInputMode}
          />
        }
      />
      <form className="compile-word-exercise__body" onSubmit={handleSubmit}>
        <p id={PROMPT_ID} className="compile-word-exercise__translation">
          {formatTranslation(word)}
        </p>
        <input
          ref={inputRef}
          className={`compile-word-exercise__input compile-word-exercise__input--${status}`}
          aria-labelledby={PROMPT_ID}
          aria-invalid={status === 'wrong'}
          aria-describedby={status === 'wrong' ? ANSWER_ID : undefined}
          value={answer}
          readOnly={isLetters || status !== 'typing'}
          inputMode={isLetters ? 'none' : undefined}
          tabIndex={isLetters ? -1 : undefined}
          onChange={(event) => changeAnswer(event.target.value)}
          autoFocus={!isLetters}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="done"
        />
        <CompileWordFeedback
          status={status}
          word={word.word}
          answerId={ANSWER_ID}
        />
      </form>
      {showPicker && (
        <LetterPicker
          key={step}
          word={word.word}
          onAnswerChange={changeAnswer}
          onComplete={submitAnswer}
        />
      )}
      {showFooter && <ExerciseFooter onContinue={() => setFinishOpen(true)} />}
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

function pageClassName(showPicker: boolean, showFooter: boolean): string {
  return [
    'page',
    'compile-word-exercise',
    showPicker && 'compile-word-exercise--with-picker',
    showFooter && 'compile-word-exercise--with-footer',
  ]
    .filter(Boolean)
    .join(' ');
}

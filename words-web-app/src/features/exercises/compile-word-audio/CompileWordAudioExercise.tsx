import {
  type FormEvent,
  type JSX,
  type MouseEvent,
  useRef,
  useState,
} from 'react';
import { useGoBack } from '../../../components/useGoBack';
import { canSpeak } from '../../words/speakWord';
import { formatTranslation } from '../../words/formatTranslation';
import type { Word } from '../../words/words.types';
import { useCompileWordAudioExercise } from './useCompileWordAudioExercise';
import { useInputMode } from '../useInputMode';
import { useSaveWordAnswers } from '../useSaveWordAnswers';
import { CompileWordFeedback } from '../shared/CompileWordFeedback';
import { ExerciseFooter } from '../shared/ExerciseFooter';
import { ExerciseHeader } from '../shared/ExerciseHeader';
import { FinishExerciseDialog } from '../shared/FinishExerciseDialog';
import { InputModeToggle } from '../shared/InputModeToggle';
import { LetterPicker } from '../shared/LetterPicker';
import { PlayWordButton } from './PlayWordButton';
import './CompileWordAudioExercise.css';

interface CompileWordAudioExerciseProps {
  lessonId: string;
  words: Word[];
}

const TITLE_ID = 'compile-word-audio-title';
const ANSWER_ID = 'compile-word-audio-answer';

export function CompileWordAudioExercise({
  lessonId,
  words,
}: CompileWordAudioExerciseProps): JSX.Element {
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
    playWord,
    playAgain,
  } = useCompileWordAudioExercise(words, lessonId);
  const saveAnswers = useSaveWordAnswers();
  const { isLetters, toggleInputMode } = useInputMode();
  const inputRef = useRef<HTMLInputElement>(null);
  const [finishOpen, setFinishOpen] = useState(false);
  const showPicker = isLetters && status === 'typing';
  const showFooter = status === 'wrong';

  function focusInput(): void {
    if (!isLetters) {
      inputRef.current?.focus();
    }
  }

  function handleToggleInputMode(): void {
    toggleInputMode();
    if (isLetters) {
      inputRef.current?.focus();
    }
  }

  function handlePlay(): void {
    playWord();
    focusInput();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    submitAnswer();
  }

  function handlePlayAgain(): void {
    saveAnswers(answers);
    setFinishOpen(false);
    playAgain();
    focusInput();
  }

  function handleFinish(event: MouseEvent<HTMLAnchorElement>): void {
    saveAnswers(answers);
    goBack(event);
  }

  return (
    <main className={pageClassName(isLetters)} aria-labelledby={TITLE_ID}>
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
      <form
        className="compile-word-audio-exercise__body"
        onSubmit={handleSubmit}
      >
        <div className="compile-word-audio-exercise__prompt">
          <div className="compile-word-audio-exercise__prompt-slot">
            {status === 'correct' ? (
              <p className="compile-word-audio-exercise__translation">
                {formatTranslation(word)}
              </p>
            ) : (
              <PlayWordButton onPlay={handlePlay} />
            )}
          </div>
          {!canSpeak && (
            <p className="compile-word-audio-exercise__note">
              Speech is not supported in this browser.
            </p>
          )}
        </div>
        <input
          ref={inputRef}
          className={`compile-word-audio-exercise__input compile-word-audio-exercise__input--${status}`}
          aria-label="Type the word you hear"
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
        <div className="compile-word-audio-exercise__feedback">
          <CompileWordFeedback
            status={status}
            word={word.word}
            answerId={ANSWER_ID}
            showCorrect={false}
          />
        </div>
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

function pageClassName(isLetters: boolean): string {
  const reserve = isLetters ? 'with-picker' : 'with-footer';
  return `page compile-word-audio-exercise compile-word-audio-exercise--${reserve}`;
}

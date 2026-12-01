import type { JSX } from 'react';
import './ExerciseFooter.css';

interface ExerciseFooterProps {
  onContinue: () => void;
}

export function ExerciseFooter({
  onContinue,
}: ExerciseFooterProps): JSX.Element {
  return (
    <div className="exercise-footer">
      <div className="exercise-footer__inner">
        <button
          type="button"
          className="button button--primary exercise-footer__continue"
          autoFocus
          onClick={onContinue}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

import type { JSX } from 'react';
import type { Word } from '../../words/words.types';
import './WordOptions.css';

interface WordOptionsProps {
  options: Word[];
  correctId: string;
  selectedId: string | null;
  onSelect: (wordId: string) => void;
}

export function WordOptions({
  options,
  correctId,
  selectedId,
  onSelect,
}: WordOptionsProps): JSX.Element {
  const answered = selectedId !== null;

  function optionClassName(wordId: string): string {
    const isCorrect = answered && wordId === correctId;
    const isWrong = wordId === selectedId && wordId !== correctId;
    return [
      'word-options__option',
      isCorrect && 'word-options__option--correct',
      isWrong && 'word-options__option--wrong',
    ]
      .filter(Boolean)
      .join(' ');
  }

  return (
    <div className="word-options" role="group" aria-label="Words">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={optionClassName(option.id)}
          aria-pressed={option.id === selectedId}
          disabled={answered}
          onClick={() => onSelect(option.id)}
        >
          {option.word}
        </button>
      ))}
    </div>
  );
}

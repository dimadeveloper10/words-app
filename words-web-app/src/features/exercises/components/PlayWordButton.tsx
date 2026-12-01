import type { JSX } from 'react';
import { canSpeak } from '../../words/speakWord';
import './PlayWordButton.css';

interface PlayWordButtonProps {
  onPlay: () => void;
}

export function PlayWordButton({ onPlay }: PlayWordButtonProps): JSX.Element {
  return (
    <button
      type="button"
      className="play-word-button"
      aria-label="Play word"
      disabled={!canSpeak}
      onClick={onPlay}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="48"
        height="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M19 5a10 10 0 0 1 0 14" />
      </svg>
    </button>
  );
}

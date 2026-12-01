import type { JSX } from 'react';

interface InputModeToggleProps {
  isLetters: boolean;
  disabled: boolean;
  onToggle: () => void;
}

const iconProps = {
  'aria-hidden': true,
  viewBox: '0 0 24 24',
  width: 22,
  height: 22,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const keyboardIcon = (
  <svg {...iconProps}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M10 13h4M8 16h8" />
  </svg>
);

const lettersIcon = (
  <svg {...iconProps}>
    <rect x="2" y="7" width="9" height="10" rx="2" />
    <rect x="13" y="7" width="9" height="10" rx="2" />
    <path d="m4.5 15 2-6 2 6M5.2 13h2.6M15.5 9v6h1.8a1.5 1.5 0 0 0 0-3h-1.8m0 0h1.5a1.5 1.5 0 0 0 0-3h-1.5" />
  </svg>
);

export function InputModeToggle({
  isLetters,
  disabled,
  onToggle,
}: InputModeToggleProps): JSX.Element {
  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Pick letters instead of typing"
      aria-pressed={isLetters}
      disabled={disabled}
      onClick={onToggle}
    >
      {isLetters ? lettersIcon : keyboardIcon}
    </button>
  );
}

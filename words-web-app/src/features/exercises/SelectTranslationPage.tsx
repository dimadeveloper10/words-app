import type { JSX } from 'react';
import { useParams } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { useLessonWords } from '../words/useWords';
import { SelectTranslationExercise } from './components/SelectTranslationExercise';

export function SelectTranslationPage(): JSX.Element {
  const { lessonId = '' } = useParams();
  const words = useLessonWords(lessonId);

  if (words.length === 0) {
    return (
      <main className="page" aria-labelledby="select-translation-title">
        <PageHeader
          id="select-translation-title"
          title="Select a translation"
          backTo={`/lessons/${lessonId}`}
        />
        <p>No words in this lesson yet.</p>
      </main>
    );
  }

  return <SelectTranslationExercise lessonId={lessonId} words={words} />;
}

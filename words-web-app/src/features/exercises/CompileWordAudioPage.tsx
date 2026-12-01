import type { JSX } from 'react';
import { useParams } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { useLessonWords } from '../words/useWords';
import { CompileWordAudioExercise } from './components/CompileWordAudioExercise';

export function CompileWordAudioPage(): JSX.Element {
  const { lessonId = '' } = useParams();
  const words = useLessonWords(lessonId);

  if (words.length === 0) {
    return (
      <main className="page" aria-labelledby="compile-word-audio-title">
        <PageHeader
          id="compile-word-audio-title"
          title="Compile word audio"
          backTo={`/lessons/${lessonId}`}
        />
        <p>No words in this lesson yet.</p>
      </main>
    );
  }

  return <CompileWordAudioExercise lessonId={lessonId} words={words} />;
}

import type { JSX } from 'react';
import { Card } from '../../../components/Card';
import { CardStats } from '../../../components/CardStats';

interface CompileWordAudioCardProps {
  lessonId: string;
}

const notAvailable = (
  <>
    <span aria-hidden="true">—</span>
    <span className="visually-hidden">Not available</span>
  </>
);

export function CompileWordAudioCard({
  lessonId,
}: CompileWordAudioCardProps): JSX.Element {
  return (
    <Card to={`/lessons/${lessonId}/compile-word-audio`}>
      <h2 className="card__title">Compile word audio</h2>
      <CardStats stats={[{ label: 'Points', value: notAvailable }]} />
    </Card>
  );
}

import type { JSX } from 'react';
import { Card } from '../../../components/Card';
import { CardStats } from '../../../components/CardStats';

interface SelectTranslationCardProps {
  lessonId: string;
}

const notAvailable = (
  <>
    <span aria-hidden="true">—</span>
    <span className="visually-hidden">Not available</span>
  </>
);

export function SelectTranslationCard({
  lessonId,
}: SelectTranslationCardProps): JSX.Element {
  return (
    <Card to={`/lessons/${lessonId}/select-translation`}>
      <h2 className="card__title">Select a translation</h2>
      <CardStats stats={[{ label: 'Points', value: notAvailable }]} />
    </Card>
  );
}

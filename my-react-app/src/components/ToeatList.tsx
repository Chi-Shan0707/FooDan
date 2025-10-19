import { Toeat } from '../App';
import ToeatItem from './ToeatItem';

type Props = { toeats: Toeat[]; onToggle: (id: number) => void };

export default function ToeatList({ toeats, onToggle }: Props) {
  if (!toeats.length) return <p>暂无想吃的～</p>;
  return (
    <ul>
      {toeats.map(t => (
        <ToeatItem key={t.id} toeat={t} onToggle={onToggle} />
      ))}
    </ul>
  );
}
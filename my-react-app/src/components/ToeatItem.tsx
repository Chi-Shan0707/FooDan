import { Toeat } from '../App';

type Props = { toeat: Toeat; onToggle: (id: number) => void };

export default function TodoItem({ toeat, onToggle }: Props) {
  return (
    <li
      style={{
        cursor: 'pointer',
        textDecoration: toeat.done ? 'line-through' : 'none',
      }}
      onClick={() => onToggle(toeat.id)}
    >
      {toeat.text}
    </li>
  );
}
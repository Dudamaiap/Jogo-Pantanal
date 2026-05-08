import { RefreshCcw } from 'lucide-react';

interface ScoreBoardProps {
  score: number;
  time: number;
  onReset: () => void;
}

export function ScoreBoard({
  score,
  time,
  onReset,
}: ScoreBoardProps) {

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);

    const s = seconds % 60;

    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-4">

      <div className="flex gap-4">

        <div className="bg-white px-6 py-3 rounded-2xl border border-natural-border text-center">

          <span className="block text-xs">
            Pontos
          </span>

          <span className="text-2xl font-bold">
            {score}
          </span>

        </div>

        <div className="bg-white px-6 py-3 rounded-2xl border border-natural-border text-center">

          <span className="block text-xs">
            Tempo
          </span>

          <span className="text-2xl font-bold">
            {formatTime(time)}
          </span>

        </div>

      </div>

      <button
        onClick={onReset}
        className="w-12 h-12 flex items-center justify-center bg-white border border-natural-border rounded-full"
      >
        <RefreshCcw className="w-5 h-5" />
      </button>

    </div>
  );
}
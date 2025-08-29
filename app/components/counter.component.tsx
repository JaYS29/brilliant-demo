import { motion } from "framer-motion";

interface CounterProps {
  label: string;
  value: number;
  setValue: (v: number) => void;
  onDecrement?: () => void;
  onIncrement?: () => void;
  max?: number;
}

export const Counter: React.FC<CounterProps> = ({
  label,
  value,
  setValue,
  onDecrement,
  onIncrement,
  max = 9,
}) => (
  <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
    <div className="text-xs font-semibold text-slate-600">{label}</div>
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        className="rounded-lg bg-slate-100 px-3 py-1 font-bold text-slate-700 hover:bg-slate-200"
        onClick={() =>
          onDecrement ? onDecrement() : setValue(Math.max(0, value - 1))
        }
        aria-label={`Remove one ${label}`}
      >
        −
      </motion.button>
      <span className="min-w-[2ch] text-center text-lg tabular-nums">
        {value}
      </span>
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        className="rounded-lg bg-slate-800 px-3 py-1 font-bold text-white hover:bg-slate-700"
        onClick={() =>
          onIncrement ? onIncrement() : setValue(Math.min(max, value + 1))
        }
        aria-label={`Add one ${label}`}
      >
        +
      </motion.button>
    </div>
  </div>
);

export default Counter;

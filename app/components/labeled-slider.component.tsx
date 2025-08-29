import { clampNumber } from "../utils/numbers.utils";

interface LabeledSliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

export const LabeledSlider: React.FC<LabeledSliderProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 999,
}) => {
  const handleChange = (raw: string) =>
    onChange(clampNumber(parseInt(raw, 10), min, max));
  return (
    <label className="block">
      <div className="mb-1 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-slate-700">{label}</span>
        <div>
          <input
            type="number"
            min={min}
            max={max}
            step={1}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            onBlur={(e) => handleChange(e.target.value)}
            className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1 text-right text-sm tabular-nums shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-200"
            aria-label={`Type a value for ${label}`}
          />
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full"
        aria-label={`Choose value for ${label}`}
      />
    </label>
  );
};

export default LabeledSlider;

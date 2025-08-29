export const Controls = ({
  onQuickAdvance,
}: {
  onQuickAdvance: (n: number) => void;
}) => {
  const quick = [1, 2, 3, 4, 5, 6];
  return (
    <div className="rounded-3xl border bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-slate-800 mb-3">Avance rápido</h3>
      <div className="flex flex-wrap gap-2">
        {quick.map((n) => (
          <button
            key={n}
            onClick={() => onQuickAdvance(n)}
            className="px-3 py-2 rounded-2xl border bg-white hover:bg-slate-50 text-sm"
          >
            +{n}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Controls;

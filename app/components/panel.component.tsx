export const Panel = ({
  lastRoll,
  pos,
  total,
}: {
  lastRoll: number | null;
  pos: number;
  total: number;
}) => {
  return (
    <div className="rounded-3xl border bg-white p-4 shadow-sm mb-4">
      <h2 className="font-semibold text-slate-800 mb-2">Estado</h2>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="p-3 rounded-2xl bg-slate-50">
          <div className="text-slate-500">Último dado</div>
          <div className="text-xl font-semibold">{lastRoll ?? "—"}</div>
        </div>
        <div className="p-3 rounded-2xl bg-slate-50">
          <div className="text-slate-500">Posición</div>
          <div className="text-xl font-semibold">
            {pos + 1} / {total}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Panel;

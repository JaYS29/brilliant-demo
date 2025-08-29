export const Stat: React.FC<{
  label: string;
  value: React.ReactNode;
  accent?: string;
}> = ({ label, value, accent = "bg-slate-100 text-slate-900" }) => (
  <div className={`rounded-xl ${accent} p-3 text-sm`}>
    <div className="text-xs font-semibold opacity-70">{label}</div>
    <div className="mt-1 text-lg font-extrabold">{value}</div>
  </div>
);

export default Stat;

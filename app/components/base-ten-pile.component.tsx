import { AnimatePresence, motion } from "framer-motion";
import Block from "./base-ten-block.component";
type BaseKind = "hundred" | "ten" | "one";

interface BaseTenPileProps {
  kind: BaseKind;
  count: number;
}

export const BaseTenPile: React.FC<BaseTenPileProps> = ({ kind, count }) => {
  const label =
    kind === "hundred" ? "Hundreds" : kind === "ten" ? "Tens" : "Ones";
  return (
    <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
      <div className="mb-2 text-xs font-semibold text-slate-600">{label}</div>
      <motion.div className="flex flex-wrap gap-2" layout>
        <AnimatePresence initial={false}>
          {Array.from({ length: count }).map((_, i) => (
            <Block key={`${kind}-${i}`} kind={kind} />
          ))}
        </AnimatePresence>
      </motion.div>
      {count === 0 && (
        <div className="text-sm italic text-slate-400">(empty)</div>
      )}
    </div>
  );
};

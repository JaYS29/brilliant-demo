import { motion } from "framer-motion";
import { memo } from "react";

interface DigitPillProps {
  label: string;
  value: number;
  accent: string;
}

export const DigitPill: React.FC<DigitPillProps> = memo(
  ({ label, value, accent }) => (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`rounded-xl ${accent} px-3 py-2 font-semibold text-slate-800`}
      layout
    >
      <div className="text-xs opacity-80">{label}</div>
      <motion.div
        key={`${label}-val-${value}`}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-lg tabular-nums"
      >
        {value}
      </motion.div>
    </motion.div>
  )
);
DigitPill.displayName = "DigitPill";
export default DigitPill;

import { motion } from "framer-motion";

export const Cell = ({
  index,
  isActive,
}: {
  index: number;
  isActive: boolean;
}) => {
  return (
    <div className="relative">
      <div className="h-full w-full rounded-2xl border flex items-center justify-center text-sm text-slate-600 bg-slate-50">
        {index + 1}
      </div>
      {isActive && (
        <motion.div
          layoutId="token"
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          initial={false}
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
        >
          <motion.div
            className="h-8 w-8 rounded-full border bg-gradient-to-br from-indigo-500 to-indigo-300 shadow-md"
            layout
          />
        </motion.div>
      )}
    </div>
  );
};

export default Cell;

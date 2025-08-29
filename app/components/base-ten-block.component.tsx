import { motion } from "framer-motion";
import { memo } from "react";

type BaseKind = "hundred" | "ten" | "one";

export const Block: React.FC<{ kind: BaseKind }> = memo(({ kind }) => {
  if (kind === "one") {
    return (
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.7, opacity: 0 }}
        transition={{ type: "spring", stiffness: 250, damping: 18 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="h-6 w-6 shrink-0 rounded-md bg-sky-300 ring-1 ring-sky-400"
        title="1"
        aria-label="1"
        layout
      />
    );
  }
  if (kind === "ten") {
    return (
      <motion.div
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="flex h-6 w-10 shrink-0 items-center justify-center rounded-md bg-amber-300 text-xs font-bold text-amber-900 ring-1 ring-amber-400"
        title="10"
        aria-label="10"
        layout
      >
        10
      </motion.div>
    );
  }
  return (
    <motion.div
      initial={{ rotate: -6, scale: 0.8, opacity: 0 }}
      animate={{ rotate: 0, scale: 1, opacity: 1 }}
      exit={{ rotate: 6, scale: 0.8, opacity: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-rose-300 text-sm font-extrabold text-rose-900 ring-1 ring-rose-400"
      title="100"
      aria-label="100"
      layout
    >
      100
    </motion.div>
  );
});

Block.displayName = "Block";
export default Block;

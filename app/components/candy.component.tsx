import { motion } from "framer-motion";

export const Candy: React.FC = () => (
  <motion.div
    initial={{ scale: 0.6, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    exit={{ scale: 0.6, opacity: 0 }}
    transition={{ type: "spring", stiffness: 260, damping: 20 }}
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.97 }}
    className="h-6 w-6 rounded-full bg-indigo-300 ring-1 ring-indigo-400"
    title="candy"
    aria-label="candy"
    layout
  />
);

export default Candy;

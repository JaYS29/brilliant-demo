import { div } from "framer-motion/client";
import Link from "next/link";

export const BackButton = () => {
  return (
    <div className="flex w-full">
      <Link
        href="/"
        className="ml-5 my-2 rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-rose-700 shadow ring-1 ring-rose-200 hover:bg-white"
      >
        ← Back to Home
      </Link>
    </div>
  );
};

export default BackButton;

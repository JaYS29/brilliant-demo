import { memo } from "react";
import { AnimatePresence } from "framer-motion";

import Candy from "./candy.component";

interface BucketProps {
  index: number;
  count: number;
  remainder?: boolean;
}

export const Bucket: React.FC<BucketProps> = memo(
  ({ index, count, remainder }) => {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
        {remainder ? (
          <div className="mb-2 text-xs font-semibold text-slate-600">
            Remainder
          </div>
        ) : (
          <div className="mb-2 text-xs font-semibold text-slate-600">
            Box {index + 1}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <AnimatePresence initial={false}>
            {Array.from({ length: count }).map((_, i) => (
              <Candy key={`c-${index}-${i}`} />
            ))}
          </AnimatePresence>
        </div>
        <div className="mt-2 text-center text-sm font-bold text-slate-700">
          {count}
        </div>
      </div>
    );
  }
);

Bucket.displayName = "Bucket";
export default Bucket;

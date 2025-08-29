import React, { useState } from "react";
import { motion } from "framer-motion";
import { borrowNormalize } from "../utils/numbers.utils";
import { cardVariants } from "../utils/motion.utils";
import Counter from "./counter.component";
import { BaseTenPile } from "./base-ten-pile.component";

export const BaseTenBox = () => {
  // Base‑ten box state (for regrouping/borrowing demo)
  const [ones, setOnes] = useState<number>(4);
  const [tens, setTens] = useState<number>(3);
  const [hundreds, setHundreds] = useState<number>(0);

  // Step‑by‑step borrow animation flags
  const [pulseOnes, setPulseOnes] = useState<number>(0);
  const [pulseTens, setPulseTens] = useState<number>(0);
  const decOne = () => {
    const next = borrowNormalize(ones - 1, tens, hundreds);
    setOnes(next.ones);
    setTens(next.tens);
    setHundreds(next.hundreds);
  };
  const decTen = () => {
    const next = borrowNormalize(ones, tens - 1, hundreds);
    setOnes(next.ones);
    setTens(next.tens);
    setHundreds(next.hundreds);
  };
  const decHundred = () => {
    const next = borrowNormalize(ones, tens, hundreds - 1);
    setOnes(next.ones);
    setTens(next.tens);
    setHundreds(next.hundreds);
  };

  const incOne = () => setOnes(Math.min(9, ones + 1));
  const incTen = () => setTens(Math.min(9, tens + 1));
  const incHundred = () => setHundreds(Math.min(9, hundreds + 1));

  // Step-by-step buttons
  const borrowTenToOnes = () => {
    if (tens <= 0) return;
    setTens((t) => t - 1);
    setOnes((o) => o + 10);
    setPulseOnes((n) => n + 1);
  };
  const borrowHundredToTens = () => {
    if (hundreds <= 0) return;
    setHundreds((h) => h - 1);
    setTens((t) => t + 10);
    setPulseTens((n) => n + 1);
  };

  const boxTotal = hundreds * 100 + tens * 10 + ones;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="show"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-bold text-slate-800">
        Interactive Base‑Ten Box (Borrow)
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Take pieces away. If there aren’t enough ones/tens, the box can borrow
        automatically or with a step‑by‑step button.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <Counter
          label="Hundreds"
          value={hundreds}
          setValue={setHundreds}
          onDecrement={decHundred}
          onIncrement={incHundred}
          max={9}
        />
        <Counter
          label="Tens"
          value={tens}
          setValue={setTens}
          onDecrement={decTen}
          onIncrement={incTen}
          max={9}
        />
        <Counter
          label="Ones"
          value={ones}
          setValue={setOnes}
          onDecrement={decOne}
          onIncrement={incOne}
          max={9}
        />
      </div>

      {/* Step-by-step borrow controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={borrowTenToOnes}
          className="rounded-lg bg-amber-600 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-amber-700 disabled:opacity-50"
          disabled={tens <= 0}
        >
          Borrow 1 ten → 10 ones
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={borrowHundredToTens}
          className="rounded-lg bg-rose-600 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-rose-700 disabled:opacity-50"
          disabled={hundreds <= 0}
        >
          Borrow 1 hundred → 10 tens
        </motion.button>
      </div>

      <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
        <div className="grid grid-cols-3 gap-4">
          <BaseTenPile kind="hundred" count={hundreds} />
          <BaseTenPile kind="ten" count={tens} />
          <BaseTenPile kind="one" count={ones} />
        </div>
        <motion.div className="mt-4 text-center text-sm text-slate-600" layout>
          Pieces left →{" "}
          <motion.span
            key={hundreds * 100 + tens * 10 + ones}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 16 }}
            className="font-bold text-slate-800"
          >
            {boxTotal}
          </motion.span>
        </motion.div>
        <div className="mt-2 text-center text-xs text-slate-500">
          Tip: Click a borrow button to see regrouping without changing the
          subtraction sliders.
        </div>
      </div>

      <motion.div
        className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-900"
        animate={{ scale: pulseOnes || pulseTens ? [1, 1.03, 1] : 1 }}
        transition={{ duration: 0.6 }}
      >
        If ones run out, borrow from a ten (10 ones). If tens run out, borrow
        from a hundred (10 tens).
      </motion.div>
    </motion.div>
  );
};

export default BaseTenBox;

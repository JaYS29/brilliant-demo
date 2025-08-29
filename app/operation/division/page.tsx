"use client";
import React, { useMemo, useState, memo } from "react";
import { motion } from "framer-motion";
import {
  clampNumber,
  divideWithRemainder,
  makeDistribution,
} from "@/app/utils/numbers.utils";
import { cardVariants } from "@/app/utils/motion.utils";
import { BackButton, Bucket, LabeledSlider, Stat } from "@/app/components";

export const Division: React.FC = () => {
  const [dividend, setDividend] = useState<number>(12);
  const [divisor, setDivisor] = useState<number>(3);

  // Step-by-step state
  const [stepMode, setStepMode] = useState<boolean>(false);
  const [stepIndex, setStepIndex] = useState<number>(0);

  const safeDividend = clampNumber(dividend, 0, 60);
  const safeDivisor = clampNumber(divisor, 1, 12);

  const { q, r } = useMemo(
    () => divideWithRemainder(safeDividend, safeDivisor),
    [safeDividend, safeDivisor]
  );

  const { perBucket, remainder } = useMemo(() => {
    if (!stepMode) {
      return makeDistribution(safeDividend, safeDivisor);
    }
    const counts = Array.from({ length: safeDivisor }, () => 0);
    for (let i = 0; i < Math.min(stepIndex, safeDividend); i++) {
      counts[i % safeDivisor] += 1;
    }
    const distributed = counts.reduce((a, b) => a + b, 0);
    return { perBucket: counts, remainder: safeDividend - distributed };
  }, [stepMode, stepIndex, safeDividend, safeDivisor]);

  const distributed = useMemo(
    () => perBucket.reduce((a, b) => a + b, 0),
    [perBucket]
  );
  const remaining = Math.max(0, safeDividend - distributed);

  const canStepForward = stepIndex < safeDividend;
  const canStepBack = stepIndex > 0;
  const stepForward = () => setStepIndex((n) => Math.min(safeDividend, n + 1));
  const stepBack = () => setStepIndex((n) => Math.max(0, n - 1));
  const resetSteps = () => setStepIndex(0);

  React.useEffect(() => {
    if (!stepMode) setStepIndex(0);
  }, [stepMode]);
  React.useEffect(() => {
    setStepIndex(0);
  }, [safeDividend, safeDivisor]);

  return (
    <section className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-sky-50 via-amber-50 to-rose-50">
      <div className="absolute inset-0 -z-10" />

      <BackButton />

      <div className="mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-center px-4 py-4">
        <div className="mb-6 text-center">
          <motion.h1
            className="text-3xl font-extrabold text-slate-800 md:text-4xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
          >
            Division
          </motion.h1>
          <motion.p
            className="mx-auto mt-3 max-w-2xl text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            Division means{" "}
            <span className="font-semibold">sharing equally</span>. We place one
            candy in each box, again and again, until we run out.
          </motion.p>
        </div>

        <div className="grid max-h-[92vh] pb-10 w-full grid-cols-1 gap-4 overflow-auto md:grid-cols-2 md:gap-6">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800">Try dividing</h2>
            <p className="mt-1 text-sm text-slate-600">
              Adjust the numbers. Use step mode to watch the sharing happen.
            </p>

            <div className="mt-4 space-y-4">
              <LabeledSlider
                label="Dividend (candies)"
                value={safeDividend}
                min={0}
                max={60}
                onChange={setDividend}
              />
              <LabeledSlider
                label="Divisor (boxes)"
                value={safeDivisor}
                min={1}
                max={12}
                onChange={setDivisor}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={stepMode}
                  onChange={(e) => setStepMode(e.target.checked)}
                />{" "}
                Step mode
              </label>
              <motion.button
                whileTap={{ scale: 0.96 }}
                disabled={!stepMode || !canStepBack}
                onClick={stepBack}
                className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 shadow hover:bg-slate-200 disabled:opacity-50"
              >
                − step
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.96 }}
                disabled={!stepMode || !canStepForward}
                onClick={stepForward}
                className="rounded-lg bg-slate-800 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-slate-700 disabled:opacity-50"
              >
                + step
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.96 }}
                disabled={!stepMode || stepIndex === 0}
                onClick={resetSteps}
                className="rounded-lg bg-indigo-600 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-indigo-700 disabled:opacity-50"
              >
                reset
              </motion.button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 text-center sm:grid-cols-3">
              <Stat
                label="Dividend"
                value={safeDividend}
                accent="bg-indigo-100 text-indigo-900"
              />
              <Stat
                label="Divisor"
                value={safeDivisor}
                accent="bg-emerald-100 text-emerald-900"
              />
              <Stat
                label="Result"
                value={`${q} each${r ? `, remainder ${r}` : ""}`}
                accent="bg-sky-100 text-sky-900"
              />
            </div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800">Sharing boxes</h2>
            <p className="mt-1 text-sm text-slate-600">
              Each box gets one candy in turn. Leftovers go into a separate
              remainder box.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {perBucket.map((c, i) => (
                <Bucket key={i} index={i} count={c} />
              ))}
              {remainder > 0 && (
                <Bucket index={safeDivisor} count={remainder} remainder />
              )}
            </div>

            <div className="mt-4 text-center text-sm text-slate-600">
              {stepMode ? (
                <span>
                  Distributed <b>{distributed}</b> of <b>{safeDividend}</b>.
                  Remaining: <b>{remaining}</b>.
                </span>
              ) : (
                <span>
                  {safeDividend} ÷ {safeDivisor} = <b>{q}</b>
                  {r ? (
                    <>
                      , remainder <b>{r}</b>
                    </>
                  ) : null}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Division;

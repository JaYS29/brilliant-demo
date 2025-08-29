"use client";
import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  buildNumberBoard,
  clampNumber,
  computeMultiples,
} from "@/app/utils/numbers.utils";
import { cardVariants } from "@/app/utils/motion.utils";
import { BackButton, LabeledSlider, Stat } from "@/app/components";

export const stepPath = (step: number, times: number, hops: number) => {
  const s = Math.max(0, Math.floor(step));
  const t = Math.max(0, Math.floor(times));
  const h = Math.max(0, Math.min(Math.floor(hops), t));
  const current = s * h;
  const visited = new Set<number>();
  for (let i = 0; i <= h; i++) visited.add(i * s);
  return {
    current,
    visited: Array.from(visited).sort((a, b) => a - b),
  } as const;
};

const Multiplication: React.FC = () => {
  // Step = number to add each hop; Times = how many hops
  const [step, setStep] = useState<number>(4);
  const [times, setTimes] = useState<number>(5);

  // Step-by-step
  const [stepMode, setStepMode] = useState<boolean>(true);
  const [hops, setHops] = useState<number>(0); // how many hops completed

  // caps
  const safeStep = clampNumber(step, 0, 20);
  const safeTimes = clampNumber(times, 0, 20);
  const target = safeStep * safeTimes; // board goes from 0 to target

  const multiples = useMemo(
    () => computeMultiples(safeStep, safeTimes),
    [safeStep, safeTimes]
  );
  const board = useMemo(() => buildNumberBoard(target), [target]);

  // step mode helpers
  const canForward = hops < safeTimes;
  const canBack = hops > 0;
  const doForward = () => setHops((n) => Math.min(safeTimes, n + 1));
  const doBack = () => setHops((n) => Math.max(0, n - 1));
  const doReset = () => setHops(0);

  useEffect(() => {
    setHops(0);
  }, [safeStep, safeTimes]);
  useEffect(() => {
    if (!stepMode) setHops(safeTimes);
  }, [stepMode, safeTimes]);

  const path = useMemo(
    () => stepPath(safeStep, safeTimes, hops),
    [safeStep, safeTimes, hops]
  );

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
            Multiplication
          </motion.h1>
          <motion.p
            className="mx-auto mt-3 max-w-2xl text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            Think of multiplication as moving a token forward in{" "}
            <span className="font-semibold">equal jumps</span>. If the jump size
            is <span className="font-semibold">Step</span> and we jump{" "}
            <span className="font-semibold">Times</span>, we land at{" "}
            <span className="font-semibold">Step × Times</span>.
          </motion.p>
        </div>

        <div className="grid max-h-[92vh] pb-10 w-full grid-cols-1 gap-4 overflow-auto md:grid-cols-2 md:gap-6">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800">Try jumping</h2>
            <p className="mt-1 text-sm text-slate-600">
              Set the jump size and how many jumps. Use step mode to move one
              hop at a time.
            </p>

            <div className="mt-4 space-y-4">
              <LabeledSlider
                label="Step (jump size)"
                value={safeStep}
                min={0}
                max={20}
                onChange={setStep}
              />
              <LabeledSlider
                label="Times (number of jumps)"
                value={safeTimes}
                min={0}
                max={20}
                onChange={setTimes}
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
                disabled={!stepMode || !canBack}
                onClick={doBack}
                className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 shadow hover:bg-slate-200 disabled:opacity-50"
              >
                − hop
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.96 }}
                disabled={!stepMode || !canForward}
                onClick={doForward}
                className="rounded-lg bg-slate-800 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-slate-700 disabled:opacity-50"
              >
                + hop
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.96 }}
                disabled={!stepMode || hops === 0}
                onClick={doReset}
                className="rounded-lg bg-indigo-600 px-3 py-1 text-sm font-semibold text-white shadow hover:bg-indigo-700 disabled:opacity-50"
              >
                reset
              </motion.button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 text-center sm:grid-cols-3">
              <Stat
                label="Step"
                value={safeStep}
                accent="bg-indigo-100 text-indigo-900"
              />
              <Stat
                label="Times"
                value={safeTimes}
                accent="bg-emerald-100 text-emerald-900"
              />
              <Stat
                label="Result"
                value={`${safeStep} × ${safeTimes} = ${target}`}
                accent="bg-sky-100 text-sky-900"
              />
            </div>

            <div className="mt-3 text-center text-sm text-slate-600">
              Multiples: {multiples.length ? multiples.join(" · ") : "—"}
            </div>
          </motion.div>

          {/* Number board */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800">Number board</h2>
            <p className="mt-1 text-sm text-slate-600">
              We start at 0 and jump by <b>{safeStep}</b>. Reached hops:{" "}
              <b>{hops}</b> / {safeTimes}.
            </p>

            <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12">
              <AnimatePresence initial={false}>
                {board.map((n) => {
                  const isVisited = path.visited.includes(n);
                  const isCurrent = n === path.current;
                  const isMultiple = safeStep > 0 && n % safeStep === 0;
                  return (
                    <motion.div
                      key={n}
                      layout
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className={`relative flex h-12 items-center justify-center rounded-lg border text-sm font-semibold tabular-nums ${
                        isCurrent
                          ? "border-indigo-500 bg-indigo-100 text-indigo-900"
                          : isVisited
                          ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                          : isMultiple
                          ? "border-sky-300 bg-sky-50 text-sky-900"
                          : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                      title={`${n}`}
                      aria-label={`cell ${n}`}
                    >
                      {n}
                      {isCurrent && (
                        <motion.span
                          layout
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white shadow"
                        >
                          ★
                        </motion.span>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="mt-4 text-center text-sm text-slate-600">
              {stepMode ? (
                <span>
                  Token at <b>{path.current}</b>. Sequence so far:{" "}
                  <b>{path.visited.join(" → ")}</b>
                </span>
              ) : (
                <span>
                  Full path: <b>0 → {multiples.join(" → ") || 0}</b>
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Multiplication;

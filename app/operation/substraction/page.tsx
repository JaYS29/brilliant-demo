"use client";
import React, { useMemo, useState, memo } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  borrowNormalize,
  clampNumber,
  splitToDigits,
} from "@/app/utils/numbers.utils";
import DigitPill from "@/app/components/digit-pill.component";
import BaseTenBox from "@/app/components/base-ten-box.component";
import LabeledSlider from "@/app/components/labeled-slider.component";
import BackButton from "@/app/components/back-button.component";

interface LabeledSliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

// ---------- Motion variants ----------
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 16 },
  },
};

const pillVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 14 },
  },
};

const SubtractionWithMackinderBox: React.FC = () => {
  const [a, setA] = useState<number>(23);
  const [b, setB] = useState<number>(18);

  const result = a - b; // can be negative

  const digitsA = useMemo(() => splitToDigits(a), [a]);
  const digitsB = useMemo(() => splitToDigits(b), [b]);
  const digitsResult = useMemo(() => splitToDigits(result), [result]);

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
            Subtraction
          </motion.h1>
          <motion.p
            className="mx-auto mt-3 max-w-2xl text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            Subtraction means taking numbers{" "}
            <span className="font-semibold">away</span>. When there aren’t
            enough ones, we can <span className="font-semibold">borrow</span>{" "}
            from a ten.
          </motion.p>
        </div>

        <div className="grid max-h-[92vh] w-full grid-cols-1 gap-4 overflow-auto md:grid-cols-2 md:gap-6">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800">
              Try subtracting two numbers
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Use the sliders or type a value. Negative answers are allowed.
            </p>

            <div className="mt-4 space-y-4">
              <LabeledSlider
                label="A (minuend)"
                value={a}
                onChange={(v) => setA(clampNumber(v, -999, 999))}
                min={-999}
                max={999}
              />
              <LabeledSlider
                label="B (subtrahend)"
                value={b}
                onChange={(v) => setB(clampNumber(v, -999, 999))}
                min={-999}
                max={999}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                {
                  l: "Hundreds",
                  v: digitsA.h,
                  a: "bg-rose-200",
                  k: `Ah${digitsA.h}`,
                },
                {
                  l: "Tens",
                  v: digitsA.t,
                  a: "bg-amber-200",
                  k: `At${digitsA.t}`,
                },
                {
                  l: "Ones",
                  v: digitsA.o,
                  a: "bg-sky-200",
                  k: `Ao${digitsA.o}`,
                },
                {
                  l: "Hundreds",
                  v: digitsB.h,
                  a: "bg-rose-100",
                  k: `Bh${digitsB.h}`,
                },
                {
                  l: "Tens",
                  v: digitsB.t,
                  a: "bg-amber-100",
                  k: `Bt${digitsB.t}`,
                },
                {
                  l: "Ones",
                  v: digitsB.o,
                  a: "bg-sky-100",
                  k: `Bo${digitsB.o}`,
                },
              ].map(({ l, v, a, k }) => (
                <motion.div
                  key={k}
                  variants={pillVariants}
                  initial="hidden"
                  animate="show"
                  layout
                >
                  <DigitPill label={l} value={v} accent={a} />
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-center gap-3 text-2xl font-extrabold text-slate-800">
              <motion.span layout>{a}</motion.span>
              <motion.span layout>−</motion.span>
              <motion.span layout>{b}</motion.span>
              <motion.span layout>=</motion.span>
              <motion.span
                key={result}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className="rounded-xl bg-rose-100 px-3 py-1"
              >
                {result}
              </motion.span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                {
                  l: "Hundreds",
                  v: digitsResult.h,
                  a: "bg-rose-300",
                  k: `Rh${digitsResult.h}`,
                },
                {
                  l: "Tens",
                  v: digitsResult.t,
                  a: "bg-amber-300",
                  k: `Rt${digitsResult.t}`,
                },
                {
                  l: "Ones",
                  v: digitsResult.o,
                  a: "bg-sky-300",
                  k: `Ro${digitsResult.o}`,
                },
              ].map(({ l, v, a, k }) => (
                <motion.div
                  key={k}
                  variants={pillVariants}
                  initial="hidden"
                  animate="show"
                  layout
                >
                  <DigitPill label={l} value={v} accent={a} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <BaseTenBox />
        </div>
      </div>
    </section>
  );
};

export default SubtractionWithMackinderBox;

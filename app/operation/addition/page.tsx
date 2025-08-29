"use client";
import React, { useMemo, useState, memo } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";
import DigitPill from "@/app/components/digit-pill.component";
import LabeledSlider from "@/app/components/labeled-slider.component";
import { splitToDigits } from "@/app/utils/numbers.utils";
import BackButton from "@/app/components/back-button.component";
import BaseTenBox from "@/app/components/base-ten-box.component";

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

const AdditionWithMackinderBox: React.FC = () => {
  const [a, setA] = useState<number>(23);
  const [b, setB] = useState<number>(18);

  const total = a + b;

  const digitsA = useMemo(() => splitToDigits(a), [a]);
  const digitsB = useMemo(() => splitToDigits(b), [b]);
  const digitsTotal = useMemo(() => splitToDigits(total), [total]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-sky-50 via-amber-50 to-rose-50">
      <BackButton />
      <div className="absolute inset-0 -z-10" />
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-center px-4 py-4">
        <div className="mb-8 text-center ">
          <motion.h1
            className="text-3xl font-extrabold text-slate-800 md:text-4xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
          >
            Addition
          </motion.h1>
          <motion.p
            className="mx-auto mt-3 max-w-2xl text-slate-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            Addition means putting numbers{" "}
            <span className="font-semibold">together</span> to make a bigger
            number. If you have 2 apples and get 3 more, you now have
            <span className="font-semibold"> 5 apples</span>. We can also add by
            grouping <span className="font-semibold">ones, tens,</span> and{" "}
            <span className="font-semibold">hundreds</span>.
          </motion.p>
        </div>

        <div className="grid max-h-[92vh] pb-10 w-full grid-cols-1 gap-4 overflow-auto md:grid-cols-2 md:gap-6">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-800">
              Try adding two numbers
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Use the sliders or type a value. Watch how ones, tens, and
              hundreds stack up.
            </p>

            <div className="mt-4 space-y-4">
              <LabeledSlider label="A" value={a} onChange={setA} />
              <LabeledSlider label="B" value={b} onChange={setB} />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                {
                  l: "Hundreds",
                  v: digitsA.h,
                  a: "bg-emerald-200",
                  k: `Ah${digitsA.h}`,
                },
                {
                  l: "Tens",
                  v: digitsA.t,
                  a: "bg-sky-200",
                  k: `At${digitsA.t}`,
                },
                {
                  l: "Ones",
                  v: digitsA.o,
                  a: "bg-amber-200",
                  k: `Ao${digitsA.o}`,
                },
                {
                  l: "Hundreds",
                  v: digitsB.h,
                  a: "bg-emerald-200",
                  k: `Bh${digitsB.h}`,
                },
                {
                  l: "Tens",
                  v: digitsB.t,
                  a: "bg-sky-200",
                  k: `Bt${digitsB.t}`,
                },
                {
                  l: "Ones",
                  v: digitsB.o,
                  a: "bg-amber-200",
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
              <motion.span layout>+</motion.span>
              <motion.span layout>{b}</motion.span>
              <motion.span layout>=</motion.span>
              <motion.span
                key={total}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className="rounded-xl bg-emerald-100 px-3 py-1"
              >
                {total}
              </motion.span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                {
                  l: "Hundreds",
                  v: digitsTotal.h,
                  a: "bg-emerald-300",
                  k: `Th${digitsTotal.h}`,
                },
                {
                  l: "Tens",
                  v: digitsTotal.t,
                  a: "bg-sky-300",
                  k: `Tt${digitsTotal.t}`,
                },
                {
                  l: "Ones",
                  v: digitsTotal.o,
                  a: "bg-amber-300",
                  k: `To${digitsTotal.o}`,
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
    </div>
  );
};

export default AdditionWithMackinderBox;

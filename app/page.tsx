"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface Operations {
  name: string;
  symbol: string;
  link: string;
}

const operations: Operations[] = [
  { name: "Addition", symbol: "+", link: "/operation/addition" },
  { name: "Subtraction", symbol: "-", link: "/operation/substraction" },
  { name: "Multiplication", symbol: "x", link: "/operation/multiplication" },
  { name: "Division", symbol: "÷", link: "/operation/division" },
];

const Home: React.FC = () => {
  return (
    <section className="home-hero relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-amber-50 to-rose-50" />

      <motion.div
        aria-hidden
        className="absolute -top-8 -left-8 h-48 w-48 rounded-full bg-sky-200/50 blur-3xl"
        animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-rose-200/50 blur-3xl"
        animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-center px-6 py-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <motion.span
              className="inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-sky-700 shadow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Learn by playing!
            </motion.span>

            <motion.h1
              className="mt-4 text-4xl font-extrabold leading-tight text-slate-800 md:text-5xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              Arithmetic made easy and fun!
            </motion.h1>

            <motion.p
              className="mt-4 max-w-prose text-base leading-relaxed text-slate-600 md:text-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Addition, subtraction, multiplication, and division explained with
              interactive examples so anyone can understand step by step without
              getting bored
            </motion.p>

            <motion.ul
              className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-700 md:text-base"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              {operations.map(({ name, symbol, link }, i) => (
                <button
                  key={i}
                  className="flex items-center gap-2 rounded-xl bg-white/80 hover:bg-gray-100  px-3 py-2 shadow-sm ring-1 ring-slate-200"
                >
                  <Link href={link}>
                    <span className="font-2xl font-extrabold text-emerald-400">
                      {symbol}
                    </span>
                    <span className="font-semibold pl-5">{name}</span>
                  </Link>
                </button>
              ))}
            </motion.ul>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="relative mx-auto aspect-square w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
              <div className="absolute -left-4 -top-4 rotate-[-8deg] rounded-2xl bg-rose-100 px-4 py-2 text-lg font-extrabold text-rose-700 shadow">
                3 + 2 = 5
              </div>
              <div className="absolute -right-4 top-8 rotate-[6deg] rounded-2xl bg-amber-100 px-4 py-2 text-lg font-extrabold text-amber-700 shadow">
                9 − 4 = 5
              </div>
              <div className="absolute bottom-8 -left-4 rotate-[10deg] rounded-2xl bg-sky-100 px-4 py-2 text-lg font-extrabold text-sky-700 shadow">
                2 × 3 = 6
              </div>

              <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-white">
                <p className="text-center text-3xl font-black text-slate-800">
                  Arithmetic for Everyone
                </p>
                <p className="mt-6 text-center text-slate-600 font-extrabold">
                  Discover Math fundamentals
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;

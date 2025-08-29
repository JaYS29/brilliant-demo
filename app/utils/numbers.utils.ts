export const clampNumber = (n: number, min: number, max: number) =>
  Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : min;

export const splitToDigits = (n: number) => {
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;
  return { h, t, o } as const;
};

// Borrow: if ones/tens become negative, borrow from next place when possible
export const borrowNormalize = (o: number, t: number, h: number) => {
  let ones = o;
  let tens = t;
  let hundreds = h;
  while (ones < 0 && tens > 0) {
    tens -= 1;
    ones += 10;
  }
  while (tens < 0 && hundreds > 0) {
    hundreds -= 1;
    tens += 10;
  }
  // clamp at floor 0 if still negative (no more to borrow)
  if (ones < 0) ones = 0;
  if (tens < 0) tens = 0;
  if (hundreds < 0) hundreds = 0;
  return { ones, tens, hundreds } as const;
};

export const divideWithRemainder = (dividend: number, divisor: number) => {
  if (divisor === 0) return { q: 0, r: dividend } as const;
  const q = Math.trunc(dividend / divisor);
  const r = dividend % divisor;
  return { q, r } as const;
};

export const makeDistribution = (dividend: number, divisor: number) => {
  if (divisor <= 0) return { perBucket: [], remainder: dividend } as const;
  const { q, r } = divideWithRemainder(dividend, divisor);
  const perBucket = Array.from({ length: divisor }, () => q);
  return { perBucket, remainder: r } as const;
};
export const buildNumberBoard = (max: number) =>
  Array.from({ length: max + 1 }, (_, i) => i);

export const computeMultiples = (step: number, times: number) => {
  const s = Math.max(0, Math.floor(step));
  const t = Math.max(0, Math.floor(times));
  const seq: number[] = [];
  for (let i = 1; i <= t; i++) seq.push(i * s);
  return seq; // [s, 2s, 3s, ... t*s]
};

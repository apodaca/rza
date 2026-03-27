"use client";

import { motion } from "framer-motion";
import Fraction from "fraction.js";

interface Props {
  multiplier1: number;
  multiplier2: number;
  merged: boolean;
}

export function Level4Generalization({ multiplier1, multiplier2, merged }: Props) {
  const num1 = 1 * multiplier1;
  const den1 = 2 * multiplier1;
  
  const num2 = 1 * multiplier2;
  const den2 = 3 * multiplier2;

  // Use Fraction.js for final validation / logic representation to prevent floating point errors
  const frac1 = new Fraction(1, 2);
  const frac2 = new Fraction(1, 3);
  const resultFrac = frac1.add(frac2);

  return (
    <div className="bg-zinc-950 p-8 rounded-xl border border-zinc-800 min-h-[160px] flex items-center justify-center">
      <div className="flex items-center gap-6 text-4xl font-serif">
        {/* Fraction 1 */}
        <div className="flex flex-col items-center">
          <motion.span 
            key={`num1-${num1}`}
            initial={{ y: -10, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            className={`transition-colors ${multiplier1 > 1 ? "text-rose-400 font-bold" : "text-zinc-300"}`}
          >
            {num1}
          </motion.span>
          <div className={`h-0.5 w-12 my-1 transition-colors ${multiplier1 > 1 ? "bg-rose-500/50" : "bg-zinc-600"}`} />
          <motion.span 
            key={`den1-${den1}`}
            initial={{ y: 10, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            className={`transition-colors ${multiplier1 > 1 ? "text-rose-400 font-bold" : "text-zinc-300"}`}
          >
            {den1}
          </motion.span>
        </div>

        <span className="text-zinc-500">+</span>

        {/* Fraction 2 */}
        <div className="flex flex-col items-center">
          <motion.span 
            key={`num2-${num2}`}
            initial={{ y: -10, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            className={`transition-colors ${multiplier2 > 1 ? "text-indigo-400 font-bold" : "text-zinc-300"}`}
          >
            {num2}
          </motion.span>
          <div className={`h-0.5 w-12 my-1 transition-colors ${multiplier2 > 1 ? "bg-indigo-500/50" : "bg-zinc-600"}`} />
          <motion.span 
            key={`den2-${den2}`}
            initial={{ y: 10, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            className={`transition-colors ${multiplier2 > 1 ? "text-indigo-400 font-bold" : "text-zinc-300"}`}
          >
            {den2}
          </motion.span>
        </div>

        <span className="text-zinc-500">=</span>

        {/* Result Fraction */}
        {!merged ? (
          <div className="text-zinc-700 font-light flex items-center justify-center w-16">
            ?
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            <span className="text-purple-400 font-bold">{resultFrac.n}</span>
            <div className="h-0.5 w-12 bg-purple-500/50 my-1" />
            <span className="text-purple-400 font-bold">{resultFrac.d}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { FractionBar } from "@/components/ui/FractionBar";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight, RotateCcw } from "lucide-react";

export function Level1WholeNumbers() {
  const [merged, setMerged] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-center gap-6 bg-zinc-950 p-8 rounded-xl border border-zinc-800 min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {!merged ? (
            <>
              <motion.div key="part1" layout className="flex flex-col items-center gap-4">
                <FractionBar numerator={2} denominator={1} color="bg-blue-500" unitWidth={120} />
                <span className="text-xl font-medium font-mono text-zinc-300">2/1</span>
              </motion.div>
              
              <motion.div key="plus" layout className="text-3xl text-zinc-500 font-light flex items-center justify-center h-16">
                <Plus />
              </motion.div>

              <motion.div key="part2" layout className="flex flex-col items-center gap-4">
                <FractionBar numerator={3} denominator={1} color="bg-emerald-500" unitWidth={120} />
                <span className="text-xl font-medium font-mono text-zinc-300">3/1</span>
              </motion.div>
            </>
          ) : (
            <motion.div key="result" layout className="flex flex-col items-center gap-4">
              <div className="flex gap-4">
                <FractionBar numerator={2} denominator={1} color="bg-blue-500" unitWidth={120} />
                <FractionBar numerator={3} denominator={1} color="bg-emerald-500" unitWidth={120} />
              </div>
              <span className="text-xl font-medium font-mono text-zinc-100">5/1</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setMerged(!merged)}
          className="flex items-center gap-2 px-6 py-3 bg-zinc-100 text-zinc-900 font-semibold rounded-full hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-lg"
        >
          {merged ? <RotateCcw size={18} /> : <span>Combine Blocks</span>}
          {merged ? "Reset" : <ArrowRight size={18} />}
        </button>
      </div>
      
      <div className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 p-4 rounded-lg text-center font-medium">
        Whole numbers can be written as fractions with a denominator of 1. Adding them is just combining the solid blocks!
      </div>
    </div>
  );
}

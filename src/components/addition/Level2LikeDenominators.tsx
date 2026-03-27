"use client";

import { useState } from "react";
import { FractionBar } from "@/components/ui/FractionBar";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight, RotateCcw } from "lucide-react";

export function Level2LikeDenominators() {
  const [merged, setMerged] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-center gap-6 bg-zinc-950 p-8 rounded-xl border border-zinc-800 min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {!merged ? (
            <>
              <motion.div key="part1" layout className="flex flex-col items-center gap-4">
                <FractionBar numerator={1} denominator={5} color="bg-amber-500" />
                <span className="text-xl font-medium font-mono text-zinc-300">1/5</span>
              </motion.div>
              
              <motion.div key="plus" layout className="text-3xl text-zinc-500 font-light flex items-center justify-center h-16">
                <Plus />
              </motion.div>

              <motion.div key="part2" layout className="flex flex-col items-center gap-4">
                <FractionBar numerator={2} denominator={5} color="bg-amber-500" />
                <span className="text-xl font-medium font-mono text-zinc-300">2/5</span>
              </motion.div>
            </>
          ) : (
            <motion.div key="result" layout className="flex flex-col items-center gap-4">
              <FractionBar numerator={3} denominator={5} color="bg-amber-500" />
              <span className="text-xl font-medium font-mono text-zinc-100">3/5</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setMerged(!merged)}
          className="flex items-center gap-2 px-6 py-3 bg-zinc-100 text-zinc-900 font-semibold rounded-full hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-lg"
        >
          {merged ? <RotateCcw size={18} /> : <span>Count Pieces</span>}
          {merged ? "Reset" : <ArrowRight size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {merged && (
          <motion.div 
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-amber-500/10 text-amber-300 flex border border-amber-500/20 p-4 rounded-lg items-center justify-center text-center font-medium mt-2">
              Algorithm Rule: "When the pieces are the same size, we just count them."
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
